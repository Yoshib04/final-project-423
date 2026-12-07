import { createContext, useContext, useEffect, useState } from 'react';
import showreelArchitectureImg from '../assets/images/studio_architecture_showreel_1796070226786.jpg';
import {
  addActivityToFirestore,
  addReviewToFirestore,
  checkIsAdminUser,
  deleteAssetFromFirestore,
  deleteCompanyFromFirestore,
  fetchPublicShowcaseData,
  fetchWorkspaceForUser,
  loginUser,
  loginWithGoogle,
  logOutUser,
  registerUser,
  saveAssetToFirestore,
  saveCompanyToFirestore,
  saveFeaturedPhotoToFirestore,
  seedInitialStudioData,
  sendResetEmail,
  submitRequestToFirestore,
  subscribeToAuth,
  testConnection,
  updateAssetFieldsInFirestore,
  updateRequestStatusInFirestore,
} from '../model.js';

export const SHOWREEL_STILL_URL = showreelArchitectureImg;

const STORAGE_KEY = 'dcb-workspace-state-v1';

const initialCompanies = [
  {
    id: 'sample-studio',
    companyName: 'Sample Studio',
    businessType: 'Creative studio',
    contactName: 'Alex Example',
    contactEmail: 'contact@samplestudio.example',
    role: 'client',
    status: 'active',
    serviceNeeds: ['Photography', 'Video', 'Websites', 'Logos & Graphics'],
    internalNotes: 'Example company for the private content workspace.',
    watermarkEnabled: true,
    createdAt: '2026-10-15',
  },
];

const initialPendingRequests = [
  {
    id: 'req-1',
    companyName: 'Sample Studio',
    businessType: 'Creative studio',
    contactName: 'Jordan Example',
    contactEmail: 'jordan@samplestudio.example',
    serviceNeeds: ['Photography', 'Video', 'Websites'],
    projectNotes: 'Additional contact access for reviewing November shoot deliverables.',
    submittedAt: '2026-11-28',
    existingCompanyId: 'sample-studio',
  },
];

