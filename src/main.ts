import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { UPLOAD_PUBLIC_PREFIX, UPLOAD_ROOT } from './shared/constants';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableCors();

  // Yuklangan rasmlar: http://localhost:3000/uploads/avatars/<fayl>
  app.useStaticAssets(UPLOAD_ROOT, {
    prefix: UPLOAD_PUBLIC_PREFIX,
    setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff'),
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Article API')
    .setDescription('NestJS + Sequelize: Auth (register, login, me) va profil rasmi yuklash')
    .setVersion('1.0')
    .addBearerAuth() // "Authorize" tugmasi: login'dan olingan accessToken'ni kiriting
    .build();
  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, swaggerConfig), {
    swaggerOptions: { persistAuthorization: true },
  });

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
  console.log(`Swagger: http://localhost:${port}/docs`);
}
void bootstrap();
