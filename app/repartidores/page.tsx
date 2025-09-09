"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, DollarSign, MapPin, Smartphone } from "lucide-react"

export default function Repartidores() {
  const [deliveryForm, setDeliveryForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
  })

  const handleDeliverySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Delivery form submitted:", deliveryForm)
    // TODO: Implement backend integration
    alert("¡Gracias por tu interés! Te contactaremos pronto.")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="text-2xl font-bold font-montserrat text-primary">
              GooDely
            </a>
            <Button variant="outline" asChild>
              <a href="/">Volver al inicio</a>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-montserrat text-gray-900 mb-6">
              ¡Sé tu propio jefe y genera ingresos con GooDely!
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Únete a nuestro equipo de repartidores locales y trabaja a tu propio ritmo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">Horarios flexibles</h3>
                    <p className="text-gray-600">
                      Trabaja cuando quieras, cuantas horas quieras. Tú decides tu horario.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <DollarSign className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">Ganancias inmediatas</h3>
                    <p className="text-gray-600">Cobra al instante por cada entrega realizada, sin esperas.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">Zona de trabajo local</h3>
                    <p className="text-gray-600">
                      Conoce Puerto Iguazú como la palma de tu mano, entregas más eficientes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Smartphone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">App fácil de usar</h3>
                    <p className="text-gray-600">
                      Interfaz simple e intuitiva para gestionar tus entregas de manera eficiente.
                    </p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="w-full md:w-auto mb-8">
                Regístrate como repartidor
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat">Información de contacto</CardTitle>
                <CardDescription>Completa tus datos y nos pondremos en contacto contigo</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleDeliverySubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="delivery-name">Nombre completo</Label>
                    <Input
                      id="delivery-name"
                      value={deliveryForm.name}
                      onChange={(e) => setDeliveryForm({ ...deliveryForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="delivery-email">Email</Label>
                    <Input
                      id="delivery-email"
                      type="email"
                      value={deliveryForm.email}
                      onChange={(e) => setDeliveryForm({ ...deliveryForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="delivery-phone">Teléfono</Label>
                    <Input
                      id="delivery-phone"
                      value={deliveryForm.phone}
                      onChange={(e) => setDeliveryForm({ ...deliveryForm, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="vehicle">Vehículo disponible</Label>
                    <Select onValueChange={(value) => setDeliveryForm({ ...deliveryForm, vehicle: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona tu vehículo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bicycle">Bicicleta</SelectItem>
                        <SelectItem value="motorcycle">Motocicleta</SelectItem>
                        <SelectItem value="car">Auto</SelectItem>
                        <SelectItem value="walking">A pie</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full">
                    Enviar información
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