const initialAssets = [
  {
    id: 'asset-photo-1',
    companyId: 'sample-studio',
    kind: 'photo',
    title: 'Photo 01 · Group study',
    url: '/images/photography/06/IMG_20260619_234215.jpg',
    formatLabel: 'JPG · Full resolution',
    visibility: 'visible',
    releaseStatus: 'released',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-photo-2',
    companyId: 'sample-studio',
    kind: 'photo',
    title: 'Photo 02 · Portrait study',
    url: '/images/photography/06/IMG_20260619_234215_2.jpg',
    formatLabel: 'JPG · Full resolution',
    visibility: 'visible',
    releaseStatus: 'released',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-photo-3',
    companyId: 'sample-studio',
    kind: 'photo',
    title: 'Photo 03 · Architecture',
    url: showreelArchitectureImg,
    formatLabel: 'JPG · Full resolution',
    visibility: 'visible',
    releaseStatus: 'released',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-photo-4',
    companyId: 'sample-studio',
    kind: 'photo',
    title: 'Photo 04 · Group alternate',
    url: '/images/photography/06/IMG_20260619_234215_1.jpg',
    formatLabel: 'Review only',
    visibility: 'visible',
    releaseStatus: 'preview',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-photo-5',
    companyId: 'sample-studio',
    kind: 'photo',
    title: 'Photo 05 · Portrait alternate',
    url: '/images/photography/06/IMG_20260619_234216.jpg',
    formatLabel: 'Review only',
    visibility: 'visible',
    releaseStatus: 'preview',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-photo-6',
    companyId: 'sample-studio',
    kind: 'photo',
    title: 'Photo 06 · In preparation',
    formatLabel: 'Not yet released',
    visibility: 'hidden',
    releaseStatus: 'not_released',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-video-1',
    companyId: 'sample-studio',
    kind: 'video',
    title: 'Brand film · v1',
    aspect: '16:9',
    formatLabel: 'MP4 · 1920 × 1080 · 00:45',
    visibility: 'visible',
    releaseStatus: 'released',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-video-2',
    companyId: 'sample-studio',
    kind: 'video',
    title: 'Studio overview · v2',
    aspect: '16:9',
    formatLabel: 'MP4 · 1920 × 1080 · 00:30',
    visibility: 'visible',
    releaseStatus: 'preview',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-video-3',
    companyId: 'sample-studio',
    kind: 'video',
    title: 'Social cut · v1',
    aspect: '9:16',
    formatLabel: 'MP4 · 1080 × 1920 · 00:15',
    visibility: 'visible',
    releaseStatus: 'preview',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-video-4',
    companyId: 'sample-studio',
    kind: 'video',
    title: 'Social cut · Alternate',
    aspect: '9:16',
    formatLabel: 'Format planned · 9:16',
    visibility: 'hidden',
    releaseStatus: 'not_released',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-web-1',
    companyId: 'sample-studio',
    kind: 'website',
    title: 'Company website',
    subtitle: 'Staging website preview and update brief for your latest release.',
    formatLabel: 'Version v0.2 · Updated date: — · Review build',
    durationOrVersion: 'v0.2',
    visibility: 'visible',
    releaseStatus: 'preview',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-brand-1',
    companyId: 'sample-studio',
    kind: 'brand',
    title: 'Primary logo · v1.0',
    subtitle: 'Logo artwork package',
    formatLabel: 'SVG / PNG · Updated: —',
    durationOrVersion: 'v1.0',
    visibility: 'visible',
    releaseStatus: 'released',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-brand-2',
    companyId: 'sample-studio',
    kind: 'brand',
    title: 'Social graphic · v0.2',
    subtitle: 'Social graphic deliverable',
    formatLabel: 'PNG · Updated: —',
    durationOrVersion: 'v0.2',
    visibility: 'visible',
    releaseStatus: 'preview',
    favorited: false,
    removedByClient: false,
  },
  {
    id: 'asset-brand-3',
    companyId: 'sample-studio',
    kind: 'brand',
    title: 'Brand guide · Draft',
    subtitle: 'Brand document pending',
    formatLabel: 'PDF · Version: —',
    visibility: 'hidden',
    releaseStatus: 'not_released',
    favorited: false,
    removedByClient: false,
  },
];

const initialFeaturedPhotos = [
  {
    id: 'feat-1',
    title: 'Portraits / Group study',
    subtitle: 'Group portraits',
    category: 'Photography',
    sourceAccount: 'Studio library',
    capturedDate: '2026-10-12',
    addedDate: '2026-11-01',
    url: '/images/photography/06/IMG_20260619_234215.jpg',
    published: true,
  },
  {
    id: 'feat-2',
    title: 'Portraits / Outdoor study',
    subtitle: 'Outdoor portraits',
    category: 'Photography',
    sourceAccount: 'Studio library',
    capturedDate: '2026-10-12',
    addedDate: '2026-11-01',
    url: '/images/photography/06/IMG_20260619_234215_2.jpg',
    published: true,
  },
  {
    id: 'feat-3',
    title: 'Architecture / Building study',
    subtitle: 'Architecture',
    category: 'Photography',
    sourceAccount: 'Studio library',
    capturedDate: '2026-10-18',
    addedDate: '2026-11-01',
    url: showreelArchitectureImg,
    published: true,
  },
  {
    id: 'feat-4',
    title: 'Group / Alternate crop',
    subtitle: 'Group alternate',
    category: 'Photography',
    sourceAccount: 'Studio library',
    capturedDate: '2026-10-12',
    url: '/images/photography/06/IMG_20260619_234215_1.jpg',
    published: false,
  },
  {
    id: 'feat-5',
    title: 'Portrait / Alternate crop',
    subtitle: 'Portrait alternate',
    category: 'Photography',
    sourceAccount: 'Studio library',
    capturedDate: '2026-10-12',
    url: '/images/photography/06/IMG_20260619_234216.jpg',
    published: false,
  },
  {
    id: 'feat-6',
    title: 'Courthouse / Autumn facade',
    subtitle: 'Civic architecture',
    category: 'Photography',
    sourceAccount: 'Studio library',
    capturedDate: '2026-10-20',
    url: '/images/featured-work/A6703140.JPG',
    published: false,
  },
  {
    id: 'feat-7',
    title: 'LaScala / Storefront',
    subtitle: 'Hospitality portrait',
    category: 'Photography',
    sourceAccount: 'Studio library',
    capturedDate: '2026-10-22',
    url: '/images/featured-work/A6703145.JPG',
    published: false,
  },
];

const initialActivities = [
  {
    id: 'act-1',
    title: 'Sample Studio / Access request received',
    subtitle: 'Additional contact · Awaiting approval',
    timestamp: 'Just now',
  },
  {
    id: 'act-2',
    title: 'Sample Studio / Photo choices opened',
    subtitle: '6 photos · Collection review',
    timestamp: 'Today',
  },
  {
    id: 'act-3',
    title: 'Studio library / Featured collection prepared',
    subtitle: '3 watermarked public previews · November rotation',
    timestamp: 'This month',
  },
];

const defaultState = {
  currentUser: null,
  companies: initialCompanies,
  pendingRequests: initialPendingRequests,
  assets: initialAssets,
  featuredPhotos: initialFeaturedPhotos,
  reviews: [],
  activities: initialActivities,
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      currentUser: null,
      companies: parsed.companies && parsed.companies.length > 0 ? parsed.companies : initialCompanies,
      pendingRequests: parsed.pendingRequests ?? initialPendingRequests,
      assets: parsed.assets && parsed.assets.length > 0 ? parsed.assets : initialAssets,
      featuredPhotos:
        parsed.featuredPhotos && parsed.featuredPhotos.length > 0
          ? parsed.featuredPhotos
          : initialFeaturedPhotos,
      reviews: parsed.reviews ?? [],
      activities: parsed.activities && parsed.activities.length > 0 ? parsed.activities : initialActivities,
    };
  } catch {
    return defaultState;
  }
}

const WorkspaceContext = createContext(undefined);

export function WorkspaceProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [firestoreSynced, setFirestoreSynced] = useState(false);

  // Startup connection validation and public showcase sync
  useEffect(() => {
    testConnection();
    let active = true;
    fetchPublicShowcaseData()
      .then(({ featuredPhotos, reviews }) => {
        if (!active) return;
        setState((prev) => ({
          ...prev,
          featuredPhotos:
            featuredPhotos && featuredPhotos.length > 0 ? featuredPhotos : prev.featuredPhotos,
          reviews: reviews && reviews.length > 0 ? reviews : prev.reviews,
        }));
      })
      .catch(() => {
        // Public showcase remains available via initial studio items
      });
    return () => {
      active = false;
    };
  }, []);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (user) => {
      setFirebaseUser(user);
      if (!user) {
        setAuthReady(true);
        return;
      }

      const isAdminUser = await checkIsAdminUser(user);
      const remoteData = user.emailVerified
        ? await fetchWorkspaceForUser(user, isAdminUser).catch(() => null)
        : null;

      if (remoteData && remoteData.companies.length > 0) {
        setFirestoreSynced(true);
      }

      const matchedCompany = remoteData?.companies?.[0] || null;
      const sessionUser = isAdminUser
        ? {
            id: user.uid,
            name: user.displayName || 'DCB Studio Admin',
            email: user.email || 'admin@dcbnow.test',
            role: 'admin',
            companyId: matchedCompany?.id || 'sample-studio',
            companyName: matchedCompany?.companyName || 'Sample Studio',
            isFirebaseSession: true,
            emailVerified: user.emailVerified,
          }
        : {
            id: user.uid,
            name: user.displayName || matchedCompany?.contactName || user.email?.split('@')[0] || 'Client',
            email: user.email || '',
            role: 'client',
            companyId: matchedCompany?.id || 'sample-studio',
            companyName: matchedCompany?.companyName || 'Sample Studio',
            isFirebaseSession: true,
            emailVerified: user.emailVerified,
          };

      setState((prev) => ({
        ...prev,
        currentUser: sessionUser,
        companies:
          remoteData && remoteData.companies.length > 0 ? remoteData.companies : prev.companies,
        assets: remoteData && remoteData.assets.length > 0 ? remoteData.assets : prev.assets,
        pendingRequests:
          isAdminUser && remoteData && remoteData.pendingRequests.length > 0
            ? remoteData.pendingRequests
            : prev.pendingRequests,
        featuredPhotos:
          isAdminUser && remoteData && remoteData.featuredPhotos.length > 0
            ? remoteData.featuredPhotos
            : prev.featuredPhotos,
        activities:
          isAdminUser && remoteData && remoteData.activities.length > 0
            ? remoteData.activities
            : prev.activities,
      }));
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, currentUser: null }));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const isLiveAdminWriteAllowed = Boolean(
    firebaseUser && firebaseUser.emailVerified && state.currentUser?.role === 'admin'
  );
  const isLiveVerifiedUser = Boolean(firebaseUser && firebaseUser.emailVerified);

  const appendActivity = (title, subtitle, prev) => [
    {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      subtitle,
      timestamp: 'Just now',
    },
    ...prev.activities.slice(0, 9),
  ];

  const signInWithCredentials = async (email, password) => {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      return { ok: false, error: 'Please enter the email associated with your approved account.' };
    }
    if (password.trim().length < 1) {
      return { ok: false, error: 'Please enter your password.' };
    }

    // Attempt real Firebase Auth first
    try {
      const user = await loginUser(cleanEmail, password);
      if (!user.emailVerified) {
        return {
          ok: true,
          warning: 'Signed in. Please check your inbox to verify your email for full cloud sync.',
        };
      }
      return { ok: true };
    } catch (err) {
      // Fallback for local sample accounts when not yet created in Firebase Auth
      const lower = cleanEmail.toLowerCase();
      if (lower === 'admin@dcbnow.test') {
        setState((prev) => ({
          ...prev,
          currentUser: {
            id: 'admin-1',
            name: 'DCB Studio Admin',
            email: 'admin@dcbnow.test',
            role: 'admin',
            companyId: 'sample-studio',
            companyName: 'DCB NOW Admin',
            isFirebaseSession: false,
          },
        }));
        return { ok: true };
      }

      const matchedCompany = state.companies.find(
        (c) => c.contactEmail.toLowerCase() === lower
      );
      if (matchedCompany) {
        if (matchedCompany.status === 'deactivated') {
          return {
            ok: false,
            error: 'This company account is currently deactivated. Contact DCB NOW to restore access.',
          };
        }
        setState((prev) => ({
          ...prev,
          currentUser: {
            id: `user-${matchedCompany.id}`,
            name: matchedCompany.contactName,
            email: matchedCompany.contactEmail,
            role: matchedCompany.role,
            companyId: matchedCompany.id,
            companyName: matchedCompany.companyName,
            isFirebaseSession: false,
          },
        }));
        return { ok: true };
      }

      const code = err?.code || '';
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
        return { ok: false, error: 'Invalid email or password.' };
      }
      if (code === 'auth/operation-not-allowed') {
        return {
          ok: false,
          error:
            'Email/Password sign-in is not enabled in Firebase Console yet. Use Google Sign-In or enable Email/Password under Authentication -> Sign-in method.',
        };
      }
      return {
        ok: false,
        error: err?.message || 'No approved company account found for that email.',
      };
    }
  };

  const registerAccount = async (email, password) => {
    try {
      await registerUser(email.trim(), password);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.message || 'Unable to register account.' };
    }
  };

  const signInWithGoogleProvider = async () => {
    try {
      await loginWithGoogle();
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err?.message || 'Google sign-in was cancelled or blocked.',
      };
    }
  };

  const sendPasswordReset = async (email) => {
    try {
      await sendResetEmail(email.trim());
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.message || 'Unable to send password reset email.' };
    }
  };

  const signInWithDemo = (role) => {
    setState((prev) => {
      const sample = prev.companies.find((c) => c.id === 'sample-studio') || prev.companies[0];
      if (role === 'admin') {
        return {
          ...prev,
          currentUser: {
            id: 'admin-1',
            name: 'DCB Studio Admin',
            email: 'admin@dcbnow.test',
            role: 'admin',
            companyId: sample ? sample.id : 'sample-studio',
            companyName: sample ? sample.companyName : 'Sample Studio',
            isFirebaseSession: false,
          },
        };
      }
      return {
        ...prev,
        currentUser: {
          id: `user-${sample.id}`,
          name: sample.contactName,
          email: sample.contactEmail,
          role: 'client',
          companyId: sample.id,
          companyName: sample.companyName,
          isFirebaseSession: false,
        },
      };
    });
  };

  const signOut = async () => {
    try {
      if (firebaseUser) {
        await logOutUser();
      }
    } catch {
      // Continue clearing local session
    }
    setState((prev) => ({
      ...prev,
      currentUser: null,
    }));
  };

  const submitAccountRequest = (payload) => {
    const reqId = `req-${Date.now()}`;
    const submittedAt = new Date().toISOString().slice(0, 10);
    const newReq = {
      ...payload,
      id: reqId,
      submittedAt,
    };

    if (isLiveVerifiedUser) {
      submitRequestToFirestore(reqId, newReq);
    }

    setState((prev) => ({
      ...prev,
      pendingRequests: [newReq, ...prev.pendingRequests],
      activities: appendActivity(
        `${payload.companyName} / Access request received`,
        `${payload.contactName} · Awaiting approval`,
        prev
      ),
    }));
  };

  const approveRequest = (requestId) => {
    const req = state.pendingRequests.find((r) => r.id === requestId);
    if (!req) return;
    const existing = state.companies.find(
      (c) => c.id === req.existingCompanyId || c.companyName.toLowerCase() === req.companyName.toLowerCase()
    );

    if (!existing) {
      const newId = `${req.companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
      const newCompany = {
        id: newId,
        companyName: req.companyName,
        businessType: req.businessType || 'Local business',
        contactName: req.contactName,
        contactEmail: req.contactEmail,
        ownerUid: req.requesterUid || firebaseUser?.uid || newId,
        role: 'client',
        status: 'active',
        serviceNeeds: req.serviceNeeds,
        internalNotes: req.projectNotes || 'Approved via Admin Hub.',
        watermarkEnabled: true,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      if (isLiveAdminWriteAllowed) {
        saveCompanyToFirestore(newId, newCompany, true);
      }
    }

    if (isLiveAdminWriteAllowed) {
      updateRequestStatusInFirestore(requestId, 'approved');
      addActivityToFirestore(
        `act-${Date.now()}`,
        `${req.companyName} / Invitation approved`,
        `${req.contactEmail} · Account invitation sent`,
        'Just now'
      );
    }

    setState((prev) => {
      const targetReq = prev.pendingRequests.find((r) => r.id === requestId);
      if (!targetReq) return prev;
      const exist = prev.companies.find(
        (c) =>
          c.id === targetReq.existingCompanyId ||
          c.companyName.toLowerCase() === targetReq.companyName.toLowerCase()
      );
      let nextCompanies = prev.companies;
      if (!exist) {
        const newId = `${targetReq.companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
        nextCompanies = [
          ...prev.companies,
          {
            id: newId,
            companyName: targetReq.companyName,
            businessType: targetReq.businessType || 'Local business',
            contactName: targetReq.contactName,
            contactEmail: targetReq.contactEmail,
            role: 'client',
            status: 'active',
            serviceNeeds: targetReq.serviceNeeds,
            internalNotes: targetReq.projectNotes || 'Approved via Admin Hub.',
            watermarkEnabled: true,
            createdAt: new Date().toISOString().slice(0, 10),
          },
        ];
      }
      return {
        ...prev,
        companies: nextCompanies,
        pendingRequests: prev.pendingRequests.filter((r) => r.id !== requestId),
        activities: appendActivity(
          `${targetReq.companyName} / Invitation approved`,
          `${targetReq.contactEmail} · Account invitation sent`,
          prev
        ),
      };
    });
  };

  const rejectRequest = (requestId) => {
    const req = state.pendingRequests.find((r) => r.id === requestId);
    if (isLiveAdminWriteAllowed && req) {
      updateRequestStatusInFirestore(requestId, 'rejected');
    }
    setState((prev) => {
      const target = prev.pendingRequests.find((r) => r.id === requestId);
      return {
        ...prev,
        pendingRequests: prev.pendingRequests.filter((r) => r.id !== requestId),
        activities: target
          ? appendActivity(`${target.companyName} / Request declined`, `${target.contactEmail}`, prev)
          : prev.activities,
      };
    });
  };

  const createOrInviteCompany = (companyName, contactEmail, isNewCompany) => {
    const cleanName = companyName.trim() || 'New Partner Studio';
    const cleanEmail = contactEmail.trim() || 'contact@partner.example';
    const newId = `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

    if (isNewCompany && isLiveAdminWriteAllowed) {
      const newCompany = {
        id: newId,
        companyName: cleanName,
        businessType: 'Local business',
        contactName: cleanEmail.split('@')[0],
        contactEmail: cleanEmail,
        ownerUid: firebaseUser?.uid || newId,
        role: 'client',
        status: 'active',
        serviceNeeds: ['Photography'],
        internalNotes: 'Created directly in Admin Hub.',
        watermarkEnabled: true,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      saveCompanyToFirestore(newId, newCompany, true);
    }

    setState((prev) => {
      if (isNewCompany) {
        const newCompany = {
          id: newId,
          companyName: cleanName,
          businessType: 'Local business',
          contactName: cleanEmail.split('@')[0],
          contactEmail: cleanEmail,
          role: 'client',
          status: 'active',
          serviceNeeds: ['Photography'],
          internalNotes: 'Created directly in Admin Hub.',
          watermarkEnabled: true,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        return {
          ...prev,
          companies: [...prev.companies, newCompany],
          activities: appendActivity(`${cleanName} / Company created`, `Invited ${cleanEmail}`, prev),
        };
      }
      return {
        ...prev,
        activities: appendActivity(`${cleanName} / Contact invited`, `Invitation sent to ${cleanEmail}`, prev),
      };
    });
  };

  const updateCompanyDetails = (companyId, updates) => {
    const current = state.companies.find((c) => c.id === companyId);
    if (isLiveAdminWriteAllowed && current) {
      saveCompanyToFirestore(companyId, { ...current, ...updates }, false);
    }
    setState((prev) => {
      const nextCompanies = prev.companies.map((c) =>
        c.id === companyId ? { ...c, ...updates } : c
      );
      const updated = nextCompanies.find((c) => c.id === companyId);
      const nextUser =
        prev.currentUser && prev.currentUser.companyId === companyId && updated
          ? { ...prev.currentUser, companyName: updated.companyName }
          : prev.currentUser;
      return {
        ...prev,
        companies: nextCompanies,
        currentUser: nextUser,
        activities: updated
          ? appendActivity(
              `${updated.companyName} / Account updated`,
              'Company profile or settings modified',
              prev
            )
          : prev.activities,
      };
    });
  };

  const toggleCompanyStatus = (companyId) => {
    const target = state.companies.find((c) => c.id === companyId);
    if (!target) return;
    const nextStatus = target.status === 'active' ? 'deactivated' : 'active';
    if (isLiveAdminWriteAllowed) {
      saveCompanyToFirestore(companyId, { ...target, status: nextStatus }, false);
    }
    setState((prev) => ({
      ...prev,
      companies: prev.companies.map((c) =>
        c.id === companyId ? { ...c, status: nextStatus } : c
      ),
      activities: appendActivity(
        `${target.companyName} / Status changed`,
        `Account set to ${nextStatus}`,
        prev
      ),
    }));
  };

  const deleteCompanyAccount = (companyId) => {
    if (isLiveAdminWriteAllowed) {
      deleteCompanyFromFirestore(companyId);
    }
    setState((prev) => {
      const target = prev.companies.find((c) => c.id === companyId);
      return {
        ...prev,
        companies: prev.companies.filter((c) => c.id !== companyId),
        activities: target
          ? appendActivity(
              `${target.companyName} / Account removed`,
              'Access revoked; files archived',
              prev
            )
          : prev.activities,
      };
    });
  };

  const toggleAssetFavorite = (assetId) => {
    const asset = state.assets.find((a) => a.id === assetId);
    if (isLiveVerifiedUser && asset) {
      updateAssetFieldsInFirestore(asset.companyId, asset.id, { favorited: !asset.favorited });
    }
    setState((prev) => ({
      ...prev,
      assets: prev.assets.map((a) => (a.id === assetId ? { ...a, favorited: !a.favorited } : a)),
    }));
  };

  const setAssetsFavorited = (assetIds, favorited) => {
    if (isLiveVerifiedUser) {
      state.assets
        .filter((a) => assetIds.includes(a.id))
        .forEach((a) => updateAssetFieldsInFirestore(a.companyId, a.id, { favorited }));
    }
    setState((prev) => ({
      ...prev,
      assets: prev.assets.map((a) => (assetIds.includes(a.id) ? { ...a, favorited } : a)),
    }));
  };

  const removeAssetsFromClientCollection = (assetIds) => {
    if (isLiveVerifiedUser) {
      state.assets
        .filter((a) => assetIds.includes(a.id))
        .forEach((a) =>
          updateAssetFieldsInFirestore(a.companyId, a.id, { removedByClient: true })
        );
    }
    setState((prev) => ({
      ...prev,
      assets: prev.assets.map((a) =>
        assetIds.includes(a.id) ? { ...a, removedByClient: true } : a
      ),
      activities: appendActivity(
        'Collection updated',
        `Client removed ${assetIds.length} item(s) from personal view`,
        prev
      ),
    }));
  };

  const bulkUpdateAssets = (assetIds, updates) => {
    if (isLiveAdminWriteAllowed) {
      state.assets
        .filter((a) => assetIds.includes(a.id))
        .forEach((a) => updateAssetFieldsInFirestore(a.companyId, a.id, updates));
    }
    setState((prev) => ({
      ...prev,
      assets: prev.assets.map((a) => (assetIds.includes(a.id) ? { ...a, ...updates } : a)),
      activities: appendActivity(
        'Delivery settings updated',
        `Updated ${assetIds.length} asset(s) in Company Content Manager`,
        prev
      ),
    }));
  };

  const deleteAssets = (assetIds) => {
    if (isLiveAdminWriteAllowed) {
      state.assets
        .filter((a) => assetIds.includes(a.id))
        .forEach((a) => deleteAssetFromFirestore(a.companyId, a.id));
    }
    setState((prev) => ({
      ...prev,
      assets: prev.assets.filter((a) => !assetIds.includes(a.id)),
      activities: appendActivity(
        'Assets permanently deleted',
        `Removed ${assetIds.length} asset(s) from delivery library`,
        prev
      ),
    }));
  };

  const addCompanyAssets = (companyId, kind, files, customTitle) => {
    const additions = [];
    if (files && files.length > 0) {
      Array.from(files).forEach((file, idx) => {
        const isImage = file.type.startsWith('image/');
        const objectUrl = isImage ? URL.createObjectURL(file) : undefined;
        additions.push({
          id: `asset-${Date.now()}-${idx}`,
          companyId,
          kind,
          title: file.name.replace(/\.[^.]+$/, ''),
          url: objectUrl,
          aspect: kind === 'video' ? '16:9' : undefined,
          formatLabel: 'Uploaded · Hidden by default',
          visibility: 'hidden',
          releaseStatus: 'not_released',
          favorited: false,
          removedByClient: false,
        });
      });
    } else {
      additions.push({
        id: `asset-${Date.now()}`,
        companyId,
        kind,
        title: customTitle || `New ${kind} draft`,
        aspect: kind === 'video' ? '16:9' : undefined,
        formatLabel: 'Pending preparation · Hidden by default',
        visibility: 'hidden',
        releaseStatus: 'not_released',
        favorited: false,
        removedByClient: false,
      });
    }

    if (isLiveAdminWriteAllowed) {
      additions.forEach((item) => saveAssetToFirestore(companyId, item.id, item));
    }

    setState((prev) => ({
      ...prev,
      assets: [...additions, ...prev.assets],
      activities: appendActivity(
        'New media queued',
        `Added ${additions.length} hidden draft(s) to company collection`,
        prev
      ),
    }));
  };

  const toggleFeaturedPhoto = (photoId, published) => {
    const target = state.featuredPhotos.find((p) => p.id === photoId);
    if (isLiveAdminWriteAllowed && target) {
      const updated = {
        ...target,
        published,
        addedDate: published ? target.addedDate || new Date().toISOString().slice(0, 10) : target.addedDate,
      };
      saveFeaturedPhotoToFirestore(photoId, updated, false);
    }
    setState((prev) => ({
      ...prev,
      featuredPhotos: prev.featuredPhotos.map((p) =>
        p.id === photoId
          ? {
              ...p,
              published,
              addedDate: published
                ? p.addedDate || new Date().toISOString().slice(0, 10)
                : p.addedDate,
            }
          : p
      ),
    }));
  };

  const saveFeaturedCollection = () => {
    if (isLiveAdminWriteAllowed) {
      state.featuredPhotos.forEach((photo) => saveFeaturedPhotoToFirestore(photo.id, photo, true));
    }
    setState((prev) => ({
      ...prev,
      activities: appendActivity(
        'Studio library / Featured collection saved',
        `${prev.featuredPhotos.filter((p) => p.published).length} watermarked public previews active`,
        prev
      ),
    }));
  };

  const submitReview = (rating, text) => {
    if (!state.currentUser) return;
    const revId = `rev-${Date.now()}`;
    const newReview = {
      id: revId,
      companyId: state.currentUser.companyId,
      companyName: state.currentUser.companyName,
      rating,
      text: text.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    if (isLiveVerifiedUser) {
      addReviewToFirestore(revId, newReview);
    }

    setState((prev) => ({
      ...prev,
      reviews: [newReview, ...prev.reviews],
      activities: appendActivity(
        `${prev.currentUser.companyName} / Review submitted`,
        `${rating} out of 5 stars published to Client Feedback Hub`,
        prev
      ),
    }));
  };

  const syncSampleDataToFirestore = async () => {
    if (!isLiveAdminWriteAllowed) {
      return { ok: false, error: 'Sign in with your verified Google admin account first.' };
    }
    await seedInitialStudioData(
      state.companies,
      state.assets,
      state.featuredPhotos,
      state.pendingRequests,
      state.activities
    );
    setFirestoreSynced(true);
    return { ok: true };
  };

  const resetDemoWorkspace = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
  };

  return (
    <WorkspaceContext.Provider
      value={{
        ...state,
        authReady,
        firebaseUser,
        firestoreSynced,
        signInWithCredentials,
        registerAccount,
        signInWithGoogleProvider,
        sendPasswordReset,
        signInWithDemo,
        signOut,
        submitAccountRequest,
        approveRequest,
        rejectRequest,
        createOrInviteCompany,
        updateCompanyDetails,
        toggleCompanyStatus,
        deleteCompanyAccount,
        toggleAssetFavorite,
        setAssetsFavorited,
        removeAssetsFromClientCollection,
        bulkUpdateAssets,
        deleteAssets,
        addCompanyAssets,
        toggleFeaturedPhoto,
        saveFeaturedCollection,
        submitReview,
        syncSampleDataToFirestore,
        resetDemoWorkspace,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within a WorkspaceProvider');
  return ctx;
}
