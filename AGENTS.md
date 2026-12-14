# AGENTS.md

NestJS 11 + Sequelize (PostgreSQL) loyihasi: `article`.

## Tuzilma
- `src/auth/` — register / login / me. `dto/`, `entities/auth.entity.ts`, controller, module, service
- `src/common/` — umumiy guard va dekoratorlar (`guards/auth.guard.ts`, `decorators/current-user.decorator.ts`)
- `src/database/` — Sequelize ulanishi (`database.module.ts`)
- `src/shared/` — `constants`, `enums`, `interfaces`, `types`, `utils/nodemailer.ts`
- `src/app.module.ts`, `src/main.ts`

## Qoidalar
- DTO'larda `class-validator`; `ValidationPipe` global (`whitelist: true`).
- Model maydonlari oddiy dekoratorli maydon (`declare` ishlatilmaydi).
- Parol hech qachon javobda qaytarilmaydi.
- Fayl kengaytmalari faqat `.ts`. Ishga tushirish: `npm run start`.
