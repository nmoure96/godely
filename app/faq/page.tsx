"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/footer"
import { AuthButton } from "@/components/auth/auth-button"
import { ArrowLeft, Users, Store, Truck } from "lucide-react"
import Link from "next/link"

const clientFAQs = [
  {
    question: "¿Cómo hago un pedido en GooDely?",
    answer:
      "Es muy fácil. Simplemente ingresa tu dirección, elige tu restaurante o tienda favorita, selecciona los productos que desees y paga en línea o en efectivo. ¡Elige tu ciudad y comienza a ordenar!",
  },
  {
    question: "¿Qué métodos de pago puedo usar?",
    answer:
      "Aceptamos pagos en línea con tarjeta de crédito/débito y también puedes pagar en efectivo al momento de la entrega.",
  },
  {
    question: "¿Cuánto tiempo tarda en llegar mi pedido?",
    answer:
      "El tiempo de entrega estimado se muestra en la pantalla de seguimiento del pedido. Generalmente, los pedidos llegan en un tiempo promedio de 30 a 60 minutos, dependiendo de la distancia y la demanda.",
  },
  {
    question: "¿Puedo seguir mi pedido en tiempo real?",
    answer:
      "Sí. Una vez que el comercio acepta tu pedido, puedes seguir el estado en tiempo real, desde la preparación en el local hasta el momento en que nuestro repartidor está en camino a tu ubicación.",
  },
  {
    question: "¿Qué hago si hay un problema con mi pedido?",
    answer:
      "Puedes contactar a nuestro equipo de soporte directamente a través de la aplicación o la web. Estamos aquí para ayudarte a resolver cualquier inconveniente.",
  },
]

const businessFAQs = [
  {
    question: "¿Qué necesito para registrar mi comercio en GooDely?",
    answer:
      "Solo necesitas tener los permisos comerciales necesarios y contar con una cuenta bancaria. Llena nuestro formulario de registro y nuestro equipo te contactará para guiarte en el proceso.",
  },
  {
    question: "¿Cuáles son los costos por usar GooDely?",
    answer:
      "No hay costos fijos ni cuotas mensuales. Solo pagas una comisión por cada venta que realices a través de la plataforma, ¡así de simple!",
  },
  {
    question: "¿Tengo que encargarme de la entrega de mis pedidos?",
    answer:
      "No es necesario. Nuestro equipo de repartidores locales se encarga de la logística de la entrega para que tú solo te concentres en preparar tus productos.",
  },
  {
    question: "¿Cómo gestiono mi menú y mis precios?",
    answer:
      "Tendrás acceso a un panel de administración web, donde podrás subir, editar y eliminar productos, actualizar precios y horarios de atención de forma 100% autogestionable.",
  },
  {
    question: "¿Cuándo recibo los pagos de mis ventas?",
    answer: "Las liquidaciones se realizan de forma semanal/quincenal directamente a tu cuenta bancaria.",
  },
]

const deliveryFAQs = [
  {
    question: "¿Cuáles son los requisitos para ser repartidor de GooDely?",
    answer:
      "Debes ser mayor de edad, contar con tu DNI, tener un vehículo (moto o bicicleta) y un teléfono con acceso a internet. El registro es rápido y sencillo.",
  },
  {
    question: "¿Puedo elegir mis propios horarios?",
    answer:
      "Sí. Tienes total flexibilidad. Te conectas cuando quieres trabajar y te desconectas cuando lo necesites. Tú eres tu propio jefe.",
  },
  {
    question: "¿Cómo se me paga y cuánto puedo ganar?",
    answer:
      "Las ganancias se calculan por cada entrega que realizas. Recibirás tu pago de forma regular, directamente en tu cuenta bancaria. Las ganancias dependen de la cantidad de pedidos que aceptes.",
  },
  {
    question: "¿Es necesario tener una moto o puedo usar una bicicleta?",
    answer: "Puedes usar la moto que prefieras. En algunas zonas, también es posible realizar entregas en bicicleta.",
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              <Link href="/">
                <h1 className="text-2xl font-black font-montserrat text-primary cursor-pointer hover:opacity-80">
                  GooDely
                </h1>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Volver al inicio
                </Button>
              </Link>
              <AuthButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-montserrat text-primary mb-4">Preguntas Frecuentes</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Encuentra respuestas a las preguntas más comunes sobre GooDely
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          {/* Clientes FAQ */}
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold font-montserrat text-primary">
                <Users className="h-6 w-6" />
                Preguntas para Clientes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {clientFAQs.map((faq, index) => (
                  <AccordionItem key={index} value={`client-${index}`}>
                    <AccordionTrigger className="text-left font-semibold font-montserrat">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Comercios FAQ */}
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold font-montserrat text-primary">
                <Store className="h-6 w-6" />
                Preguntas para Comercios
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {businessFAQs.map((faq, index) => (
                  <AccordionItem key={index} value={`business-${index}`}>
                    <AccordionTrigger className="text-left font-semibold font-montserrat">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Repartidores FAQ */}
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold font-montserrat text-primary">
                <Truck className="h-6 w-6" />
                Preguntas para Repartidores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {deliveryFAQs.map((faq, index) => (
                  <AccordionItem key={index} value={`delivery-${index}`}>
                    <AccordionTrigger className="text-left font-semibold font-montserrat">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-muted rounded-xl p-8">
          <h2 className="text-2xl font-bold font-montserrat text-primary mb-4">¿No encontraste lo que buscabas?</h2>
          <p className="text-muted-foreground mb-6">Nuestro equipo de soporte está aquí para ayudarte</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/comercios">
              <Button size="lg" className="w-full sm:w-auto">
                Únete como Comercio
              </Button>
            </Link>
            <Link href="/repartidores">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                Únete como Repartidor
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
