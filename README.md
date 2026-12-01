# ใบงานที่ 2 — การออกแบบ API และ Routing (10301232)

โปรเจกต์ NestJS เดียว ครบทั้ง 3 โจทย์ ข้อมูลเก็บในหน่วยความจำ (รีสตาร์ทแล้วกลับเป็นชุดเดิม)

| โจทย์ | ทรัพยากร | เส้นทาง | ไฟล์ทดสอบ |
| --- | --- | --- | --- |
| 6.1 | equipments | `/v1/equipments` | `http/equipments.http` |
| 6.2 | menus | `/v1/menus` | `http/menus.http` |
| 6.3 | bookings | `/v1/bookings` | `http/bookings.http` |

## วิธีรัน

```bash
npm install
npm run start:dev
```

เปิดโฟลเดอร์ใน VS Code ติดตั้งส่วนขยาย **REST Client** (VS Code จะแนะนำให้เอง)
แล้วเปิดไฟล์ใน `http/` กด **Send Request** เหนือแต่ละคำขอ

## เส้นทางของแต่ละทรัพยากร (ลำดับการประกาศ)

| เมท็อด | เส้นทาง | สำเร็จ |
| --- | --- | --- |
| GET | `/v1/<resource>` (กรอง + page/limit) | 200 |
| GET | `/v1/<resource>/search?q=` | 200 |
| GET | `/v1/<resource>/:id` | 200 |
| POST | `/v1/<resource>` | 201 |
| PATCH | `/v1/<resource>/:id` | 200 |
| DELETE | `/v1/<resource>/:id` | 204 |

ข้อผิดพลาดคืนรหัส 400 / 404 พร้อม `statusCode` และ `message` เสมอ

## โครงสร้าง

```
src/
  main.ts                  เปิด URI versioning (/v1)
  app.module.ts
  common/
    validation.ts          ตรวจ body (POST ครบทุกเขตข้อมูล, PATCH บางเขตข้อมูล, ไม่รับเขตข้อมูลแปลกปลอม/id)
    query.ts               ตรวจ page/limit/ตัวกรอง/คำค้น และ paginate()
    memory-store.ts        คลังข้อมูลในหน่วยความจำ (findOne/create/update/remove)
  equipments/ menus/ bookings/
    *.data.ts              ข้อมูลตั้งต้น 10 รายการ (id 1-10)
    dto/                   CreateXxxDto, UpdateXxxDto
    *.service.ts  *.controller.ts  *.module.ts
http/                      API Contract + หลักฐานการทดสอบ
```
