> รุ่น 2.3.0: เพิ่มสำรองจ่าย / หักกลบรายจ่าย ดู OFFSET-GUIDE.md และเปิดแอปเต็มจาก demo/application.html

> รุ่น 2.2.1 — 21 ตุลาคม 2569: ใส่ Firebase Web config ของ x-money-b1c93 เรียบร้อยใน src/firebase-config.js และ .firebaserc แล้ว ไม่ต้องกรอก config ซ้ำ ค่าจาก environment ที่ไม่ว่างจะใช้แทนค่าเริ่มต้นได้
> ตรวจ API ตั้งค่า Authentication แล้วตอบ CONFIGURATION_NOT_FOUND จึงยังไม่ได้ทดสอบสร้างบัญชีจริง ต้องเริ่มตั้งค่า Authentication และเปิด Email/Password ใน Firebase Console ก่อน

> อัปเดต 2.2.0: เพิ่ม Login / สมัครสมาชิก / รีเซ็ตรหัสผ่าน / ยืนยันอีเมล ทั้งเดโมและแอปเต็ม เริ่มตั้งค่าที่ [SETUP-LOGIN.md](SETUP-LOGIN.md) ก่อนสมัครจริง

# ชุด GitHub พร้อมเดโมที่อนุมัติ

เริ่มที่ [UPLOAD-TO-GITHUB.md](UPLOAD-TO-GITHUB.md)

เปิด `demo/index.html` เพื่อดูเดโมที่อนุมัติ ส่วนด้านล่างเป็นคู่มือแอปเต็ม

---

# X Money v2.1.1 — Aurora Royal

เริ่มจาก START-HERE.md สำหรับการตั้งบัญชีและขั้นเปิดใช้งานจริง

แอปภาษาไทยสำหรับธนาคารหลายบัญชี รายรับรายจ่าย หุ้น บัตรเครดิต ผ่อนชำระ บิล ประกัน รถ ภาษี และ Cashflow ล่วงหน้า

## สถานะชุดนี้

โค้ด frontend/backend และไฟล์ deploy พร้อม มีการทดสอบสูตรและฟอร์มใน DOM จำลอง แต่ยังไม่ได้สร้าง GitHub repository หรือ deploy Firebase ในบัญชีเจ้าของ ยังไม่ได้ทดสอบ Firebase/Push/ราคาออนไลน์/มือถือจริง ต้องเชื่อมบริการและทำ acceptance checklist ด้านล่างก่อนใช้เป็นข้อมูลหลัก

## เริ่มใช้

Node.js 22:

```bash
npm ci
npm run dev
```

หรือเปิด `X-Money-standalone.html` บนคอมพิวเตอร์เพื่อใช้งานในเครื่อง ไม่รองรับ Push และ offline PWA จาก file://; iPhone ควรเปิดเว็บ HTTPS ที่ deploy แล้ว

## ฟังก์ชัน

