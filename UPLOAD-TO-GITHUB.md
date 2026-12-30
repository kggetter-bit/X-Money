> รุ่น 2.3.0: เพิ่มสำรองจ่าย / หักกลบรายจ่าย ดู OFFSET-GUIDE.md และเปิดแอปเต็มจาก demo/application.html

> รุ่น 2.2.1 — 21 ตุลาคม 2569: ใส่ Firebase Web config ของ x-money-b1c93 เรียบร้อยใน src/firebase-config.js และ .firebaserc แล้ว ไม่ต้องกรอก config ซ้ำ ค่าจาก environment ที่ไม่ว่างจะใช้แทนค่าเริ่มต้นได้
> ตรวจ API ตั้งค่า Authentication แล้วตอบ CONFIGURATION_NOT_FOUND จึงยังไม่ได้ทดสอบสร้างบัญชีจริง ต้องเริ่มตั้งค่า Authentication และเปิด Email/Password ใน Firebase Console ก่อน

> อัปเดต 2.2.0: เพิ่ม Login / สมัครสมาชิก / รีเซ็ตรหัสผ่าน / ยืนยันอีเมล ทั้งเดโมและแอปเต็ม เริ่มตั้งค่าที่ [SETUP-LOGIN.md](SETUP-LOGIN.md) ก่อนสมัครจริง

# X Money — อัปโหลดขึ้น GitHub

ชุดนี้มี 2 ส่วน:
- `demo/index.html`: เดโมแบบที่อนุมัติ น้ำเงิน–ฟ้า–ขาว ภูเขาและวิวแม่น้ำ เพิ่มบัญชี/บัตร โอนเงิน รายรับ รายจ่าย ชำระบัตรได้ด้วยข้อมูลจำลอง ข้อมูลอยู่ในหน่วยความจำและรีเซ็ตเมื่อโหลดใหม่ กราฟ 6 เดือนเป็นตัวอย่างคงที่
- `src/`: ซอร์สแอปเต็ม Vite พร้อมระบบบันทึกข้อมูลและการตั้งค่า Firebase รุ่น 2.1.1 โครงสร้างหน้าแอปเต็มยังต่างจากเดโม จึงแยกสองส่วนไว้ชัดเจน

## อัปโหลด
1. แตก ZIP นี้บนคอมพิวเตอร์
2. สร้าง repository ใน GitHub เช่น `x-money`
3. อัปโหลดไฟล์และโฟลเดอร์ **ภายในโฟลเดอร์ที่แตก ZIP** ให้ `package.json`, `demo/`, `src/` และ `.github/` อยู่ราก repository
4. ตรวจว่าไฟล์ซ่อน `.github/`, `.gitignore`, `.env.example` ถูกอัปโหลดครบ หากใช้การเลือกไฟล์บนเว็บแล้วไม่เห็นไฟล์ซ่อน ให้ใช้ Git/GitHub Desktop
5. Commit ลง branch `main`

**ไม่ใช่อัปโหลดไฟล์ ZIP ทั้งก้อนลง repository** — GitHub ไม่แตก ZIP ให้เอง

## เปิดเดโมออนไลน์
- ใน repository ตั้ง Settings → Pages → Source เป็น GitHub Actions
- เปิด Actions → Publish X Money Demo → Run workflow หากยังไม่เริ่มอัตโนมัติ
- เมื่อสำเร็จ ลิงก์จะอยู่ในผลของ workflow/หน้า Pages
- หากแผนบัญชีไม่รองรับ Pages สำหรับ private repository ให้ใช้ public repository สำหรับเดโมข้อมูลจำลอง หรือนำเดโมไปโฮสต์ที่อื่น
- เดโมไม่ต้องใส่ Firebase key หรือ secrets และไม่ได้เชื่อมต่อธนาคารจริง

## เปิดเดโมจากไฟล์
เปิด `demo/index.html` ในเบราว์เซอร์คอมพิวเตอร์ โดยเก็บ `lucide.min.js` ไว้ข้างกัน ไอคอนจะทำงานโดยไม่ต้องโหลดจาก CDN

## รันแอปเต็ม
ต้องมี Node.js 22:
```
npm ci
npm run dev
```
ทดสอบและ build:
```
npm test
npm ci --prefix functions
npm run test:server
npm run build
```
การเปิดเดโมบน Pages ไม่ได้ติดตั้งแอปเต็มหรือ Firebase backend
Firebase workflows ตั้งเป็น manual เพื่อให้ตั้งค่าครบก่อน deploy ดู README.md และ START-HERE.md
อย่า commit `.env.local`, service-account JSON หรือ API secrets

## สถานะตรวจสอบ
แพ็กเกจนี้รวม source, lockfiles, icons, scenic assets, tests และ workflows ไม่มี node_modules, .git, credentials หรือข้อมูลบัญชีจริง
ยังไม่ได้ deploy หรือทดสอบบนมือถือจริง
