"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { toast } from "sonner"

interface PurchaseOrder {
  id: string
  tanggal: string
  namaBarang: string
  jumlah: number
  hargaSatuan: number
  namaRS: string
}

interface PODialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  po?: PurchaseOrder | null
  onSuccess: () => void
}

export function PODialog({ open, onOpenChange, po, onSuccess }: PODialogProps) {
  const [formData, setFormData] = useState({
    tanggal: "",
    namaBarang: "",
    jumlah: "",
    hargaSatuan: "",
    namaRS: "",
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (po) {
      setFormData({
        tanggal: new Date(po.tanggal).toISOString().split('T')[0],
        namaBarang: po.namaBarang,
        jumlah: po.jumlah.toString(),
        hargaSatuan: po.hargaSatuan.toString(),
        namaRS: po.namaRS,
      })
    } else {
      setFormData({
        tanggal: "",
        namaBarang: "",
        jumlah: "",
        hargaSatuan: "",
        namaRS: "",
      })
    }
  }, [po])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const jumlah = parseInt(formData.jumlah)
      const hargaSatuan = parseFloat(formData.hargaSatuan)

      const url = po ? `/api/po/${po.id}` : "/api/po"
      const method = po ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          jumlah,
          hargaSatuan,
        }),
      })

      if (response.ok) {
        toast.success(po ? "Data berhasil diperbarui" : "Data berhasil ditambahkan")
        onSuccess()
        onOpenChange(false)
      } else {
        toast.error("Gagal menyimpan data")
      }
    } catch (error) {
      toast.error("Gagal menyimpan data")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {po ? "Edit Purchase Order" : "Tambah Purchase Order"}
          </DialogTitle>
          <DialogDescription>
            {po ? "Perbarui data purchase order" : "Tambah data purchase order baru"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="tanggal" className="text-right">
                Tanggal
              </Label>
              <Input
                id="tanggal"
                type="date"
                value={formData.tanggal}
                onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="namaBarang" className="text-right">
                Nama Barang
              </Label>
              <Input
                id="namaBarang"
                value={formData.namaBarang}
                onChange={(e) => setFormData({ ...formData, namaBarang: e.target.value })}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="jumlah" className="text-right">
                Jumlah
              </Label>
              <Input
                id="jumlah"
                type="number"
                value={formData.jumlah}
                onChange={(e) => setFormData({ ...formData, jumlah: e.target.value })}
                className="col-span-3"
                required
                min="1"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="hargaSatuan" className="text-right">
                Harga Satuan
              </Label>
              <Input
                id="hargaSatuan"
                type="number"
                step="0.01"
                value={formData.hargaSatuan}
                onChange={(e) => setFormData({ ...formData, hargaSatuan: e.target.value })}
                className="col-span-3"
                required
                min="0"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="namaRS" className="text-right">
                Nama RS
              </Label>
              <Input
                id="namaRS"
                value={formData.namaRS}
                onChange={(e) => setFormData({ ...formData, namaRS: e.target.value })}
                className="col-span-3"
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading ? "Memproses..." : (po ? "Perbarui" : "Simpan")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}