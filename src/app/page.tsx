"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Package, ShoppingCart, Plus } from "lucide-react"

export default function Home() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
    }
  }, [session, status, router])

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

  const features = [
    {
      title: "Penawaran Harga",
      description: "Kelola dokumen penawaran harga untuk rumah sakit",
      icon: FileText,
      href: "/penawaran",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Surat Pesanan",
      description: "Kelola surat pesanan produk dengan perhitungan otomatis",
      icon: Package,
      href: "/surat-pesanan",
      color: "from-green-500 to-green-600"
    },
    {
      title: "Purchase Order",
      description: "Kelola purchase order untuk barang dan rumah sakit",
      icon: ShoppingCart,
      href: "/po",
      color: "from-purple-500 to-purple-600"
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 flex items-center justify-center">
                <img 
                  src="/logo.svg" 
                  alt="SIMPEN Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">SIMPEN</h1>
            <p className="text-lg text-muted-foreground">SIstem Manajemen PENjualan</p>
            <p className="text-sm text-muted-foreground mt-2">
              Platform manajemen dokumen penjualan yang modern dan efisien
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card 
                  key={feature.title} 
                  className="hover:shadow-lg transition-all duration-300 cursor-pointer border-0 shadow-sm hover:shadow-xl"
                  onClick={() => router.push(feature.href)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                    <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                      <span>Buka {feature.title}</span>
                      <Plus className="ml-1 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Quick Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Total Dokumen</p>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">14</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-500 dark:text-blue-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">Hari Ini</p>
                    <p className="text-2xl font-bold text-green-900 dark:text-green-100">0</p>
                  </div>
                  <Package className="h-8 w-8 text-green-500 dark:text-green-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-purple-50 border-purple-200 dark:bg-purple-950 dark:border-purple-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">Active Users</p>
                    <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">2</p>
                  </div>
                  <ShoppingCart className="h-8 w-8 text-purple-500 dark:text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}