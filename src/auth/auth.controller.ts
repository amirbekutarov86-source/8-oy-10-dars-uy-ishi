import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AuthGuard } from '../common/guards/auth.guard';
import type { JwtPayload } from '../shared/interfaces';
import { avatarMulterOptions } from '../shared/utils/upload';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Ro‘yxatdan o‘tish' })
  @ApiResponse({ status: 201, description: '{ accessToken, user }' })
  @ApiResponse({ status: 409, description: 'Bu email allaqachon ro‘yxatdan o‘tgan' })
  @Post('register')
  register(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.register(createAuthDto);
  }

  @ApiOperation({ summary: 'Tizimga kirish (login)' })
  @ApiResponse({ status: 200, description: '{ accessToken, user }' })
  @ApiResponse({ status: 401, description: 'Email yoki parol noto‘g‘ri' })
  @HttpCode(200)
  @Post('login')
  login(@Body() loginAuthDto: LoginAuthDto) {
    return this.authService.login(loginAuthDto);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Joriy foydalanuvchi' })
  @ApiResponse({ status: 200, description: '{ id, name, email, role, image }' })
  @ApiResponse({ status: 401, description: 'Token yo‘q yoki noto‘g‘ri' })
  @UseGuards(AuthGuard)
  @Get('me')
  me(@CurrentUser() user: JwtPayload) {
    return this.authService.me(user.sub);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Profilni yangilash (ism va/yoki parol)' })
  @UseGuards(AuthGuard)
  @Patch('me')
  updateMe(@CurrentUser() user: JwtPayload, @Body() updateAuthDto: UpdateAuthDto) {
    return this.authService.updateMe(user.sub, updateAuthDto);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Profil rasmini yuklash (JPG, PNG yoki WEBP, 5 MB gacha)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['image'],
      properties: { image: { type: 'string', format: 'binary' } },
    },
  })
  @ApiResponse({ status: 201, description: '{ id, name, email, role, image }' })
  @ApiResponse({ status: 400, description: 'Rasm yuborilmagan yoki format noto‘g‘ri' })
  @ApiResponse({ status: 413, description: 'Fayl juda katta' })
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('image', avatarMulterOptions))
  @Post('me/avatar')
  uploadAvatar(@CurrentUser() user: JwtPayload, @UploadedFile() file?: Express.Multer.File) {
    return this.authService.updateAvatar(user.sub, file);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Profil rasmini o‘chirish' })
  @UseGuards(AuthGuard)
  @Delete('me/avatar')
  removeAvatar(@CurrentUser() user: JwtPayload) {
    return this.authService.removeAvatar(user.sub);
  }
}
