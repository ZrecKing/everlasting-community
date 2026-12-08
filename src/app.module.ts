import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AnggotaModule } from './anggota/anggota.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, AnggotaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}