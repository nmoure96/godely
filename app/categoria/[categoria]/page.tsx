"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Clock, Truck } from "lucide-react"
import { SearchBar } from "@/components/search-bar"
import { AuthButton } from "@/components/auth/auth-button"
import { CartIcon } from "@/components/cart/cart-icon"
import { CartSidebar } from "@/components/cart/cart-sidebar"
import { Footer } from "@/components/footer"
import { mockStores, categories, type Store } from "@/lib/mock-data"

export default function CategoryPage() {
  const params = useParams()
  const categoryName = params.categoria as string
  const [searchQuery, setSearchQuery] = useState("")
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [filteredStores, setFilteredStores] = useState<Store[]>([])

  // Decode URL parameter and find category
  const decodedCategoryName = decodeURIComponent(categoryName).toLowerCase()
  const category = categories.find((cat) => cat.name.toLowerCase() === decodedCategoryName)

  useEffect(() => {
    if (category) {
      let stores = mockStores.filter((store) => store.category.toLowerCase() === category.name.toLowerCase())

      // Apply search filter
      if (searchQuery.trim()) {
        stores = stores.filter(
          (store) =>
            store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            store.description.toLowerCase().includes(searchQuery.toLowerCase()),
        )
      }

      setFilteredStores(stores)
    }
  }, [category, searchQuery])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold font-montserrat mb-4">Categoría no encontrada</h1>
          <Link href="/" className="text-primary hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-2xl font-black font-montserrat text-primary hover:opacity-80">
                GooDely
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <SearchBar onSearch={handleSearch} placeholder={`Buscar en ${category.name}...`} />
              <CartIcon onClick={() => setIsCartOpen(true)} />
              <AuthButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Category Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <img src={category.icon || "/placeholder.svg"} alt={category.name} className="w-12 h-12" />
            <div>
              <h1 className="text-3xl font-bold font-montserrat text-foreground">{category.name}</h1>
              <p className="text-muted-foreground">{filteredStores.length} comercios disponibles</p>
            </div>
          </div>

          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span>{category.name}</span>
          </nav>
        </div>

        {/* Stores Grid */}
        {filteredStores.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStores.map((store) => (
              <Link key={store.id} href={`/tienda/${store.id}`}>
                <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 bg-card h-full">
                  <CardContent className="p-0">
                    {/* Store Image */}
                    <div className="relative h-48 bg-gray-100 rounded-t-lg overflow-hidden">
                      <img
                        src={store.logo || "/placeholder.svg"}
                        alt={store.name}
                        className="w-full h-full object-cover"
                      />
                      {store.deliveryFee === "Gratis" && (
                        <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                          Envío Gratis
                        </div>
                      )}
                    </div>

                    {/* Store Info */}
                    <div className="p-4">
                      <h3 className="font-bold font-montserrat text-lg mb-2 line-clamp-1">{store.name}</h3>

                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{store.description}</p>

                      {/* Rating and Delivery Info */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold text-sm">{store.rating}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">(100+ reseñas)</span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{store.deliveryTime}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Truck className="w-4 h-4" />
                            <span>{store.deliveryFee}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="mb-4">
              <img src="/empty-search-results.png" alt="No results" className="w-24 h-24 mx-auto opacity-50" />
            </div>
            <h3 className="text-xl font-semibold font-montserrat mb-2">No encontramos comercios</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery
                ? `No hay resultados para "${searchQuery}" en ${category.name}`
                : `No hay comercios disponibles en ${category.name} en este momento`}
            </p>
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-primary hover:underline">
                Limpiar búsqueda
              </button>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  )
}
