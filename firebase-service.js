// retech hub — firebase service
// handles authentication and firestore database operations

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail, updateProfile, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getFirestore, collection, addDoc, query, where, getDocs, orderBy } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// firebase config
const firebaseConfig = {
    apiKey: "AIzaSyDFQrKr9BvR3eG9Fzr0ejgszD2c9_sEUQI",
    authDomain: "retech-hub.firebaseapp.com",
    projectId: "retech-hub",
    storageBucket: "retech-hub.firebasestorage.app",
    messagingSenderId: "399769346191",
    appId: "1:399769346191:web:dacd4a8ccb96cc9c3c10fa"
};

// initialize firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ── auth service ──
const AuthService = {
    async login(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    },

    async register(email, password) {
        return createUserWithEmailAndPassword(auth, email, password);
    },

    async resetPassword(email) {
        return sendPasswordResetEmail(auth, email);
    },

    async updateUserProfile(displayName) {
        const user = auth.currentUser;
        if (user) {
            return updateProfile(user, { displayName });
        }
    },

    getCurrentUser() {
        return auth.currentUser;
    },

    async logout() {
        return signOut(auth);
    },

    // auth state listener — dispatches custom event for the account page to handle
    init() {
        onAuthStateChanged(auth, (user) => {
            window.dispatchEvent(new CustomEvent('authStateChanged', { detail: user }));
        });
    }
};

// ── database service ──
const DatabaseService = {
    async saveOrder(orderData) {
        const user = auth.currentUser;
        const docData = {
            ...orderData,
            userId: user ? user.uid : 'guest',
            createdAt: new Date().toISOString()
        };
        return addDoc(collection(db, 'orders'), docData);
    },

    async getUserOrders(userId) {
        const q = query(
            collection(db, 'orders'),
            where('userId', '==', userId),
            orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }
};

// attach to window so non-module scripts can use them
window.AuthService = AuthService;
window.DatabaseService = DatabaseService;

// initialize auth state listener
AuthService.init();
