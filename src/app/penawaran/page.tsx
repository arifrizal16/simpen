"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/navbar"
import { PenawaranHargaDialog } from "@/components/penawaran-harga-dialog"
import { SearchBar } from "@/components/search-bar"
import { DateFilter, DateFilters } from "@/components/date-filter"
import { toast } from "sonner"
import { Download, FileText, Package, ShoppingCart, LogOut, Menu, FileSpreadsheet, File, Filter, Edit, Trash2 } from "lucide-react"

interface PenawaranHarga {
  id: string
  tanggal: string
  noSurat: string
  namaRS: string
}

export default function PenawaranHargaPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [penawaran, setPenawaran] = useState<PenawaranHarga[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingPenawaran, setEditingPenawaran] = useState<PenawaranHarga | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredPenawaran, setFilteredPenawaran] = useState<PenawaranHarga[]>([])
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false)
  const [dateFilters, setDateFilters] = useState<DateFilters>({
    startDate: undefined,
    endDate: undefined,
    search: "",
    sortBy: "tanggal",
    sortOrder: "desc"
  })

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    fetchPenawaran()
  }, [session, status, router])

  useEffect(() => {
    applyFilters()
  }, [penawaran, dateFilters])

  const applyFilters = () => {
    let filtered = [...penawaran]

    // Apply search filter
    if (dateFilters.search) {
      const searchLower = dateFilters.search.toLowerCase()
      filtered = filtered.filter(item =>
        item.noSurat.toLowerCase().includes(searchLower) ||
        item.namaRS.toLowerCase().includes(searchLower) ||
        new Date(item.tanggal).toLocaleDateString('id-ID').includes(searchLower)
      )
    }

    // Apply date range filter
    if (dateFilters.startDate) {
      filtered = filtered.filter(item => new Date(item.tanggal) >= dateFilters.startDate!)
    }

    if (dateFilters.endDate) {
      // Set end date to end of day
      const endDate = new Date(dateFilters.endDate)
      endDate.setHours(23, 59, 59, 999)
      filtered = filtered.filter(item => new Date(item.tanggal) <= endDate)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: any, bValue: any

      switch (dateFilters.sortBy) {
        case "tanggal":
          aValue = new Date(a.tanggal)
          bValue = new Date(b.tanggal)
          break
        case "noSurat":
          aValue = a.noSurat
          bValue = b.noSurat
          break
        case "namaRS":
          aValue = a.namaRS
          bValue = b.namaRS
          break
        default:
          aValue = new Date(a.tanggal)
          bValue = new Date(b.tanggal)
      }

      if (aValue < bValue) return dateFilters.sortOrder === "asc" ? -1 : 1
      if (aValue > bValue) return dateFilters.sortOrder === "asc" ? 1 : -1
      return 0
    })

    setFilteredPenawaran(filtered)
  }

  const handleFilterChange = (filters: DateFilters) => {
    setDateFilters(filters)
  }

  const handleClearFilters = () => {
    setDateFilters({
      startDate: undefined,
      endDate: undefined,
      search: "",
      sortBy: "tanggal",
      sortOrder: "desc"
    })
  }

  const fetchPenawaran = async () => {
    try {
      const response = await fetch("/api/penawaran")
      if (response.ok) {
        const data = await response.json()
        setPenawaran(data)
        setFilteredPenawaran(data)
      }
    } catch (error) {
      toast.error("Gagal memuat data penawaran")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus data ini?")) return

    try {
      const response = await fetch(`/api/penawaran/${id}`, {
        method: "DELETE",
      })
      if (response.ok) {
        toast.success("Data berhasil dihapus")
        fetchPenawaran()
      } else {
        toast.error("Gagal menghapus data")
      }
    } catch (error) {
      toast.error("Gagal menghapus data")
    }
  }

  const handleEdit = (penawaran: PenawaranHarga) => {
    setEditingPenawaran(penawaran)
    setDialogOpen(true)
  }

  const handleExportCSV = () => {
    if (filteredPenawaran.length === 0) {
      toast.error("Tidak ada data yang bisa diexport")
      return
    }

    // Create CSV content
    const headers = ["No", "Tanggal", "No. Surat", "Nama RS"]
    const csvContent = [
      headers.join(","),
      ...filteredPenawaran.map((item, index) => [
        index + 1,
        new Date(item.tanggal).toLocaleDateString('id-ID'),
        `"${item.noSurat}"`,
        `"${item.namaRS}"`
      ].join(","))
    ].join("\n")

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `penawaran-harga-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success("Data berhasil diexport ke CSV")
  }

  const handleExportPDF = () => {
    if (filteredPenawaran.length === 0) {
      toast.error("Tidak ada data yang bisa diexport")
      return
    }

    try {
      // Create a new window for PDF
      const printWindow = window.open('', '_blank')
      
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <title></title>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { 
              font-family: Arial, sans-serif; 
              margin: 20px; 
              background: white;
              color: black;
            }
            h1 { 
              color: #3B82F6; 
              text-align: center;
              margin-bottom: 30px;
            }
            .info { 
              margin-bottom: 20px; 
              color: #666;
              display: flex;
              justify-content: space-between;
              max-width: 600px;
            }
            table { 
              width: 100%; 
              border-collapse: collapse; 
              margin-top: 20px; 
              max-width: 800px;
              margin: 20px auto;
            }
            th, td { 
              border: 1px solid #ddd; 
              padding: 12px 8px; 
              text-align: left; 
            }
            th { 
              background-color: #3B82F6; 
              color: white; 
              font-weight: bold;
            }
            tr:nth-child(even) { 
              background-color: #f2f2f2; 
            }
            @media print {
              @page {
                margin: 0.3cm;
                size: auto;
              }
              body {
                margin: 0;
                padding: 0;
              }
              * {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
            }
          </style>
        </head>
        <body>
          <h1>LAPORAN PENAWARAN HARGA</h1>
          <div class="info">
            <span>Tanggal: ${new Date().toLocaleDateString('id-ID')}</span>
            <span>Total Data: ${filteredPenawaran.length}</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>No. Surat</th>
                <th>Nama RS</th>
              </tr>
            </thead>
            <tbody>
              ${filteredPenawaran.map((item, index) => `
                <tr>
                  <td>${index + 1}</td>
                  <td>${new Date(item.tanggal).toLocaleDateString('id-ID')}</td>
                  <td>${item.noSurat}</td>
                  <td>${item.namaRS}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
        </html>
      `
      
      printWindow.document.write(htmlContent)
      printWindow.document.close()
      
      // Focus on print window and show print dialog
      printWindow.onload = function() {
        printWindow.focus()
        setTimeout(() => {
          printWindow.print()
        }, 1000)
      }
      
      toast.success("PDF dibuka di tab baru. Print dialog akan muncul otomatis.")
    } catch (error) {
      console.error('PDF export error:', error)
      toast.error("Gagal membuka PDF. Silakan coba lagi.")
    }
  }

  const handleExportExcel = () => {
    if (filteredPenawaran.length === 0) {
      toast.error("Tidak ada data yang bisa diexport")
      return
    }

    try {
      // Prepare data for Excel
      const excelData = filteredPenawaran.map((item, index) => [
        index + 1,
        new Date(item.tanggal).toLocaleDateString('id-ID'),
        item.noSurat,
        item.namaRS
      ])

      // Create CSV content with tab separator (Excel friendly)
      const headers = ["No", "Tanggal", "No. Surat", "Nama RS"]
      const csvContent = [
        headers.join("\t"),
        ...excelData.map(row => row.map(cell => `"${cell}"`).join("\t"))
      ].join("\n")

      // Create blob with Excel MIME type
      const blob = new Blob([csvContent], { 
        type: "application/vnd.ms-excel;charset=utf-8" 
      })
      
      const link = document.createElement("a")
      const url = URL.createObjectURL(blob)
      link.setAttribute("href", url)
      link.setAttribute("download", `penawaran-harga-${new Date().toISOString().split('T')[0]}.xls`)
      link.style.visibility = "hidden"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      toast.success("Data berhasil diexport ke Excel")
    } catch (error) {
      console.error('Excel export error:', error)
      toast.error("Gagal mengexport ke Excel. Silakan coba lagi.")
    }
  }

  const isAdmin = session?.user?.role === "ADMIN"

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Penawaran Harga</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Total {filteredPenawaran.length} data penawaran harga
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={handleExportCSV}
                  className="flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>CSV</span>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleExportExcel}
                  className="flex items-center space-x-2"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Excel</span>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleExportPDF}
                  className="flex items-center space-x-2"
                >
                  <File className="h-4 w-4" />
                  <span>PDF</span>
                </Button>
              </div>
              {isAdmin && (
                <Button onClick={() => setDialogOpen(true)}>
                  Tambah Data
                </Button>
              )}
            </div>
          </div>

          <div className="mb-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <SearchBar
                  value={dateFilters.search}
                  onChange={(value) => handleFilterChange({ ...dateFilters, search: value })}
                  placeholder="Cari berdasarkan No. Surat, Nama RS, atau Tanggal..."
                />
                <Button 
                  variant="outline" 
                  onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
                  className="ml-2"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  {showAdvancedFilter ? "Sembunyikan" : "Tampilkan"} Filter
                </Button>
              </div>
              
              {showAdvancedFilter && (
                <DateFilter 
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  initialFilters={dateFilters}
                />
              )}
            </div>
          </div>

          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-semibold text-foreground">Daftar Penawaran Harga</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground"></div>
                </div>
              ) : filteredPenawaran.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    {searchTerm ? "Tidak ada data yang cocok dengan pencarian Anda" : "Belum ada data penawaran harga"}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table className="min-w-full">
                    <TableHeader className="bg-muted">
                      <TableRow>
                        <TableHead className="w-12 py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">No</TableHead>
                        <TableHead className="py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Tanggal</TableHead>
                        <TableHead className="py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">No. Surat</TableHead>
                        <TableHead className="py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Nama RS</TableHead>
                        {isAdmin && <TableHead className="py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider w-32">Aksi</TableHead>}
                      </TableRow>
                    </TableHeader>
                    <TableBody className="bg-background divide-y divide-border">
                      {filteredPenawaran.map((item, index) => (
                        <TableRow 
                          key={item.id} 
                          className="hover:bg-muted/50 transition-colors duration-200"
                        >
                          <TableCell className="py-4 px-4 text-sm text-foreground font-medium">{index + 1}</TableCell>
                          <TableCell className="py-4 px-4 text-sm text-foreground">{new Date(item.tanggal).toLocaleDateString('id-ID')}</TableCell>
                          <TableCell className="py-4 px-4 text-sm font-medium text-foreground">{item.noSurat}</TableCell>
                          <TableCell className="py-4 px-4 text-sm text-foreground">{item.namaRS}</TableCell>
                          {isAdmin && (
                            <TableCell className="py-4 px-4 text-sm">
                              <div className="flex space-x-2">
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  onClick={() => handleEdit(item)}
                                  className="h-8 px-2 text-xs"
                                >
                                  <Edit className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => handleDelete(item.id)}
                                  className="h-8 px-2 text-xs"
                                >
                                  <Trash2 className="h-3 w-3 mr-1" />
                                  Hapus
                                </Button>
                              </div>
                            </TableCell>
                          )}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {isAdmin && (
        <PenawaranHargaDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          penawaran={editingPenawaran}
          onSuccess={fetchPenawaran}
        />
      )}
    </div>
  )
}