import {initializeApp} from 'firebase/app';
import {getMessaging,onBackgroundMessage} from 'firebase/messaging/sw';
const config=__FIREBASE_CONFIG__,cacheName=__CACHE_NAME__,assets=__ASSETS__;
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(windows=>{const w=windows.find(w=>w.url.startsWith(self.location.origin));return w?w.focus():clients.openWindow('/');}));});
if(config.apiKey){const app=initializeApp(config);onBackgroundMessage(getMessaging(app),payload=>{if(!payload.notification)return self.registration.showNotification('X Money',{body:'มีรายการใกล้ครบกำหนด เปิดแอปเพื่อตรวจสอบ',tag:'x-money-reminder'});});}
self.addEventListener('install',event=>{event.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('x-money-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).catch(()=>caches.match('/index.html')));return;}if(assets.includes(url.pathname))event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));});
