import { collection, addDoc, onSnapshot, deleteDoc, updateDoc, doc, query, orderBy } from 'firebase/firestore';
import { db, auth } from '../firebase';

export type PaymentMethod = 'bit' | 'paybox';

export function getPaymentMethodLabel(method?: PaymentMethod | ''): string {
  if (method === 'bit') return 'ביט';
  if (method === 'paybox') return 'פייבוקס';
  return '';
}

export interface InquirySubmission {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  programs: string[];
  notes?: string;
  paid?: boolean;
  paidAt?: string;
  paymentMethod?: PaymentMethod | '';
  statusNote?: string;
  statusUpdatedAt?: string;
  submittedAt: string;
  source?: string;
  audienceType?: 'private' | 'organization';
  organizationName?: string;
  role?: string;
}

const LOCAL_STORAGE_KEY = 'bein_levein_interest_inquiries_cache';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
}

function logFirestoreInquiryError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
    },
    operationType,
    path,
  };
  console.warn('Firestore Inquiry Error:', JSON.stringify(errInfo));
}

export function getLocalInquiries(): InquirySubmission[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.warn('Error reading inquiries from localStorage:', e);
    return [];
  }
}

export function saveLocalInquiries(inquiries: InquirySubmission[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(inquiries));
  } catch (e) {
    console.warn('Error saving inquiries to localStorage:', e);
  }
}

export async function saveInquiry(
  data: Omit<InquirySubmission, 'id'>
): Promise<{ id: string; savedLocally: boolean; savedFirestore: boolean }> {
  const localId = 'local_inq_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);
  const newInquiry: InquirySubmission = {
    id: localId,
    ...data,
    paid: Boolean(data.paid),
    paymentMethod: data.paymentMethod || '',
    statusNote: data.statusNote || '',
    submittedAt: data.submittedAt || new Date().toISOString(),
  };

  // 1. Save locally first (guarantees zero data loss even on offline or quota limits)
  const existing = getLocalInquiries();
  saveLocalInquiries([newInquiry, ...existing]);

  let firestoreSaved = false;
  let finalId = localId;

  // 2. Save to Firestore
  try {
    const docRef = await addDoc(collection(db, 'inquiries'), {
      fullName: data.fullName,
      phone: data.phone,
      email: (data.email || '').trim() || 'לא הוזן',
      programs: data.programs || [],
      notes: data.notes || '',
      paid: Boolean(data.paid),
      ...(data.paidAt ? { paidAt: data.paidAt } : {}),
      paymentMethod: data.paymentMethod || '',
      statusNote: data.statusNote || '',
      submittedAt: newInquiry.submittedAt,
      source: data.source || 'website',
      audienceType: data.audienceType || 'private',
      organizationName: data.organizationName || '',
      role: data.role || '',
    });
    firestoreSaved = true;
    finalId = docRef.id;

    // Update local cache with Firestore ID
    const updated = getLocalInquiries().map((item) =>
      item.id === localId ? { ...item, id: finalId } : item
    );
    saveLocalInquiries(updated);
  } catch (err: any) {
    logFirestoreInquiryError(err, OperationType.CREATE, 'inquiries');
  }

  return { id: finalId, savedLocally: true, savedFirestore: firestoreSaved };
}

export async function updateInquiryPayment(
  id: string,
  paid: boolean,
  paymentMethod?: PaymentMethod | ''
): Promise<{ paid: boolean; paidAt: string; paymentMethod: PaymentMethod | '' }> {
  const paidAt = paid ? new Date().toISOString() : '';
  const resolvedMethod: PaymentMethod | '' = paid ? (paymentMethod || '') : '';

  const current = getLocalInquiries();
  saveLocalInquiries(
    current.map((item) =>
      item.id === id ? { ...item, paid, paidAt, paymentMethod: resolvedMethod } : item
    )
  );

  if (!id.startsWith('local_inq_')) {
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        paid,
        paidAt,
        paymentMethod: resolvedMethod,
      });
    } catch (err: any) {
      logFirestoreInquiryError(err, OperationType.UPDATE, `inquiries/${id}`);
    }
  }

  return { paid, paidAt, paymentMethod: resolvedMethod };
}

export async function updateInquiryStatusNote(
  id: string,
  statusNote: string
): Promise<{
  statusNote: string;
  statusUpdatedAt: string;
  savedFirestore: boolean;
  errorMessage?: string;
}> {
  const cleanNote = statusNote.trim().slice(0, 2000);
  const statusUpdatedAt = cleanNote ? new Date().toISOString() : '';

  let savedFirestore = false;
  let errorMessage: string | undefined;

  if (!id.startsWith('local_inq_')) {
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        statusNote: cleanNote,
        statusUpdatedAt,
      });
      savedFirestore = true;
    } catch (err: any) {
      logFirestoreInquiryError(err, OperationType.UPDATE, `inquiries/${id}`);
      errorMessage = err instanceof Error ? err.message : String(err);
    }
  } else {
    savedFirestore = true;
  }

  const current = getLocalInquiries();
  saveLocalInquiries(
    current.map((item) =>
      item.id === id ? { ...item, statusNote: cleanNote, statusUpdatedAt } : item
    )
  );

  return { statusNote: cleanNote, statusUpdatedAt, savedFirestore, errorMessage };
}

export async function deleteInquiry(id: string): Promise<boolean> {
  // 1. Remove from local storage
  const current = getLocalInquiries();
  const filtered = current.filter((item) => item.id !== id);
  saveLocalInquiries(filtered);

  // 2. Remove from Firestore if not purely local
  if (!id.startsWith('local_inq_')) {
    try {
      await deleteDoc(doc(db, 'inquiries', id));
    } catch (err: any) {
      logFirestoreInquiryError(err, OperationType.DELETE, `inquiries/${id}`);
    }
  }

  return true;
}

export function subscribeToInquiries(onUpdate: (items: InquirySubmission[]) => void): () => void {
  // Immediate local dispatch
  const localItems = getLocalInquiries();
  onUpdate(localItems);

  let unsubscribeFirestore = () => {};

  try {
    const q = query(collection(db, 'inquiries'), orderBy('submittedAt', 'desc'));
    unsubscribeFirestore = onSnapshot(
      q,
      (snapshot) => {
        const remoteItems: InquirySubmission[] = [];
        snapshot.forEach((d) => {
          remoteItems.push({ id: d.id, ...d.data() } as InquirySubmission);
        });

        // Merge remote and unique unsynced local items
        const localCurrent = getLocalInquiries();
        const remoteIds = new Set(remoteItems.map((r) => r.id));

        const unmergedLocal = localCurrent.filter((loc) => {
          if (remoteIds.has(loc.id)) return false;
          const match = remoteItems.find(
            (r) => r.fullName === loc.fullName && r.phone === loc.phone && r.submittedAt === loc.submittedAt
          );
          return !match;
        });

        const merged = [...remoteItems, ...unmergedLocal];
        merged.sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''));

        saveLocalInquiries(merged);
        onUpdate(merged);
      },
      (error) => {
        console.warn('Firestore inquiries subscription warning (falling back to cache):', error?.message || error);
        onUpdate(getLocalInquiries());
      }
    );
  } catch (err) {
    console.warn('Could not setup Firestore onSnapshot for inquiries:', err);
    onUpdate(getLocalInquiries());
  }

  return () => {
    try {
      unsubscribeFirestore();
    } catch (e) {}
  };
}
