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
import { penawaranHargaSchema, type PenawaranHargaInput } from "@/lib/validations"

interface PenawaranHarga {
  id: string
  tanggal: string
  noSurat: string
  namaRS: string
}

interface PenawaranHargaDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  penawaran?: PenawaranHarga | null
  onSuccess: () => void
}

export function PenawaranHargaDialog({ open, onOpenChange, penawaran, onSuccess }: PenawaranHargaDialogProps) {
  const form = useForm<PenawaranHargaInput>({
    resolver: zodResolver(penawaranHargaSchema),
    defaultValues: {
      tanggal: "",
      noSurat: "",
      namaRS: "",
    },
  })

  const { handleSubmit, reset, formState: { isSubmitting } } = form

  useEffect(() => {
    if (penawaran) {
      reset({
        tanggal: new Date(penawaran.tanggal).toISOString().split('T')[0],
        noSurat: penawaran.noSurat,
        namaRS: penawaran.namaRS,
      })
    } else {
      reset({
        tanggal: "",
        noSurat: "",
        namaRS: "",
      })
    }
  }, [penawaran, reset])

  const onSubmit = async (data: PenawaranHargaInput) => {
    try {
      const url = penawaran ? `/api/penawaran/${penawaran.id}` : "/api/penawaran"
      const method = penawaran ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        toast.success(penawaran ? "Data berhasil diperbarui" : "Data berhasil ditambahkan")
        onSuccess()
        onOpenChange(false)
      } else {
        toast.error("Gagal menyimpan data")
      }
    } catch (error) {
      toast.error("Gagal menyimpan data")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {penawaran ? "Edit Penawaran Harga" : "Tambah Penawaran Harga"}
          </DialogTitle>
          <DialogDescription>
            {penawaran ? "Perbarui data penawaran harga" : "Tambah data penawaran harga baru"}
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
              name="noSurat"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">No. Surat</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Masukkan nomor surat"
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
              name="namaRS"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Nama RS</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Masukkan nama rumah sakit"
                      {...field}
                      className="col-span-3"
                    />
                  </FormControl>
                  <FormMessage className="col-span-4 col-start-2" />
                </FormItem>
              )}
            />
            
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Memproses..." : (penawaran ? "Perbarui" : "Simpan")}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}