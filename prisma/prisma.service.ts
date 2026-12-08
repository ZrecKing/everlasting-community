import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  // Terhubung ke PostgreSQL saat module Nest dijalankan
  async onModuleInit() {
    await this.$connect();
  }

  // Putus koneksi dengan rapi saat aplikasi dimatikan
  async onModuleDestroy() {
    await this.$disconnect();
  }
}