"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Truck, ArrowLeft, Plus, Minus } from "lucide-react"
import { mockStores } from "@/lib/mock-data"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { CartIcon } from "@/components/cart/cart-icon"
import { CartSidebar } from "@/components/cart/cart-sidebar"
import { StoreChangeModal } from "@/components/cart/store-change-modal"

export default function StorePage() {
  const params = useParams()
  const router = useRouter()
  const storeId = Number.parseInt(params.id as string)

  const store = mockStores.find((s) => s.id === storeId)
  const { items, addToCart, removeFromCart, getTotalItems } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)

  const getProductQuantity = (productId: number) => {
    const item = items.find((item) => item.id === productId)
    return item?.quantity || 0
  }

  const handleAddToCart = async (productId: number) => {
    await addToCart(productId, storeId)
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Comercio no encontrado</h1>
          <Link href="/">
            <Button>Volver al inicio</Button>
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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver
              </Button>
              <h1 className="text-2xl font-black font-montserrat text-primary">GooDely</h1>
            </div>
            <CartIcon onClick={() => setIsCartOpen(true)} />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Store Header */}
        <div className="bg-white rounded-lg shadow-sm border border-border p-6 mb-8">
          <div className="flex items-start gap-4">
            <img
              src={store.logo || "/placeholder.svg"}
              alt={store.name}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold font-montserrat mb-2">{store.name}</h1>
              <p className="text-sm text-muted-foreground mb-4">{store.description}</p>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{store.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{store.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Truck className="h-4 w-4" />
                  <span>Envío: {store.deliveryFee}</span>
                </div>
                <Badge variant="secondary">{store.category}</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold font-montserrat">Productos</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {store.products.map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <div className="aspect-video relative">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold font-montserrat text-lg">{product.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary">${product.price}</span>
                      <Badge variant="outline">{product.category}</Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      {getProductQuantity(product.id) > 0 ? (
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" onClick={() => removeFromCart(product.id)}>
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="font-medium min-w-[2rem] text-center">{getProductQuantity(product.id)}</span>
                          <Button size="sm" variant="outline" onClick={() => handleAddToCart(product.id)}>
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(product.id)}
                          className="bg-primary hover:bg-primary/90"
                        >
                          <Plus className="h-3 w-3 mr-1" />
                          Agregar al carrito
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Cart Summary */}
        {getTotalItems() > 0 && (
          <div className="fixed bottom-4 right-4 bg-primary text-primary-foreground rounded-lg p-4 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="font-medium">
                {getTotalItems()} producto{getTotalItems() !== 1 ? "s" : ""} en el carrito
              </span>
              <Button size="sm" variant="secondary" onClick={() => setIsCartOpen(true)}>
                Ver carrito
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* StoreChangeModal component */}
      <StoreChangeModal />
    </div>
  )
}
