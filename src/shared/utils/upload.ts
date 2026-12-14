import { BadRequestException } from '@nestjs/common';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { randomUUID } from 'crypto';
import { mkdirSync, promises as fs } from 'fs';
import { diskStorage } from 'multer';
import { basename, join } from 'path';
import {
  AUTH_MESSAGES,
  AVATAR_DIR,
  IMAGE_EXT_BY_MIME,
  IMAGE_MAX_SIZE_MB,
  UPLOAD_PUBLIC_PREFIX,
} from '../constants';

/**
 * Avatar yuklash sozlamasi (FileInterceptor ichida ishlatiladi):
 * - fayl nomi tasodifiy (UUID), foydalanuvchi bergan nom ishlatilmaydi
 * - faqat JPG / PNG / WEBP, hajmi IMAGE_MAX_SIZE_MB gacha, bitta fayl
 */
export const avatarMulterOptions: MulterOptions = {
  storage: diskStorage({
    destination: (_req, _file, cb) => {
      mkdirSync(AVATAR_DIR, { recursive: true });
      cb(null, AVATAR_DIR);
    },
    filename: (_req, file, cb) => cb(null, `${randomUUID()}${IMAGE_EXT_BY_MIME.get(file.mimetype)}`),
  }),
  limits: { fileSize: IMAGE_MAX_SIZE_MB * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (!IMAGE_EXT_BY_MIME.has(file.mimetype)) {
      return cb(new BadRequestException(AUTH_MESSAGES.IMAGE_INVALID), false);
    }
    cb(null, true);
  },
};

/**
 * MIME turi mijozdan keladi va soxta bo'lishi mumkin, shuning uchun faylning
 * haqiqiy turini birinchi baytlaridan (magic bytes) aniqlaymiz.
 */
export async function detectImageType(filePath: string): Promise<'jpeg' | 'png' | 'webp' | null> {
  const handle = await fs.open(filePath, 'r');
  try {
    const buf = Buffer.alloc(12);
    await handle.read(buf, 0, 12, 0);
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpeg';
    if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
    if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
    return null;
  } finally {
    await handle.close();
  }
}

export async function removeFile(filePath: string): Promise<void> {
  await fs.unlink(filePath).catch(() => undefined);
}

/** Bazada saqlangan ommaviy yo'l (/uploads/avatars/x.jpg) bo'yicha faylni diskdan o'chiradi */
export async function deleteStoredAvatar(publicPath: string | null | undefined): Promise<void> {
  if (!publicPath) return;
  const name = basename(publicPath);
  if (publicPath !== `${UPLOAD_PUBLIC_PREFIX}/avatars/${name}`) return; // faqat o'zimiz yaratgan yo'llar
  await removeFile(join(AVATAR_DIR, name));
}
