import { z } from "zod"

// Penawaran Harga Validation Schema
export const penawaranHargaSchema = z.object({
  tanggal: z.string().min(1, "Tanggal wajib diisi"),
  noSurat: z.string().min(1, "No. Surat wajib diisi"),
  namaRS: z.string().min(1, "Nama RS wajib diisi"),
})

// Surat Pesanan Validation Schema
export const suratPesananSchema = z.object({
  tanggal: z.string().min(1, "Tanggal wajib diisi"),
  noPesanan: z.string().min(1, "No. Pesanan wajib diisi"),
  produk: z.string().min(1, "Produk wajib diisi"),
  kuantiti: z.number().min(1, "Kuantiti harus lebih dari 0"),
  harga: z.number().min(1, "Harga harus lebih dari 0"),
})

// Purchase Order Validation Schema
export const purchaseOrderSchema = z.object({
  tanggal: z.string().min(1, "Tanggal wajib diisi"),
  namaBarang: z.string().min(1, "Nama Barang wajib diisi"),
  jumlah: z.number().min(1, "Jumlah harus lebih dari 0"),
  hargaSatuan: z.number().min(1, "Harga Satuan harus lebih dari 0"),
  namaRS: z.string().min(1, "Nama RS wajib diisi"),
})

// Type exports
export type PenawaranHargaInput = z.infer<typeof penawaranHargaSchema>
export type SuratPesananInput = z.infer<typeof suratPesananSchema>
export type PurchaseOrderInput = z.infer<typeof purchaseOrderSchema>