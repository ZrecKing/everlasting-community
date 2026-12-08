import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAnggotaDto } from './dto/create-anggota.dto';
import { UpdateAnggotaDto } from './dto/update-anggota.dto';

@Injectable()
export class AnggotaService {
  // Penyimpanan sekarang di PostgreSQL lewat Prisma (bukan array lagi)
  constructor(private readonly prisma: PrismaService) {}

  private async pastikanTrainerIdUnik(trainerId: string, kecualiId?: number) {
    const dobel = await this.prisma.anggota.findUnique({ where: { trainerId } });
    if (dobel && dobel.id !== kecualiId) {
      throw new ConflictException(
        `Trainer ID ${trainerId} sudah terdaftar atas nama ${dobel.nama}`,
      );
    }
  }

  async create(dto: CreateAnggotaDto) {
    await this.pastikanTrainerIdUnik(dto.trainerId);
    const status = dto.status ?? 'Aktif';
    return this.prisma.anggota.create({
      data: {
        nama: dto.nama.trim(),
        trainerId: dto.trainerId,
        totalFans: dto.totalFans,
        monthlyGain: dto.monthlyGain ?? 0,
        status,
        tanggalBergabung:
          dto.tanggalBergabung ?? new Date().toISOString().slice(0, 10),
        aktifDiClub: status !== 'Nonaktif',
      },
    });
  }

  findAll() {
    // Anggota terbaru tampil paling atas
    return this.prisma.anggota.findMany({ orderBy: { id: 'desc' } });
  }

  async findOne(id: number) {
    const a = await this.prisma.anggota.findUnique({ where: { id } });
    if (!a) throw new NotFoundException(`Anggota dengan id ${id} tidak ditemukan`);
    return a;
  }

  async update(id: number, dto: UpdateAnggotaDto) {
    await this.findOne(id); // lempar 404 kalau id tidak ada
    if (dto.trainerId !== undefined) {
      await this.pastikanTrainerIdUnik(dto.trainerId, id);
    }
    return this.prisma.anggota.update({
      where: { id },
      data: {
        ...dto,
        nama: dto.nama !== undefined ? dto.nama.trim() : undefined,
        // aktifDiClub diturunkan dari status, hanya dihitung ulang bila status diubah
        aktifDiClub:
          dto.status !== undefined ? dto.status !== 'Nonaktif' : undefined,
      },
    });
  }

  async remove(id: number) {
    const a = await this.findOne(id);
    await this.prisma.anggota.delete({ where: { id } });
    return { message: `Anggota ${a.nama} berhasil dihapus`, data: a };
  }
}