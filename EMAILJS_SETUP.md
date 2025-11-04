# คู่มือการตั้งค่า EmailJS สำหรับส่งอีเมลอัตโนมัติ

## ขั้นตอนการตั้งค่า (ใช้เวลาประมาณ 5-10 นาที)

### 1. สมัครสมาชิก EmailJS (ฟรี)
1. ไปที่ https://www.emailjs.com/
2. คลิก **Sign Up** ที่มุมขวาบน
3. สมัครด้วย Google Account หรืออีเมล
4. ยืนยันอีเมล (ถ้าจำเป็น)

### 2. เชื่อมต่อ Gmail Account
1. ในหน้า Dashboard คลิก **Email Services** ที่แถบด้านซ้าย
2. คลิกปุ่ม **Add New Service**
3. เลือก **Gmail**
4. คลิก **Connect Account**
5. เลือก Gmail account: **adthinkweb@gmail.com**
6. อนุญาตให้ EmailJS เข้าถึง (คลิก Allow)
7. ตั้งชื่อ Service (เช่น "Gmail - AdThink")
8. คลิก **Create Service**
9. **คัดลอก Service ID** (จะเป็นรูปแบบ `service_xxxxxxx`)

### 3. สร้าง Email Template
1. คลิก **Email Templates** ที่แถบด้านซ้าย
2. คลิกปุ่ม **Create New Template**
3. ตั้งชื่อ Template: "Quote Request - ใบเสนอราคา"
4. แก้ไข Template ให้เป็นดังนี้:

**Subject:**
```
ใบเสนอราคาใหม่จาก {{from_name}}
```

**Content (Body):**
```html
<h2>🔔 มีคำขอใบเสนอราคาใหม่</h2>

<h3>ข้อมูลผู้ติดต่อ:</h3>
<ul>
  <li><strong>ชื่อ:</strong> {{from_name}}</li>
  <li><strong>เบอร์โทร:</strong> {{from_phone}}</li>
  <li><strong>อีเมล:</strong> {{from_email}}</li>
</ul>

<h3>ข้อมูลสินค้า:</h3>
<ul>
  <li><strong>ประเภทสินค้า:</strong> {{product_types}}</li>
  <li><strong>ยี่ห้อ:</strong> {{brand}}</li>
  <li><strong>รุ่น:</strong> {{model}}</li>
  <li><strong>จำนวน:</strong> {{quantity}} เครื่อง</li>
</ul>

<h3>รายละเอียดเพิ่มเติม:</h3>
<p>{{details}}</p>

<h3>ช่องทางติดต่อกลับ:</h3>
<p>{{contact_method}}</p>

<hr>
<p><small>ส่งจากเว็บไซต์ AdThink - รับซื้อคอมพิวเตอร์มือสอง</small></p>
```

5. ตั้งค่า **To Email:**
   - Email Address: `{{to_email}}`

6. คลิก **Save** ที่มุมขวาบน
7. **คัดลอก Template ID** (จะเป็นรูปแบบ `template_xxxxxxx`)

### 4. รับ Public Key
1. คลิก **Account** ที่แถบด้านซ้าย
2. ในหน้า Account Settings หา **API Keys**
3. **คัดลอก Public Key** (จะเป็นรหัสยาวๆ ประมาณ 20 ตัวอักษร)

### 5. ตั้งค่าในโปรเจค
1. เปิดไฟล์ `.env` ในโฟลเดอร์โปรเจค
2. แทนที่ค่าต่อไปนี้:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx     # ใส่ Service ID ที่คัดลอกมา
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx   # ใส่ Template ID ที่คัดลอกมา
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxx        # ใส่ Public Key ที่คัดลอกมา
```

3. **บันทึกไฟล์**

### 6. รีสตาร์ทเซิร์ฟเวอร์
1. กด `Ctrl+C` ใน Terminal เพื่อหยุด dev server
2. รันคำสั่ง `npm run dev` ใหม่อีกครั้ง

### 7. ทดสอบ
1. เปิดเว็บไซต์ที่ http://localhost:8081
2. คลิกปุ่ม **"ขอใบเสนอราคา"**
3. กรอกฟอร์มให้ครบถ้วน
4. คลิก **"ส่งข้อมูล"**
5. ตรวจสอบอีเมล **adthinkweb@gmail.com** ว่าได้รับอีเมลหรือไม่

## หมายเหตุ

### Free Plan Limits:
- **200 อีเมล/เดือน** (ฟรี)
- เกินกว่านี้ต้องอัปเกรดเป็น Paid Plan

### การทำงาน:
- เมื่อลูกค้ากรอกฟอร์ม จะ**ส่งทั้ง 2 ช่องทาง**:
  1. ✅ ส่งอีเมลไปที่ adthinkweb@gmail.com (ผ่าน EmailJS)
  2. ✅ เปิด LINE พร้อมข้อความ (สำหรับลูกค้า)

### Troubleshooting:
- ถ้าส่งอีเมลไม่ได้ ตรวจสอบ:
  1. ✅ คัดลอก API Keys ถูกต้องหรือไม่
  2. ✅ รีสตาร์ทเซิร์ฟเวอร์หรือยัง
  3. ✅ เช็ค Console ว่ามี error หรือไม่ (กด F12)
  4. ✅ เช็คโควต้า 200 อีเมล/เดือนเต็มหรือยัง

### ความปลอดภัย:
- ✅ API Keys ถูกเก็บใน `.env` (ไม่ขึ้น Git)
- ✅ Public Key ใช้ได้แค่ส่งอีเมล (ไม่สามารถแก้ไข Settings ได้)
- ✅ Gmail ไม่ถูกบล็อคเพราะใช้ OAuth2

## ตัวอย่าง .env ที่ถูกต้อง
```env
VITE_EMAILJS_SERVICE_ID=service_abc123xyz
VITE_EMAILJS_TEMPLATE_ID=template_def456uvw
VITE_EMAILJS_PUBLIC_KEY=A1B2C3D4E5F6G7H8I9J0
```

## ติดต่อ Support
- EmailJS Documentation: https://www.emailjs.com/docs/
- EmailJS Support: support@emailjs.com