- บัญชีเงินสด ธนาคาร พอร์ต บัตร: โอนภายในไม่นับรายรับ/รายจ่ายซ้ำ
- รายการเงินมีเพิ่ม แก้ไข ลบ และค้นหา ส่งออก/นำเข้า Excel
- หุ้น: ซื้อขาย ต้นทุนถัวเฉลี่ย เงินสดในพอร์ต กำไรขายแล้ว/ยังไม่ขาย; Twelve Data สำหรับราคาและ FX ตามตลาด/แพ็กเกจที่รองรับ
- บัตร: ซื้อครั้งเดียวเพิ่มหนี้เต็มจำนวน, จ่ายบัตรลดหนี้ ไม่บันทึกรายจ่ายซ้ำ; สร้างรอบบิลจากยอดในระบบหลังวันตัดรอบ
- ผ่อน: บันทึกยอดรวมตลอดสัญญาครั้งเดียว แบ่งงวดเข้ารอบบิลพร้อมชดเชยเศษสตางค์งวดสุดท้าย วันตัดรอบงวดแรกต้องตรงวันตัดรอบของบัตร
- ยอดขั้นต่ำ: ใช้ % และ floor ที่ผู้ใช้ตั้งตามธนาคาร ไม่มีค่ากฎหมาย/ธนาคารที่เดามาให้; ดอกเบี้ยเป็นเครื่องมือประมาณแบบ principal × APR × days / 365 ไม่ใช่การจำลองทุกเงื่อนไขบัตร
- บิล/ประกัน: ตั้งรอบเดือน งวด และเตือนก่อนกำหนด; จ่ายบางส่วน/ครบและย้อนดูสถานะได้
- รถ: ลงทะเบียนรถ/เลขไมล์ บันทึกงานซ่อมล่าสุดต่อชื่อรายการ คำนวณรอบใหม่จากวันที่และไมล์จริง เตือนเมื่อใกล้ครบเวลา *หรือ* ระยะทาง; ไม่ลงรายจ่ายซ้ำเมื่อเลือกประวัติอย่างเดียว
- Cashflow 30/90/180 วัน: เงินปัจจุบัน + รายการอนาคต + รายรับ/รายจ่ายประจำ − บิล/งบบัตรประมาณ − งบทั่วไป แสดงวันเงินติดลบ
- ภาษี: worksheet ม.40(1)–(8), ค่าลดหย่อน, หัก ณ ที่จ่าย, เครดิตที่ยืนยันสิทธิแล้ว และรายการรอตรวจ; เงินเดือนจาก ledger นำเข้าอัตโนมัติ ไม่รวมรายการอื่นอัตโนมัติเพื่อหลีกเลี่ยงการนับซ้ำหรือจัดภาษีผิด
- สำรองก่อนแก้ไขใน IndexedDB เก็บ 30 ชุด; cloud backup ทุก revision เก็บ 30 ชุดเมื่อเปิด Functions; กู้คืนในหน้า “ข้อมูล / ตั้งค่า”
- ไฟล์แนบ PDF/JPG/PNG/WebP ต่ำกว่า 10 MB เก็บในอุปกรณ์และเลือกส่งขึ้น Firebase Storage; Excel เก็บ metadata/อ้างอิง ไม่ฝัง binary ของเอกสาร
- PWA เพิ่มไอคอนหน้าจอโฮม; cache เฉพาะ app shell สำหรับ offline; ข้อมูลการเงินไม่ถูก cache ผ่าน service worker
- ซิงก์อัตโนมัติหลังเชื่อม Firestore สำเร็จ ตรวจ revision ไม่เขียนทับเมื่อข้อมูลชนกัน
- Push สรุปรายการเวลา 08:00 Asia/Bangkok เมื่อ deploy backend และลงทะเบียนอุปกรณ์สำเร็จ; ข้อความไม่แสดงยอดเงินส่วนตัวบน lock screen

## เปิดบริการ Firebase

