> รุ่น 2.2.1 — 21 ตุลาคม 2569: ใส่ Firebase Web config ของ x-money-b1c93 เรียบร้อยใน src/firebase-config.js และ .firebaserc แล้ว ไม่ต้องกรอก config ซ้ำ ค่าจาก environment ที่ไม่ว่างจะใช้แทนค่าเริ่มต้นได้
> ตรวจ API ตั้งค่า Authentication แล้วตอบ CONFIGURATION_NOT_FOUND จึงยังไม่ได้ทดสอบสร้างบัญชีจริง ต้องเริ่มตั้งค่า Authentication และเปิด Email/Password ใน Firebase Console ก่อน

# เปิดใช้งานสมาชิกจริง — X Money 2.2.0

โค้ดเชื่อม Firebase Authentication จริงแล้ว ไม่จำลองการสมัครและไม่เก็บรหัสผ่านในไฟล์/ฐานข้อมูลของแอป ZIP ผูกกับ x-money-b1c93 แล้ว แต่ต้องเปิดบริการ Authentication ก่อนสมัครได้

## 1. Firebase
1. เปิด https://console.firebase.google.com เลือกหรือสร้าง project ของคุณ
2. Project settings → Your apps → สร้าง Web app แล้วนำ Firebase Web config มาใส่ตามตารางด้านล่าง
3. Authentication → Sign-in method → เปิด Email/Password (วิธีรหัสผ่าน ไม่ใช่ email-link) และ Save
4. ถ้าต้องการ Google login ให้เปิด Google provider เพิ่มด้วย
5. Authentication → Settings → Authorized domains เพิ่ม hostname ที่ใช้จริง เช่น YOURNAME.github.io หรือโดเมนของ Firebase Hosting (ไม่ใส่ https:// และ path)
6. ตรวจ Templates สำหรับ Email address verification และ Password reset
7. ตั้ง password policy อย่างน้อย 8 ตัวอักษรให้ตรงกับแบบฟอร์ม หากตั้งนโยบายเพิ่ม ผู้สมัครต้องผ่านนโยบาย Firebase ด้วย

## 2. GitHub Pages เดโม
Repository → Settings → Secrets and variables → Actions → Variables ใส่:

| Variable | ค่าใน Firebase Web config |
| --- | --- |
| VITE_FIREBASE_API_KEY | apiKey |
| VITE_FIREBASE_AUTH_DOMAIN | authDomain |
| VITE_FIREBASE_PROJECT_ID | projectId |
| VITE_FIREBASE_APP_ID | appId |
| VITE_FIREBASE_STORAGE_BUCKET | storageBucket |
| VITE_FIREBASE_MESSAGING_SENDER_ID | messagingSenderId |

Web config ใช้ในหน้าเว็บและไม่ใช่ service-account private key ห้ามนำ service-account JSON มาใส่ตัวแปรเหล่านี้

ตั้ง Pages → Source เป็น GitHub Actions แล้วรัน Publish X Money Demo ใหม่
Workflow จะ build ระบบสมาชิกด้วยค่าของคุณก่อนเผยแพร่ ต้องรันใหม่หลังเปลี่ยน Variables
ห้ามอัปโหลดเฉพาะ demo/auth.js ที่ build โดยไม่มี config แล้วคาดว่าจะสมัครได้

## 3. แอปเต็ม
คัดลอก .env.example เป็น .env.local แล้วใส่ค่าเดียวกัน
```
npm ci
npm run build
```
Deploy ตาม README.md รวม Firestore rules ก่อนเปิดซิงก์จริง
Firebase Authentication แยกจาก Firestore: สมัครสำเร็จไม่ได้หมายความว่า Cloud sync ติดตั้งแล้ว
ข้อมูลการเงินของผู้ใช้แยกตาม Firebase UID; ข้อมูล guest ในเครื่องไม่ถูกย้ายเข้าบัญชีใหม่อัตโนมัติ
ผู้ใช้ต้องส่งออก/นำเข้า Excel หากต้องการย้ายข้อมูลเดิม

## 4. ตรวจรับบนเว็บจริง
- สมัครด้วยอีเมลที่คุณรับจดหมายได้ → ตรวจพบ user ใน Authentication → Users
- ตรวจอีเมลยืนยัน กดลิงก์ แล้วกด “ฉันยืนยันอีเมลแล้ว”
- ออกจากระบบ แล้วเข้าสู่ระบบด้วยอีเมล/รหัสผ่านเดิม
- ทดสอบรหัสผ่านผิดและสมัครอีเมลซ้ำ
- กดลืมรหัสผ่าน เปิดลิงก์ในอีเมล ตั้งรหัสผ่านใหม่ และเข้าสู่ระบบอีกครั้ง
- สำหรับแอปเต็ม ทดสอบคนละบัญชีว่าไม่เห็นข้อมูลกัน และตรวจซิงก์ข้ามอุปกรณ์หลัง deploy rules

อีเมลยืนยันมีสถานะและปุ่มส่งซ้ำ แต่รุ่นนี้ยังอนุญาตบัญชีที่ยังไม่ยืนยันอีเมลให้เข้าแดชบอร์ดได้
เดโมยังเป็นข้อมูลการเงินจำลองและรีเซ็ตเมื่อ reload แม้ login แล้ว; บัญชีสมาชิกถูกสร้างจริงใน Firebase project
ไม่มีการทดสอบสมัครออนไลน์/รับอีเมลจริงในขั้นตอนสร้าง ZIP เพราะยังไม่ได้รับ config หรือเข้าถึง Firebase project

เอกสารอ้างอิง:
https://firebase.google.com/docs/auth/web/password-auth
https://firebase.google.com/docs/auth/web/manage-users
