import { adminDb } from "./firebaseAdmin";
import {
  awards,
  blogPosts,
  jobs0,
  programs,
  projects,
  sampleCertificates,
  services,
  team,
  testimonials,
} from "./data";

// In-memory fallback store used when Firestore credentials are not configured yet
const memoryStore = {
  jobs: [...jobs0],
  applications: [],
  enquiries: [],
  enrollments: [],
  programs: [...programs],
  services: [...services],
  awards: [...awards],
  team: [...team],
  testimonials: [...testimonials],
  projects: [...projects],
  blogPosts: [...blogPosts],
  certificates: [...sampleCertificates],
};

export async function listCollection(name) {
  if (adminDb) {
    const snap = await adminDb.collection(name).orderBy("createdAt", "desc").get().catch(async () => {
      return adminDb.collection(name).get();
    });
    if (!snap.empty) {
      return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    }
  }
  return memoryStore[name] || [];
}

export async function addDocument(name, data) {
  const payload = { ...data, createdAt: new Date().toISOString() };
  if (adminDb) {
    const ref = await adminDb.collection(name).add(payload);
    return { id: ref.id, ...payload };
  }
  const item = { id: String(Date.now()), ...payload };
  if (!memoryStore[name]) memoryStore[name] = [];
  memoryStore[name].unshift(item);
  return item;
}

export async function deleteDocument(name, id) {
  if (adminDb) {
    await adminDb.collection(name).doc(String(id)).delete();
    return true;
  }
  if (memoryStore[name]) {
    memoryStore[name] = memoryStore[name].filter((item) => String(item.id) !== String(id));
  }
  return true;
}

export async function findCertificateById(certId) {
  const normalized = String(certId || "").trim().toUpperCase();
  if (!normalized) return null;

  if (adminDb) {
    const docSnap = await adminDb.collection("certificates").doc(normalized).get();
    if (docSnap.exists) return { id: docSnap.id, ...docSnap.data() };

    const q = await adminDb
      .collection("certificates")
      .where("id", "==", normalized)
      .limit(1)
      .get();
    if (!q.empty) return { id: q.docs[0].id, ...q.docs[0].data() };
  }

  return memoryStore.certificates.find((c) => c.id.toUpperCase() === normalized) || null;
}
