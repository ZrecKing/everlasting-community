-- CreateTable
CREATE TABLE "anggota" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(30) NOT NULL,
    "trainerId" VARCHAR(12) NOT NULL,
    "totalFans" INTEGER NOT NULL,
    "monthlyGain" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'Aktif',
    "tanggalBergabung" VARCHAR(10) NOT NULL,
    "aktifDiClub" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "anggota_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "anggota_trainerId_key" ON "anggota"("trainerId");
