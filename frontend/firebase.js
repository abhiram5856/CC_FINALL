// firebase.js - Initializes Firebase for the frontend
// Uses modular v9+ SDK via CDN

// Guard against multiple initializations when scripts are reloaded
if (!window.__firebaseInitialized) {
    window.__firebaseInitialized = true;

    // Your provided Firebase config
    const firebaseConfig = {
        apiKey: "AIzaSyCWDy-8OHBKNA0xp4lxFCMC8zYtPbl0RGE",
        authDomain: "campusconnect-18601.firebaseapp.com",
        projectId: "campusconnect-18601",
        storageBucket: "campusconnect-18601.firebasestorage.app",
        messagingSenderId: "1094089909969",
        appId: "1:1094089909969:web:fc2b73587f92f5f942c7f0",
        measurementId: "G-614BL63MVX"
    };

    // Load Firebase SDKs from CDN
    const scripts = [
        'https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js',
        'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth-compat.js',
        'https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore-compat.js',
        'https://www.gstatic.com/firebasejs/10.12.5/firebase-analytics-compat.js'
    ];

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = src;
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
        });
    }

    (async () => {
        try {
            for (const src of scripts) {
                await loadScript(src);
            }

            // Initialize Firebase
            const app = firebase.initializeApp(firebaseConfig);
            const auth = firebase.auth();
            const db = firebase.firestore();
            try { firebase.analytics(); } catch (e) {}

            // Expose singletons
            window.firebaseApp = app;
            window.firebaseAuth = auth;
            window.firestore = db;

            // Helpful collection refs
            window.collections = {
                users: () => firestore.collection('users'),
                posts: () => firestore.collection('skillSwapPosts'),
                anonFeed: () => firestore.collection('anonFeed'),
                events: () => firestore.collection('events')
            };

            // Emit ready event
            document.dispatchEvent(new Event('firebase-ready'));

            // Keep legacy localStorage in sync for existing UI code
            auth.onAuthStateChanged(async (user) => {
                if (user) {
                    try {
                        const doc = await db.collection('users').doc(user.uid).get();
                        const profile = doc.exists ? doc.data() : {
                            name: user.displayName || user.email.split('@')[0],
                            email: user.email,
                            role: '', year: '', stream: '', interests: []
                        };
                        const users = [profile];
                        localStorage.setItem('gm_users', JSON.stringify(users));
                        localStorage.setItem('gm_current', profile.email);
                    } catch (e) {
                        console.warn('Failed to sync user profile to localStorage', e);
                    }
                } else {
                    localStorage.removeItem('gm_current');
                }
                document.dispatchEvent(new Event('auth-state-changed'));
            });
        } catch (err) {
            console.error('Failed to initialize Firebase:', err);
        }
    })();
}


