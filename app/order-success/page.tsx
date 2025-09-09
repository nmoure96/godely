"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Clock, MapPin } from "lucide-react"
import Link from "next/link"

export default function OrderSuccessPage() {
  const orderNumber = Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(6, "0")
  const estimatedTime = "25-35 minutos"

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-black font-montserrat text-primary">GooDely</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold font-montserrat mb-2">¡Pedido Confirmado!</h1>
            <p className="text-muted-foreground">Tu pedido ha sido recibido y está siendo preparado</p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Número de pedido:</span>
                  <span className="font-bold text-primary">#{orderNumber}</span>
                </div>

                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Tiempo estimado de entrega: {estimatedTime}</span>
                </div>

                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Seguí tu pedido en tiempo real</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <p className="text-muted-foreground">Te enviaremos notificaciones sobre el estado de tu pedido</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <Button variant="outline">Ver mis pedidos</Button>
              </Link>
              <Link href="/">
                <Button className="bg-primary hover:bg-primary/90">Seguir comprando</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
