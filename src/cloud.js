import {firebaseEnv} from './firebase-config.js';
import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,sendEmailVerification,updateProfile,reload} from 'firebase/auth';
import {getFirestore,doc,getDoc,runTransaction,onSnapshot,setDoc,deleteDoc,collection,getDocs,query,orderBy,limit} from 'firebase/firestore';
import {getFunctions,httpsCallable} from 'firebase/functions';
import {getStorage,ref,uploadBytes,getBlob} from 'firebase/storage';
import {getMessaging,getToken,deleteToken,isSupported} from 'firebase/messaging';
const env=firebaseEnv(import.meta.env);
export const configured=Boolean(env.VITE_FIREBASE_API_KEY&&env.VITE_FIREBASE_PROJECT_ID);
let auth,db,app,revision=0,functions,storage,tokenDoc;
if(configured){app=initializeApp({apiKey:env.VITE_FIREBASE_API_KEY,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,projectId:env.VITE_FIREBASE_PROJECT_ID,appId:env.VITE_FIREBASE_APP_ID,messagingSenderId:env.VITE_FIREBASE_MESSAGING_SENDER_ID,storageBucket:env.VITE_FIREBASE_STORAGE_BUCKET});auth=getAuth(app);db=getFirestore(app);functions=getFunctions(app,'asia-southeast1');storage=getStorage(app);}
function owner(){if(!auth?.currentUser)throw Error('กรุณาเข้าสู่ระบบก่อน');return auth.currentUser.uid;}
function requireAuth(){if(!configured)throw Error('ยังไม่ได้ตั้งค่า Firebase สำหรับระบบสมาชิก');return auth;}
export const login=()=>signInWithPopup(requireAuth(),new GoogleAuthProvider());
export const loginEmail=(email,password)=>signInWithEmailAndPassword(requireAuth(),email,password);
export async function register(email,password,name){
 if(password.length<8)throw Error('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร');
 if(!name.trim())throw Error('กรุณาระบุชื่อ');
 const result=await createUserWithEmailAndPassword(requireAuth(),email,password);
 let warning='';
 try{await updateProfile(result.user,{displayName:name.trim()});}catch{warning='สร้างบัญชีแล้ว แต่บันทึกชื่อไม่สำเร็จ';}
 try{await sendEmailVerification(result.user);}catch{warning+=' สร้างบัญชีแล้ว แต่ส่งอีเมลยืนยันไม่สำเร็จ กรุณากดส่งอีเมลยืนยันอีกครั้ง';}
 return {user:result.user,warning:warning.trim()};
}
export const resetPassword=email=>sendPasswordResetEmail(requireAuth(),email);
export const verifyEmail=()=>{owner();return sendEmailVerification(auth.currentUser);};
export async function refreshUser(){owner();await reload(auth.currentUser);return auth.currentUser;}

export async function logout(){try{if(auth?.currentUser&&localStorage.getItem('x-money-push-'+owner()))await disablePush();}finally{await signOut(requireAuth());}}
export const watch=fn=>configured?onAuthStateChanged(auth,fn):fn(null);
export const acceptRevision=n=>revision=n;
export function listen(fn,error){return onSnapshot(doc(db,'users',owner(),'data','ledger'),snap=>fn(snap.exists()?{state:JSON.parse(snap.data().payload),revision:snap.data().revision}:null),error);}
export async function pull(){const snap=await getDoc(doc(db,'users',owner(),'data','ledger'));revision=snap.exists()?snap.data().revision:0;return snap.exists()?JSON.parse(snap.data().payload):null;}
export async function push(state){const id=owner(),payload=JSON.stringify(state);if(new TextEncoder().encode(payload).length>850000)throw Error('ข้อมูลเกินขนาด Cloud รุ่นนี้ กรุณาสำรอง Excel');const ref=doc(db,'users',id,'data','ledger');const expected=revision;const next=await runTransaction(db,async tx=>{const snap=await tx.get(ref),current=snap.exists()?snap.data().revision:0;if(current!==expected)throw Error('ข้อมูล Cloud เปลี่ยนจากอีกอุปกรณ์ กรุณาดึงข้อมูลล่าสุดก่อน');tx.set(ref,{payload,revision:current+1,updatedAt:new Date().toISOString()});return current+1;});if(auth.currentUser?.uid===id)revision=next;return next;}
export async function history(){return (await getDocs(query(collection(db,'users',owner(),'backups'),orderBy('revision','desc'),limit(30)))).docs.map(d=>({id:d.id,...d.data()}));}
export async function attachmentUpload(file,id){const path=`users/${owner()}/attachments/${id}`;await uploadBytes(ref(storage,path),file,{contentType:file.type});return path;}
export async function attachmentDownload(path){if(!path.startsWith(`users/${owner()}/attachments/`))throw Error('ไฟล์แนบเป็นของบัญชีอื่น');return getBlob(ref(storage,path));}
export async function quotes(symbols){owner();return (await httpsCallable(functions,'refreshQuotes')({symbols})).data;}
export async function enablePush(){owner();if(!env.VITE_FIREBASE_VAPID_KEY)throw Error('ยังไม่ตั้งค่า VAPID key ของ Firebase');if(!await isSupported())throw Error('อุปกรณ์นี้ยังไม่รองรับ Push; บน iPhone ให้เพิ่มเว็บไปหน้าจอโฮมและเปิดจากไอคอน');if(await Notification.requestPermission()!=='granted')throw Error('ยังไม่ได้อนุญาตการแจ้งเตือน');const reg=await navigator.serviceWorker.register('/firebase-messaging-sw.js');await navigator.serviceWorker.ready;const token=await getToken(getMessaging(app),{vapidKey:env.VITE_FIREBASE_VAPID_KEY,serviceWorkerRegistration:reg});const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));const id=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');tokenDoc=doc(db,'users',owner(),'tokens',id);await setDoc(tokenDoc,{token,updatedAt:new Date().toISOString(),enabled:true});localStorage.setItem('x-money-push-'+owner(),id);return true;}
export async function disablePush(){const id=localStorage.getItem('x-money-push-'+owner());if(id)await deleteDoc(doc(db,'users',owner(),'tokens',id));if(await isSupported())await deleteToken(getMessaging(app));localStorage.removeItem('x-money-push-'+owner());tokenDoc=null;}
