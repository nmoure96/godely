"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, Store, Truck, Clock, TrendingUp, DollarSign, MapPin, Smartphone } from "lucide-react"

export default function UniteANosotros() {
  const [commerceForm, setCommerceForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    businessType: "",
  })

  const [deliveryForm, setDeliveryForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
  })

  const handleCommerceSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Commerce form submitted:", commerceForm)
    // TODO: Implement backend integration
    alert("¡Gracias por tu interés! Te contactaremos pronto.")
  }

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
        {/* Commerce Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-montserrat text-gray-900 mb-6">
              ¡GooDely es el canal que necesitas para hacer crecer tu negocio en Puerto Iguazú!
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conectamos tu sabor con miles de clientes en la ciudad. Sin costos fijos, sin complicaciones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">Aumenta tus ventas hasta un 40%</h3>
                    <p className="text-gray-600">
                      Llega a más clientes y genera ingresos adicionales sin inversión inicial.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Store className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">Gestión simple y eficiente</h3>
                    <p className="text-gray-600">
                      Panel de control intuitivo para manejar pedidos, menú y estadísticas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Truck className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">Delivery incluido</h3>
                    <p className="text-gray-600">Nosotros nos encargamos de la logística de entrega, tú solo cocina.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <TrendingUp className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">Marketing digital gratuito</h3>
                    <p className="text-gray-600">Promociona tu negocio en nuestra plataforma sin costo adicional.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <DollarSign className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-montserrat text-lg mb-2">Comisiones competitivas</h3>
                    <p className="text-gray-600">Las tarifas más bajas del mercado para maximizar tus ganancias.</p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="w-full md:w-auto mb-8">
                Registra tu comercio
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat">Información de contacto</CardTitle>
                <CardDescription>Completa tus datos y nos pondremos en contacto contigo</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCommerceSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="commerce-name">Nombre completo</Label>
                    <Input
                      id="commerce-name"
                      value={commerceForm.name}
                      onChange={(e) => setCommerceForm({ ...commerceForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="commerce-email">Email</Label>
                    <Input
                      id="commerce-email"
                      type="email"
                      value={commerceForm.email}
                      onChange={(e) => setCommerceForm({ ...commerceForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="commerce-phone">Teléfono</Label>
                    <Input
                      id="commerce-phone"
                      value={commerceForm.phone}
                      onChange={(e) => setCommerceForm({ ...commerceForm, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="business-name">Nombre del negocio</Label>
                    <Input
                      id="business-name"
                      value={commerceForm.businessName}
                      onChange={(e) => setCommerceForm({ ...commerceForm, businessName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="business-type">Tipo de negocio</Label>
                    <Select onValueChange={(value) => setCommerceForm({ ...commerceForm, businessType: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona el tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurant">Restaurante</SelectItem>
                        <SelectItem value="fast-food">Comida rápida</SelectItem>
                        <SelectItem value="bakery">Panadería</SelectItem>
                        <SelectItem value="cafe">Cafetería</SelectItem>
                        <SelectItem value="grocery">Almacén</SelectItem>
                        <SelectItem value="pharmacy">Farmacia</SelectItem>
                        <SelectItem value="other">Otro</SelectItem>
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

        {/* Delivery Section */}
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
