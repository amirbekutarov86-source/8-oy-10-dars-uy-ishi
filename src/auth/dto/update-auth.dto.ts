import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateAuthDto } from './create-auth.dto';

// Profilni yangilash: ism va/yoki parol (email o'zgartirilmaydi)
export class UpdateAuthDto extends PartialType(OmitType(CreateAuthDto, ['email'] as const)) {}
