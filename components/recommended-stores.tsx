"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Clock, Truck } from "lucide-react"
import { mockStores, categories } from "@/lib/mock-data"
import Link from "next/link"

interface RecommendedStoresProps {
  selectedCategory?: number
  searchQuery?: string
}

export function RecommendedStores({ selectedCategory, searchQuery }: RecommendedStoresProps) {
  const filteredStores = mockStores.filter((store) => {
    // Filter by category if selected
    const categoryMatch = selectedCategory ? store.categoryId === selectedCategory : true

    // Filter by search query if provided
    const searchMatch = searchQuery ? store.name.toLowerCase().includes(searchQuery.toLowerCase()) : true

    return categoryMatch && searchMatch
  })

  const getTitle = () => {
    if (selectedCategory && searchQuery) {
      const categoryName = categories.find((cat) => cat.id === selectedCategory)?.name
      return `Resultados para "${searchQuery}" en ${categoryName}`
    } else if (selectedCategory) {
      const categoryName = categories.find((cat) => cat.id === selectedCategory)?.name
      return `Comercios de ${categoryName}`
    } else if (searchQuery) {
      return `Resultados para "${searchQuery}"`
    }
    return "Comercios recomendados"
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-montserrat">{getTitle()}</h2>
        <span className="text-sm text-muted-foreground">
          {filteredStores.length} comercio{filteredStores.length !== 1 ? "s" : ""} encontrado
          {filteredStores.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filteredStores.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg mb-2">No se encontraron comercios</p>
          <p className="text-sm text-muted-foreground">
            Intenta con otros términos de búsqueda o selecciona una categoría diferente
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStores.map((store) => (
            <Link key={store.id} href={`/tienda/${store.id}`}>
              <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 h-full">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <img
                      src={store.logo || "/placeholder.svg"}
                      alt={store.name}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold font-montserrat text-lg mb-1 truncate">{store.name}</h3>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{store.rating}</span>
                        <span className="text-sm text-muted-foreground">• {store.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground line-clamp-2">{store.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{store.deliveryTime}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Truck className="h-3 w-3" />
                        <span>Envío: {store.deliveryFee}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