1. สร้าง/เลือก project ที่ https://console.firebase.google.com
2. ลงทะเบียน Web app; เปิด Google Authentication; เพิ่ม hostname ของเว็บใน Authorized domains
3. สร้าง Firestore (production mode), Cloud Storage และเปิด Cloud Messaging API
4. Firebase Functions/Scheduler และ Storage อาจต้องใช้ Blaze/บัญชี billing เจ้าของต้องเปิดและตั้ง budget alert เอง ชุดนี้ไม่เปิด billing ให้
5. คัดลอก `.env.example` เป็น `.env.local` เติม Web config, messagingSenderId, storageBucket และ VAPID public key จาก Cloud Messaging > Web Push certificates
6. ติดตั้ง Firebase CLI และเลือก project:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
npm ci --prefix functions
firebase functions:secrets:set TWELVE_DATA_API_KEY
npm test
npm run test:server
npm run build
firebase deploy --only hosting,firestore:rules,firestore:indexes,storage,functions
```

`TWELVE_DATA_API_KEY` เป็น API secret ตั้งผ่าน Secret Manager/CLI เท่านั้น ห้ามใส่ frontend, GitHub source หรือส่งในแชต บัญชี Twelve Data และสิทธิ์เข้าถึงตลาดต้องมีอยู่จริง หากไม่เปิดราคาออนไลน์ สามารถ deploy Functions เฉพาะ backupLedger และ remindDue แล้วใช้กรอกราคาเอง

7. เปิด URL HTTPS, login Google, ตรวจ sync แล้วกด “เปิด Push เมื่อปิดแอป”
8. บน iPhone เพิ่มเว็บไปหน้าจอโฮม เปิดผ่านไอคอน แล้วอนุญาต notification; การส่งขึ้นกับ browser/OS/เครือข่าย ไม่รับประกันเวลาตรงวินาที
9. ส่งไฟล์แนบขึ้น Cloud แยกจากข้อมูล ledger เพื่อให้เปิดข้ามอุปกรณ์ได้

ข้อมูล anonymous ในเครื่องกับ Google UID แยกกัน ต้อง export/import ข้อมูลเมื่อต้องการย้าย ไฟล์แนบในเครื่องไม่ย้าย owner อัตโนมัติ ให้แนบใหม่ในบัญชีที่ถูกต้อง

## GitHub

สร้าง private repository และ push ชุด source โดยไม่รวม `.env.local`, node_modules, ข้อมูลจริง หรือ service account JSON

```bash
git init
git add .
git commit -m "Build X Money v2"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/x-money.git
git push -u origin main
```

ตั้ง repository variables ให้ตรงทุกชื่อใน `.env.example` และ secret `FIREBASE_SERVICE_ACCOUNT` ใน GitHub Settings (ไม่ใช่ในไฟล์)

- `firebase-hosting.yml`: deploy หน้าเว็บเมื่อ push main
- `firebase-backend.yml`: deploy backend/rules/indexes ด้วย workflow_dispatch และ environment `production`
- Service account สำหรับ backend ต้องมีสิทธิ์ deploy Functions/Firestore/Storage และเข้าถึง secret ที่จำเป็น ชุดสิทธิ์ Hosting อย่างเดียวไม่เพียงพอ ใช้เอกสารทางการในการจัด IAM
- ก่อนเปิดใช้งานจริงตรวจว่าทั้ง frontend/backend/rules เป็นเวอร์ชันเดียวกัน

## ข้อกำหนดบัญชี/ภาษี

- บัตร/ผ่อนใช้ยอดรวมสัญญาเป็นค่าใช้จ่าย ณ วันซื้อ; cashflow สะท้อนเงินออกจริงเมื่อจ่ายบัตร
- ตรวจรอบบิลกับใบแจ้งยอดจริงเสมอ ไม่คำนวณเงื่อนไขดอกเบี้ย/ค่าปรับของทุกธนาคารอัตโนมัติ ปรับค่าธรรมเนียมเป็น expense จากบัตรได้
- รายการผ่อนห้ามบันทึกเพิ่มซ้ำเป็นบิลผ่อนอีกชุดหากอยู่ในยอดเรียกเก็บบัตรแล้ว
- Cashflow เป็นประมาณการ ไม่คาดเดารายรับที่ไม่ได้ตั้งไว้ งบทั่วไปต้องไม่รวมบิล/แผนที่บันทึกแล้ว; รอบบัตรที่ยังไม่ออกเป็นประมาณจากหนี้และแผนผ่อนปัจจุบัน
- การจ่ายบางส่วนงวดบัตรยังไม่ถือว่าจ่ายผ่อนครบ จน statement นั้นครบทั้งยอด
- ภาษีครอบคลุมเครื่องมือคำนวณและจัดข้อมูล ไม่ตัดสินสิทธิ์ยกเว้น การเลือกเสียภาษีสุดท้าย เครดิตปันผล/ต่างประเทศ อนุสัญญาหรือสถานะผู้มีถิ่นที่อยู่แทนผู้ใช้
- เงินเดือนรับสุทธิ + หัก ณ ที่จ่าย + รายการหัก payroll อื่น = gross สำหรับคำนวณ; ลดหย่อนประกันสังคม/กองทุนต้องเพิ่มตามสิทธิแยก
- เครดิตปันผลที่ต้อง gross-up ผู้ใช้ต้องรวมใน gross เอง; เครดิตอื่นกรอกเฉพาะสิทธิที่ตรวจแล้ว ไม่ใช้ยอดภาษีต่างประเทศทั้งหมดโดยอัตโนมัติ
- ค่าใช้จ่าย 40(1)+(2) 50% สูงสุดรวม 100,000, ส่วนตัว 60,000; ประเภทอื่นกรอกค่าใช้จ่ายที่มีสิทธิ; วิธีขั้นต่ำ 0.5% เมื่อเข้าเงื่อนไขและมากกว่า 5,000
- ยังไม่รองรับหุ้น split, short sale หรือ corporate actions อัตโนมัติ

## Excel / กู้คืน

ใช้ workbook ที่ export จาก X Money เท่านั้น เก็บ ID/ชื่อคอลัมน์และ sheet เดิม วันที่ YYYY-MM-DD ไม่ใช้สูตร
ผสานเฉพาะ ID ใหม่; ID เดิมค่าเปลี่ยนให้ใช้แทนที่ทั้งชุด ระบบดาวน์โหลด Excel สำรองก่อนนำเข้า รุ่นแรกนำเข้าใน v2 ได้
Excel เก็บข้อมูลบัญชีและ metadata ของไฟล์แนบ ไฟล์จริงต้องสำรองจากอุปกรณ์หรือ Cloud Storage
กู้คืน snapshot เป็นการแก้ไขใหม่ที่จะ sync ขึ้น Cloud และเก็บ revision ใหม่ ไม่ลบประวัติ Cloud เดิม
Cloud ledger จำกัด 850 KB ต่อผู้ใช้ในรุ่นนี้ หากเต็มต้อง export/archive หรือต่อยอดโครงสร้างข้อมูลเป็นหลายเอกสาร

## Acceptance หลังเปิดบริการ

- [ ] บัญชี Google A อ่านข้อมูล B ไม่ได้ (ทดสอบ Firestore และ Storage)
- [ ] Anonymous อ่าน ledger/attachments ไม่ได้
- [ ] ใช้ iPhone และ Android เพิ่มบัญชี/รายการแล้ว reload ข้อมูลยังอยู่
- [ ] เปิดสองอุปกรณ์ แก้ไขแล้ว sync; แก้ขณะ offline ต้องเตือน conflict ไม่เขียนทับ
- [ ] ส่ง Push ทดสอบขณะปิดเว็บและล็อกหน้าจอ; จ่ายครบแล้วไม่แจ้งงวดนั้นในวันถัดไป
- [ ] หลังแก้ไขมี Cloud backup และกู้คืนได้
- [ ] ราคา/FX ตรง symbol ตลาด สกุลเงิน และเวลาอ้างอิงของ provider
- [ ] ทดลอง import/export ด้วยสำเนาข้อมูล ไม่ใช้ข้อมูลจริงชุดเดียว
- [ ] deploy rules/indexes/storage rules สำเร็จ และตรวจ billing/budget

## แหล่งอ้างอิง

- https://firebase.google.com/docs/cloud-messaging/web/get-started
- https://firebase.google.com/docs/cloud-messaging/web/receive-messages
- https://firebase.google.com/docs/functions/schedule-functions
- https://firebase.google.com/docs/hosting/github-integration
- https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- https://twelvedata.com/docs
- https://www.rd.go.th/59668.html
- https://www.rd.go.th/555.html

ตรวจเอกสาร 17 ต.ค. 2569
