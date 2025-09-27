import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Data contoh Penawaran Harga
  const penawaranHarga = await prisma.penawaranHarga.createMany({
    data: [
      {
        tanggal: new Date('2025-01-15'),
        noSurat: 'PH/001/2025',
        namaRS: 'RSUD Dr. Sardjito'
      },
      {
        tanggal: new Date('2025-01-20'),
        noSurat: 'PH/002/2025',
        namaRS: 'RS Carolus'
      },
      {
        tanggal: new Date('2025-02-01'),
        noSurat: 'PH/003/2025',
        namaRS: 'RS Siloam'
      },
      {
        tanggal: new Date('2025-02-10'),
        noSurat: 'PH/004/2025',
        namaRS: 'RS Pondok Indah'
      },
      {
        tanggal: new Date('2025-02-15'),
        noSurat: 'PH/005/2025',
        namaRS: 'RSUD Dr. Sardjito'
      }
    ]
  })

  // Data contoh Surat Pesanan
  const suratPesanan = await prisma.suratPesanan.createMany({
    data: [
      {
        tanggal: new Date('2025-01-16'),
        noPesanan: 'SP/001/2025',
        produk: 'Alat Kesehatan A',
        kuantiti: 10,
        harga: 500000,
        total: 5000000
      },
      {
        tanggal: new Date('2025-01-21'),
        noPesanan: 'SP/002/2025',
        produk: 'Obat-obatan B',
        kuantiti: 25,
        harga: 75000,
        total: 1875000
      },
      {
        tanggal: new Date('2025-02-02'),
        noPesanan: 'SP/003/2025',
        produk: 'Perlengkapan Medis C',
        kuantiti: 15,
        harga: 300000,
        total: 4500000
      },
      {
        tanggal: new Date('2025-02-11'),
        noPesanan: 'SP/004/2025',
        produk: 'Alat Diagnostik D',
        kuantiti: 5,
        harga: 1200000,
        total: 6000000
      }
    ]
  })

  // Data contoh Purchase Order
  const purchaseOrder = await prisma.purchaseOrder.createMany({
    data: [
      {
        tanggal: new Date('2025-01-17'),
        namaBarang: 'Ventilator Portabel',
        jumlah: 2,
        hargaSatuan: 15000000,
        namaRS: 'RSUD Dr. Sardjito'
      },
      {
        tanggal: new Date('2025-01-22'),
        namaBarang: 'Infus Pump',
        jumlah: 10,
        hargaSatuan: 2500000,
        namaRS: 'RS Carolus'
      },
      {
        tanggal: new Date('2025-02-03'),
        namaBarang: 'Patient Monitor',
        jumlah: 3,
        hargaSatuan: 8000000,
        namaRS: 'RS Siloam'
      },
      {
        tanggal: new Date('2025-02-12'),
        namaBarang: 'ECG Machine',
        jumlah: 1,
        hargaSatuan: 25000000,
        namaRS: 'RS Pondok Indah'
      },
      {
        tanggal: new Date('2025-02-16'),
        namaBarang: 'Syringe Pump',
        jumlah: 8,
        hargaSatuan: 1800000,
        namaRS: 'RSUD Dr. Sardjito'
      }
    ]
  })

  console.log({
    penawaranHarga,
    suratPesanan,
    purchaseOrder
  })
  console.log('Data sample berhasil ditambahkan!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })