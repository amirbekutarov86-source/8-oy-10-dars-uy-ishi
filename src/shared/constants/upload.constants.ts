import { join } from 'path';

/** Yuklangan fayllar loyiha ildizidagi `uploads/` papkasida saqlanadi */
export const UPLOAD_ROOT = join(process.cwd(), 'uploads');
export const AVATAR_DIR = join(UPLOAD_ROOT, 'avatars');

/** Brauzerdan ko'rinadigan yo'l: http://localhost:3000/uploads/avatars/<fayl> */
export const UPLOAD_PUBLIC_PREFIX = '/uploads';

export const IMAGE_MAX_SIZE_MB = 5;

/** Ruxsat etilgan MIME turlari va saqlanadigan kengaytma */
export const IMAGE_EXT_BY_MIME = new Map<string, string>([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
]);
