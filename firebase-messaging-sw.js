/* شعبة الحفاظ — مستقبل الإشعارات (يُرفع بجانب index.html في نفس المجلد) */
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyBv-w8ZPNPLdTHcini7fi8klfhM4UmFwpk",
  authDomain: "alhoffaz-ac5c9.firebaseapp.com",
  projectId: "alhoffaz-ac5c9",
  storageBucket: "alhoffaz-ac5c9.firebasestorage.app",
  messagingSenderId: "872063935706",
  appId: "1:872063935706:web:49a8bef2a42955c22bf1e3"
});
firebase.messaging();
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
