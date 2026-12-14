import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        dialect: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: Number(config.get('DB_PORT', 5432)),
        username: config.get<string>('DB_USER', 'postgres'),
        password: config.get<string>('DB_PASSWORD', 'postgres'),
        database: config.get<string>('DB_NAME', 'article'),
        autoLoadModels: true,
        synchronize: true, // jadvallar avtomatik yaratiladi
        sync: { alter: true }, // yangi ustun (image) mavjud jadvalga ham qo'shiladi. Productionda migratsiya ishlating
        logging: false,
      }),
    }),
  ],
})
export class DatabaseModule {}
