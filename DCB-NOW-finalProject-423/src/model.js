import { auth, db, googleProvider } from './firebase.js';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

export const ADMIN_BOOTSTRAP_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || 'poison1199yb@gmail.com'
)
  .trim()
  .toLowerCase();

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

export function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}


// Firebase Auth Helpers (matching class model.js style)

export async function registerUser(email, password) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  try {
    await sendEmailVerification(user);
  } catch {
    // Verification email optional if provider throttles
  }
  return user;
}

export async function loginUser(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}

export async function loginWithGoogle() {
  const userCredential = await signInWithPopup(auth, googleProvider);
  return userCredential.user;
}

export async function logOutUser() {
  await signOut(auth);
}

export async function sendResetEmail(email) {
  await sendPasswordResetEmail(auth, email);
}

export function subscribeToAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function checkIsAdminUser(user) {
  if (!user || !user.emailVerified) return false;
  if (user.email && user.email.toLowerCase() === ADMIN_BOOTSTRAP_EMAIL) {
    return true;
  }
  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    return adminSnap.exists();
  } catch {
    return false;
  }
}

// Firestore Read Helpers

export async function fetchPublicShowcaseData() {
  let featuredPhotos = [];
  let reviews = [];

  try {
    const featQuery = query(
      collection(db, 'featuredPhotos'),
      where('published', '==', true),
      limit(50)
    );
    const featSnap = await getDocs(featQuery);
    featuredPhotos = featSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'featuredPhotos');
  }

  try {
    const revQuery = query(
      collection(db, 'reviews'),
      where('isPublic', '==', true),
      limit(50)
    );
    const revSnap = await getDocs(revQuery);
    reviews = revSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        companyId: data.companyId,
        companyName: data.companyName,
        rating: data.rating,
        text: data.text,
        createdAt: data.displayDate || 'Recent',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'reviews');
  }

  return { featuredPhotos, reviews };
}

