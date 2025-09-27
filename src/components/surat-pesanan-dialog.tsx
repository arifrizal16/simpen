"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { toast } from "sonner"
import { suratPesananSchema, type SuratPesananInput } from "@/lib/validations"

interface SuratPesanan {
  id: string
  tanggal: string
  noPesanan: string
  produk: string
  kuantiti: number
  harga: number
  total: number
}

interface SuratPesananDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  suratPesanan?: SuratPesanan | null
  onSuccess: () => void
}

export function SuratPesananDialog({ open, onOpenChange, suratPesanan, onSuccess }: SuratPesananDialogProps) {
  const form = useForm<SuratPesananInput>({
    resolver: zodResolver(suratPesananSchema),
    defaultValues: {
      tanggal: "",
      noPesanan: "",
      produk: "",
      kuantiti: 1,
      harga: 0,
    },
  })

  const { handleSubmit, reset, watch, formState: { isSubmitting } } = form

  // Watch kuantiti and harga for auto calculation
  const kuantiti = watch("kuantiti")
  const harga = watch("harga")

  useEffect(() => {
    if (suratPesanan) {
      reset({
        tanggal: new Date(suratPesanan.tanggal).toISOString().split('T')[0],
        noPesanan: suratPesanan.noPesanan,
        produk: suratPesanan.produk,
        kuantiti: suratPesanan.kuantiti,
        harga: suratPesanan.harga,
      })
    } else {
      reset({
        tanggal: "",
        noPesanan: "",
        produk: "",
        kuantiti: 1,
        harga: 0,
      })
    }
  }, [suratPesanan, reset])

  const onSubmit = async (data: SuratPesananInput) => {
    try {
      const total = data.kuantiti * data.harga

      const url = suratPesanan ? `/api/surat-pesanan/${suratPesanan.id}` : "/api/surat-pesanan"
      const method = suratPesanan ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          total,
        }),
      })

      if (response.ok) {
        toast.success(suratPesanan ? "Data berhasil diperbarui" : "Data berhasil ditambahkan")
        onSuccess()
        onOpenChange(false)
      } else {
        toast.error("Gagal menyimpan data")
      }
    } catch (error) {
      toast.error("Gagal menyimpan data")
    }
  }

  const total = kuantiti && harga ? kuantiti * harga : 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {suratPesanan ? "Edit Surat Pesanan" : "Tambah Surat Pesanan"}
          </DialogTitle>
          <DialogDescription>
            {suratPesanan ? "Perbarui data surat pesanan" : "Tambah data surat pesanan baru"}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="tanggal"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Tanggal</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      {...field}
                      className="col-span-3"
                    />
                  </FormControl>
                  <FormMessage className="col-span-4 col-start-2" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="noPesanan"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">No Pesanan</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Masukkan nomor pesanan"
                      {...field}
                      className="col-span-3"
                    />
                  </FormControl>
                  <FormMessage className="col-span-4 col-start-2" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="produk"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Produk</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Masukkan nama produk"
                      {...field}
                      className="col-span-3"
                    />
                  </FormControl>
                  <FormMessage className="col-span-4 col-start-2" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="kuantiti"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Kuantiti</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="1"
                      min="1"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      className="col-span-3"
                    />
                  </FormControl>
                  <FormMessage className="col-span-4 col-start-2" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="harga"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Harga</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="0"
                      step="0.01"
                      min="0"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                      className="col-span-3"
                    />
                  </FormControl>
                  <FormMessage className="col-span-4 col-start-2" />
                </FormItem>
              )}
            />
            
            {/* Total Display */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-medium">Total</Label>
              <div className="col-span-3 p-2 bg-muted rounded border">
                <span className="font-medium">Rp {total.toLocaleString('id-ID')}</span>
              </div>
            </div>
            
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Memproses..." : (suratPesanan ? "Perbarui" : "Simpan")}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}