// Public Firebase Web App configuration; not a service-account credential.
export const firebaseDefaults = {
 VITE_FIREBASE_API_KEY: 'AIzaSyBCWCZ-lO6K3-XsD6cb7uS5-0YD_ZMHvB0',
 VITE_FIREBASE_AUTH_DOMAIN: 'x-money-b1c93.firebaseapp.com',
 VITE_FIREBASE_PROJECT_ID: 'x-money-b1c93',
 VITE_FIREBASE_STORAGE_BUCKET: 'x-money-b1c93.firebasestorage.app',
 VITE_FIREBASE_MESSAGING_SENDER_ID: '88190642815',
 VITE_FIREBASE_APP_ID: '1:88190642815:web:a0088b58d3a420deb16d4a'
};
export function firebaseEnv(overrides={}) {
 return {...firebaseDefaults,...Object.fromEntries(Object.entries(overrides).filter(([k,v])=>k.startsWith('VITE_FIREBASE_')&&typeof v==='string'&&v.trim()))};
}