export async function fetchWorkspaceForUser(user, isAdminUser) {
  if (!user || !user.emailVerified) {
    return null;
  }

  let companies = [];
  let assets = [];
  let pendingRequests = [];
  let featuredPhotos = [];
  let activities = [];

  try {
    if (isAdminUser) {
      const compSnap = await getDocs(query(collection(db, 'companies'), limit(50)));
      companies = compSnap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
        createdAt: d.data().createdDate || '',
      }));

      for (const comp of companies) {
        const assetSnap = await getDocs(
          query(collection(db, 'companies', comp.id, 'assets'), limit(100))
        );
        assetSnap.docs.forEach((ad) => {
          assets.push({ id: ad.id, ...ad.data() });
        });
      }

      const reqSnap = await getDocs(query(collection(db, 'accountRequests'), limit(50)));
      pendingRequests = reqSnap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((r) => r.status === 'pending');

      const featSnap = await getDocs(query(collection(db, 'featuredPhotos'), limit(50)));
      featuredPhotos = featSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

      const actSnap = await getDocs(query(collection(db, 'activities'), limit(25)));
      activities = actSnap.docs.map((d) => ({
        id: d.id,
        title: d.data().title,
        subtitle: d.data().subtitle,
        timestamp: d.data().timestamp,
      }));
    } else {
      const byOwnerSnap = await getDocs(
        query(collection(db, 'companies'), where('ownerUid', '==', user.uid), limit(10))
      );
      const map = new Map();
      byOwnerSnap.docs.forEach((d) => {
        map.set(d.id, { id: d.id, ...d.data(), createdAt: d.data().createdDate || '' });
      });

      if (user.email) {
        const byEmailSnap = await getDocs(
          query(collection(db, 'companies'), where('contactEmail', '==', user.email), limit(10))
        );
        byEmailSnap.docs.forEach((d) => {
          if (!map.has(d.id)) {
            map.set(d.id, { id: d.id, ...d.data(), createdAt: d.data().createdDate || '' });
          }
        });
      }

      companies = Array.from(map.values());
      for (const comp of companies) {
        const assetSnap = await getDocs(
          query(collection(db, 'companies', comp.id, 'assets'), limit(100))
        );
        assetSnap.docs.forEach((ad) => {
          assets.push({ id: ad.id, ...ad.data() });
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'companies');
  }

  return {
    companies,
    assets,
    pendingRequests,
    featuredPhotos,
    activities,
  };
}


// Firestore Write Helpers (strictly matching blueprint & security rules)

export async function saveCompanyToFirestore(companyId, companyData, isNew) {
  const path = `companies/${companyId}`;
  try {
    const cleanPayload = {
      companyName: String(companyData.companyName || '').slice(0, 120),
      businessType: String(companyData.businessType || 'Local business').slice(0, 120),
      contactName: String(companyData.contactName || 'Contact').slice(0, 120),
      contactEmail: String(companyData.contactEmail || '').slice(0, 200),
      ownerUid: String(companyData.ownerUid || auth.currentUser?.uid || companyId).slice(0, 128),
      role: companyData.role === 'admin' ? 'admin' : 'client',
      status: companyData.status === 'deactivated' ? 'deactivated' : 'active',
      serviceNeeds:
        Array.isArray(companyData.serviceNeeds) && companyData.serviceNeeds.length > 0
          ? companyData.serviceNeeds.slice(0, 10)
          : ['Photography'],
      internalNotes: String(companyData.internalNotes || '').slice(0, 1000),
      watermarkEnabled: Boolean(companyData.watermarkEnabled),
      createdDate: String(companyData.createdAt || new Date().toISOString().slice(0, 10)).slice(0, 32),
      updatedAt: serverTimestamp(),
    };

    if (isNew) {
      await setDoc(doc(db, 'companies', companyId), {
        ...cleanPayload,
        createdAt: serverTimestamp(),
      });
    } else {
      const { createdDate: _omitDate, ...updateFields } = cleanPayload;
      await updateDoc(doc(db, 'companies', companyId), updateFields);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteCompanyFromFirestore(companyId) {
  const path = `companies/${companyId}`;
  try {
    await deleteDoc(doc(db, 'companies', companyId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveAssetToFirestore(companyId, assetId, assetData) {
  const path = `companies/${companyId}/assets/${assetId}`;
  try {
    const payload = {
      companyId,
      kind: assetData.kind,
      title: String(assetData.title || 'Untitled').slice(0, 160),
      formatLabel: String(assetData.formatLabel || 'Pending').slice(0, 160),
      visibility: assetData.visibility === 'visible' ? 'visible' : 'hidden',
      releaseStatus: assetData.releaseStatus || 'not_released',
      favorited: Boolean(assetData.favorited),
      removedByClient: Boolean(assetData.removedByClient),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (assetData.subtitle) payload.subtitle = String(assetData.subtitle).slice(0, 300);
    if (assetData.url && !assetData.url.startsWith('blob:')) {
      payload.url = String(assetData.url).slice(0, 1000);
    }
    if (assetData.aspect === '16:9' || assetData.aspect === '9:16') {
      payload.aspect = assetData.aspect;
    }
    if (assetData.durationOrVersion) {
      payload.durationOrVersion = String(assetData.durationOrVersion).slice(0, 40);
    }
    await setDoc(doc(db, 'companies', companyId, 'assets', assetId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateAssetFieldsInFirestore(companyId, assetId, updates) {
  const path = `companies/${companyId}/assets/${assetId}`;
  try {
    await updateDoc(doc(db, 'companies', companyId, 'assets', assetId), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteAssetFromFirestore(companyId, assetId) {
  const path = `companies/${companyId}/assets/${assetId}`;
  try {
    await deleteDoc(doc(db, 'companies', companyId, 'assets', assetId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitRequestToFirestore(requestId, reqPayload) {
  const uid = auth.currentUser?.uid;
  if (!uid || !auth.currentUser?.emailVerified) return;
  const path = `accountRequests/${requestId}`;
  try {
    const payload = {
      companyName: String(reqPayload.companyName).slice(0, 120),
      businessType: String(reqPayload.businessType).slice(0, 120),
      contactName: String(reqPayload.contactName).slice(0, 120),
      contactEmail: String(reqPayload.contactEmail).slice(0, 200),
      requesterUid: uid,
      serviceNeeds:
        Array.isArray(reqPayload.serviceNeeds) && reqPayload.serviceNeeds.length > 0
          ? reqPayload.serviceNeeds.slice(0, 10)
          : ['Photography'],
      projectNotes: String(reqPayload.projectNotes || '').slice(0, 1000),
      status: 'pending',
      submittedAt: reqPayload.submittedAt || new Date().toISOString().slice(0, 10),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (reqPayload.existingCompanyId) {
      payload.existingCompanyId = String(reqPayload.existingCompanyId).slice(0, 128);
    }
    await setDoc(doc(db, 'accountRequests', requestId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateRequestStatusInFirestore(requestId, status) {
  const path = `accountRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'accountRequests', requestId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveFeaturedPhotoToFirestore(photoId, photoData, isNew = false) {
  const path = `featuredPhotos/${photoId}`;
  try {
    const base = {
      title: String(photoData.title).slice(0, 160),
      subtitle: String(photoData.subtitle).slice(0, 160),
      category: 'Photography',
      sourceAccount: String(photoData.sourceAccount || 'Studio library').slice(0, 120),
      capturedDate: String(photoData.capturedDate || '2026-10-12').slice(0, 32),
      url: String(photoData.url).slice(0, 1000),
      published: Boolean(photoData.published),
      updatedAt: serverTimestamp(),
    };
    if (photoData.addedDate) {
      base.addedDate = String(photoData.addedDate).slice(0, 32);
    }
    if (isNew) {
      await setDoc(doc(db, 'featuredPhotos', photoId), {
        ...base,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'featuredPhotos', photoId), base);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function addReviewToFirestore(reviewId, reviewData) {
  const uid = auth.currentUser?.uid;
  if (!uid || !auth.currentUser?.emailVerified) return;
  const path = `reviews/${reviewId}`;
  try {
    await setDoc(doc(db, 'reviews', reviewId), {
      companyId: String(reviewData.companyId).slice(0, 128),
      companyName: String(reviewData.companyName).slice(0, 120),
      authorUid: uid,
      rating: Number(reviewData.rating),
      text: String(reviewData.text).slice(0, 1000),
      displayDate: String(reviewData.createdAt).slice(0, 40),
      isPublic: true,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function addActivityToFirestore(activityId, title, subtitle, timestamp) {
  const path = `activities/${activityId}`;
  try {
    await setDoc(doc(db, 'activities', activityId), {
      title: String(title).slice(0, 160),
      subtitle: String(subtitle).slice(0, 240),
      timestamp: String(timestamp || 'Just now').slice(0, 40),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function seedInitialStudioData(companies, assets, featuredPhotos, pendingRequests, activities) {
  const uid = auth.currentUser?.uid;
  if (!uid || !auth.currentUser?.emailVerified) return;
  try {
    const baseBatch = writeBatch(db);
    for (const comp of companies) {
      baseBatch.set(doc(db, 'companies', comp.id), {
        companyName: comp.companyName,
        businessType: comp.businessType,
        contactName: comp.contactName,
        contactEmail: comp.contactEmail,
        ownerUid: comp.ownerUid || uid,
        role: comp.role,
        status: comp.status,
        serviceNeeds: comp.serviceNeeds,
        internalNotes: comp.internalNotes,
        watermarkEnabled: comp.watermarkEnabled,
        createdDate: comp.createdAt,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const photo of featuredPhotos) {
      const payload = {
        title: photo.title,
        subtitle: photo.subtitle,
        category: photo.category,
        sourceAccount: photo.sourceAccount,
        capturedDate: photo.capturedDate,
        url: photo.url,
        published: photo.published,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (photo.addedDate) payload.addedDate = photo.addedDate;
      baseBatch.set(doc(db, 'featuredPhotos', photo.id), payload);
    }
    for (const req of pendingRequests) {
      const payload = {
        companyName: req.companyName,
        businessType: req.businessType,
        contactName: req.contactName,
        contactEmail: req.contactEmail,
        requesterUid: uid,
        serviceNeeds: req.serviceNeeds,
        projectNotes: req.projectNotes,
        status: 'pending',
        submittedAt: req.submittedAt,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (req.existingCompanyId) payload.existingCompanyId = req.existingCompanyId;
      baseBatch.set(doc(db, 'accountRequests', req.id), payload);
    }
    for (const act of activities) {
      baseBatch.set(doc(db, 'activities', act.id), {
        title: act.title,
        subtitle: act.subtitle,
        timestamp: act.timestamp,
        createdAt: serverTimestamp(),
      });
    }
    await baseBatch.commit();

    const assetsBatch = writeBatch(db);
    for (const asset of assets) {
      const payload = {
        companyId: asset.companyId,
        kind: asset.kind,
        title: asset.title,
        formatLabel: asset.formatLabel,
        visibility: asset.visibility,
        releaseStatus: asset.releaseStatus,
        favorited: asset.favorited,
        removedByClient: asset.removedByClient,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (asset.subtitle) payload.subtitle = asset.subtitle;
      if (asset.url) payload.url = asset.url;
      if (asset.aspect) payload.aspect = asset.aspect;
      if (asset.durationOrVersion) payload.durationOrVersion = asset.durationOrVersion;
      assetsBatch.set(doc(db, 'companies', asset.companyId, 'assets', asset.id), payload);
    }
    await assetsBatch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seedInitialStudioData');
  }
}