export const BCRYPT_SALT_ROUNDS = 10;

export const AUTH_MESSAGES = {
  EMAIL_TAKEN: 'Bu email allaqachon ro‘yxatdan o‘tgan',
  INVALID_CREDENTIALS: 'Email yoki parol noto‘g‘ri',
  TOKEN_MISSING: 'Token topilmadi',
  TOKEN_INVALID: 'Token noto‘g‘ri yoki muddati o‘tgan',
  USER_NOT_FOUND: 'Foydalanuvchi topilmadi',
  IMAGE_REQUIRED: 'Rasm yuboring (maydon nomi: image)',
  IMAGE_INVALID: 'Faqat JPG, PNG yoki WEBP rasm yuklash mumkin',
} as const;
