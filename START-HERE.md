> รุ่น 2.3.0: เพิ่มสำรองจ่าย / หักกลบรายจ่าย ดู OFFSET-GUIDE.md และเปิดแอปเต็มจาก demo/application.html

> รุ่น 2.2.1 — 21 ตุลาคม 2569: ใส่ Firebase Web config ของ x-money-b1c93 เรียบร้อยใน src/firebase-config.js และ .firebaserc แล้ว ไม่ต้องกรอก config ซ้ำ ค่าจาก environment ที่ไม่ว่างจะใช้แทนค่าเริ่มต้นได้
> ตรวจ API ตั้งค่า Authentication แล้วตอบ CONFIGURATION_NOT_FOUND จึงยังไม่ได้ทดสอบสร้างบัญชีจริง ต้องเริ่มตั้งค่า Authentication และเปิด Email/Password ใน Firebase Console ก่อน

> อัปเดต 2.2.0: เพิ่ม Login / สมัครสมาชิก / รีเซ็ตรหัสผ่าน / ยืนยันอีเมล ทั้งเดโมและแอปเต็ม เริ่มตั้งค่าที่ [SETUP-LOGIN.md](SETUP-LOGIN.md) ก่อนสมัครจริง

# X Money — เริ่มใช้งาน

รุ่น 2.1.1 / Aurora Royal / 18 ตุลาคม 2569

## เปิดบนคอมพิวเตอร์ตอนนี้
แตก ZIP เปิด X-Money-standalone.html ด้วย Chrome/Edge/Safari บนคอมพิวเตอร์
หน้าแรกกด “เพิ่มบัญชีแรก” → ใส่ชื่อ ประเภท และยอดตั้งต้น → บันทึก
เพิ่มบัตรด้วยปุ่ม “เพิ่มบัตร” ใส่ยอดหนี้ตั้งต้นเป็นบวก และตรวจวันตัดรอบ/วันชำระจากใบแจ้งหนี้
เงินสดใช้เพิ่มบัญชี ประเภทเงินสด ส่วนธนาคารหลายบัญชีเพิ่มแยกกันได้
ข้อมูลเริ่มว่าง ไม่มีเงินตัวอย่างจากภาพดีไซน์
เก็บข้อมูลในเบราว์เซอร์นี้ สำรอง Excel เป็นระยะ; การล้างข้อมูลเบราว์เซอร์อาจทำให้ข้อมูลหาย
บนมือถือใช้ URL HTTPS หลัง deploy; เปิด HTML ผ่านแอป Files ไม่ใช่วิธีใช้งานที่ยืนยันแล้ว

## ขั้นที่เจ้าของบัญชีต้องทำเพื่อขึ้นเว็บ
1. GitHub บัญชี kggetter-bit: สร้าง repository ชื่อ x-money แบบ Private แล้วอนุญาตให้การเชื่อม GitHub ใน ChatGPT เข้าถึง repository นี้ ส่งลิงก์ repository ในแชต
2. เชื่อม Firebase ผ่านหน้าปลั๊กอินใน ChatGPT แล้วเลือก/สร้าง Firebase project ที่จะใช้ ส่ง Project ID ได้ (ไม่ใช่ secret)
3. เปิด Google sign-in และบริการที่ต้องใช้ใน Firebase; หาก backend/Storage ต้องมี billing ให้เจ้าของเปิดด้วยตนเอง
4. ตั้ง TWELVE_DATA_API_KEY ใน Secret Manager เมื่อต้องการราคาหุ้นออนไลน์ ห้ามส่ง API secret หรือ service-account JSON ในแชต

เมื่อข้อ 1–2 พร้อม จึงสามารถนำซอร์สขึ้น repository และทำขั้น deploy/ทดสอบออนไลน์ต่อในบัญชีของคุณได้

## ชุดติดตั้งสำหรับผู้ดูแล
ทำงานจากโฟลเดอร์ x-money (ให้ package.json อยู่ราก repository)
- npm ci
- npm ci --prefix functions
- คัดลอก .env.example เป็น .env.local แล้วตั้งค่า Firebase Web app
- npm run check:hosting หรือตรวจครบด้วย npm run check:full
- npm test และ npm run test:server
- npm run build
- firebase login และ firebase use --add เพื่อเลือก project ให้ตรง Web config
- npm run deploy:hosting สำหรับหน้าเว็บเท่านั้น (ไม่ติดตั้ง rules/backend)
- npm run deploy สำหรับทั้งระบบ หลังเตรียมบริการและ secret ตาม README.md

check:* ตรวจแค่ไฟล์และค่าที่จำเป็น ไม่ยืนยันว่าสิทธิ์ บริการ หรือ billing ใช้งานได้
ไฟล์แนบต้องสำรองแยกจาก Excel; Excel ไม่ฝังไฟล์ใบเสร็จ

## สถานะจริง
ซอร์สและ build พร้อม; ฟอร์มหลักผ่านการตรวจใน DOM จำลอง
ยังไม่ขึ้น GitHub/Firebase ไม่มี URL ใช้งานจริง ไม่มีการตรวจมือถือจริง/Push/ซิงก์ข้ามเครื่อง/สิทธิ์ออนไลน์
ห้ามถือว่ารุ่นนี้ผ่านการทดสอบระบบการเงิน production แล้ว
