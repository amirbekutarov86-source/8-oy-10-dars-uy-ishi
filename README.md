# article — NestJS + Sequelize (PostgreSQL)

Auth (register, login, me) + profil rasmini yuklash (multer), Swagger hujjati.

## Ishga tushirish
```bash
npm install
# PostgreSQL: CREATE DATABASE article;
# .env ichida DB_PASSWORD va JWT_SECRET ni moslang
npm run start
```
Server: http://localhost:3000 — **Swagger: http://localhost:3000/docs**

## Rasm yuklash (avatar)
1. Swagger'da `POST /auth/register` yoki `POST /auth/login` → `accessToken` ni oling.
2. Yuqoridagi **Authorize** tugmasiga tokenni qo'ying.
3. `POST /auth/me/avatar` → **Choose file** orqali rasm tanlang → Execute.
4. Javobdagi `image` (masalan `/uploads/avatars/3f1c...jpg`) ni brauzerda oching: `http://localhost:3000/uploads/avatars/3f1c...jpg`.
5. Qayta yuklasangiz eski rasm diskdan o'chadi. `DELETE /auth/me/avatar` rasmni olib tashlaydi.

curl bilan:
```bash
curl -X POST http://localhost:3000/auth/me/avatar \
  -H "Authorization: Bearer TOKEN" -F "image=@/yo'l/rasm.jpg"
```

Qoidalar: faqat JPG / PNG / WEBP, 5 MB gacha, maydon nomi `image`. Fayl nomi tasodifiy (UUID) bo'ladi. MIME turidan tashqari faylning haqiqiy turi ham (magic bytes) tekshiriladi.
Sozlamalar: `src/shared/constants/upload.constants.ts`, multer sozlamasi: `src/shared/utils/upload.ts`.

## Endpointlar
| Metod | Yo'l | Himoya |
|---|---|---|
| POST | `/auth/register` | — |
| POST | `/auth/login` | — |
| GET | `/auth/me` | Bearer |
| PATCH | `/auth/me` | Bearer |
| POST | `/auth/me/avatar` | Bearer (multipart/form-data) |
| DELETE | `/auth/me/avatar` | Bearer |
| GET | `/uploads/avatars/<fayl>` | — (statik) |

Nodemailer: `.env` dagi `SMTP_*` to'ldirilsa, ro'yxatdan o'tganda xush kelibsiz xati yuboriladi (bo'sh bo'lsa ham hammasi ishlaydi).
