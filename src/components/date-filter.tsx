"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Filter, X } from "lucide-react"
import { format } from "date-fns"
import { id } from "date-fns/locale"

interface DateFilterProps {
  onFilterChange: (filters: DateFilters) => void
  onClearFilters: () => void
  initialFilters?: DateFilters
}

export interface DateFilters {
  startDate: Date | undefined
  endDate: Date | undefined
  search: string
  sortBy: string
  sortOrder: "asc" | "desc"
}

export function DateFilter({ onFilterChange, onClearFilters, initialFilters }: DateFilterProps) {
  const [filters, setFilters] = useState<DateFilters>(initialFilters || {
    startDate: undefined,
    endDate: undefined,
    search: "",
    sortBy: "tanggal",
    sortOrder: "desc"
  })

  const [isStartDateOpen, setIsStartDateOpen] = useState(false)
  const [isEndDateOpen, setIsEndDateOpen] = useState(false)

  const handleFilterChange = (key: keyof DateFilters, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearAllFilters = () => {
    const clearedFilters = {
      startDate: undefined,
      endDate: undefined,
      search: "",
      sortBy: "tanggal",
      sortOrder: "desc"
    }
    setFilters(clearedFilters)
    onClearFilters()
  }

  const hasActiveFilters = filters.startDate || filters.endDate || filters.search

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Advanced Filter
        </CardTitle>
        <CardDescription>
          Filter data berdasarkan tanggal dan pencarian
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search">Pencarian</Label>
          <Input
            id="search"
            placeholder="Cari berdasarkan No. Surat, Nama RS, atau Tanggal..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
        </div>

        {/* Date Range */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Tanggal Mulai</Label>
            <Popover open={isStartDateOpen} onOpenChange={setIsStartDateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.startDate ? (
                    format(filters.startDate, "dd MMMM yyyy", { locale: id })
                  ) : (
                    <span>Pilih tanggal</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.startDate}
                  onSelect={(date) => {
                    handleFilterChange("startDate", date)
                    setIsStartDateOpen(false)
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label>Tanggal Selesai</Label>
            <Popover open={isEndDateOpen} onOpenChange={setIsEndDateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.endDate ? (
                    format(filters.endDate, "dd MMMM yyyy", { locale: id })
                  ) : (
                    <span>Pilih tanggal</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.endDate}
                  onSelect={(date) => {
                    handleFilterChange("endDate", date)
                    setIsEndDateOpen(false)
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Sort Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Urutkan Berdasarkan</Label>
            <Select 
              value={filters.sortBy} 
              onValueChange={(value) => handleFilterChange("sortBy", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih kolom" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tanggal">Tanggal</SelectItem>
                <SelectItem value="noSurat">No. Surat</SelectItem>
                <SelectItem value="namaRS">Nama RS</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Urutan</Label>
            <Select 
              value={filters.sortOrder} 
              onValueChange={(value: "asc" | "desc") => handleFilterChange("sortOrder", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih urutan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asc">Terlama → Terbaru</SelectItem>
                <SelectItem value="desc">Terbaru → Terlama</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <Button 
            variant="outline" 
            onClick={clearAllFilters}
            className="w-full"
          >
            <X className="mr-2 h-4 w-4" />
            Hapus Semua Filter
          </Button>
        )}
      </CardContent>
    </Card>
  )
}