"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, MapPin, Banknote, User } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import Link from "next/link"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, getDeliveryFee, getTotalPrice, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [payWithExactAmount, setPayWithExactAmount] = useState(false)
  const [cashAmount, setCashAmount] = useState("")

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Clear cart and redirect to success page
    clearCart()
    router.push("/order-success")
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Tu carrito está vacío</h1>
          <p className="text-muted-foreground mb-6">Agrega algunos productos antes de proceder al checkout</p>
          <Link href="/">
            <Button>Ir a comprar</Button>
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
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver
            </Button>
            <h1 className="text-2xl font-black font-montserrat text-primary">GooDely</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold font-montserrat mb-8">Finalizar Pedido</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Form */}
            <div className="space-y-6">
              {/* Delivery Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Dirección de Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address">Dirección</Label>
                    <Input id="address" placeholder="Ej: Av. Corrientes 1234" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">Ciudad</Label>
                      <Input id="city" placeholder="Buenos Aires" required />
                    </div>
                    <div>
                      <Label htmlFor="postal">Código Postal</Label>
                      <Input id="postal" placeholder="1043" required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="instructions">Instrucciones de entrega (opcional)</Label>
                    <Input id="instructions" placeholder="Ej: Timbre 4B, portero eléctrico" />
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Información de Contacto
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input id="name" placeholder="Juan Pérez" required />
                  </div>
                  <div>
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" placeholder="+54 9 11 1234-5678" required />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="juan@email.com" required />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Banknote className="h-5 w-5" />
                    Método de Pago
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2 p-4 border rounded-lg bg-green-50 border-green-200">
                    <Banknote className="h-5 w-5 text-green-600" />
                    <div className="flex-1">
                      <p className="font-medium text-green-800">Efectivo</p>
                      <p className="text-sm text-green-600">Pago contra entrega</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="exact-amount"
                        checked={payWithExactAmount}
                        onCheckedChange={(checked) => {
                          setPayWithExactAmount(checked as boolean)
                          if (checked) {
                            setCashAmount("")
                          }
                        }}
                      />
                      <Label htmlFor="exact-amount" className="text-sm font-medium">
                        Abono con monto exacto
                      </Label>
                    </div>

                    {!payWithExactAmount && (
                      <div>
                        <Label htmlFor="cash-amount">¿Con cuánto abonás?</Label>
                        <Input
                          id="cash-amount"
                          type="number"
                          placeholder={`Mínimo $${getTotalPrice()}`}
                          value={cashAmount}
                          onChange={(e) => setCashAmount(e.target.value)}
                          min={getTotalPrice()}
                          required={!payWithExactAmount}
                        />
                        {cashAmount && Number(cashAmount) > getTotalPrice() && (
                          <p className="text-sm text-muted-foreground mt-1">
                            Vuelto: ${Number(cashAmount) - getTotalPrice()}
                          </p>
                        )}
                      </div>
                    )}

                    {payWithExactAmount && (
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>Total a abonar:</strong> ${getTotalPrice()}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Resumen del Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.storeName}</p>
                          <p className="text-sm">Cantidad: {item.quantity}</p>
                        </div>
                        <span className="font-medium">${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Pricing */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${getSubtotal()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Costo de envío</span>
                      <span>${getDeliveryFee()}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">${getTotalPrice()}</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmitOrder}>
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90"
                      size="lg"
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Procesando..." : "Confirmar Pedido"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
