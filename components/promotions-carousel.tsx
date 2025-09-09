"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const promotions = [
  {
    id: 1,
    title: "50% OFF en tu primer pedido",
    description: "Descuento especial para nuevos usuarios",
    image: "/pizza-promotion-banner.png",
  },
  {
    id: 2,
    title: "Envío gratis en pedidos +$2000",
    description: "Aprovechá esta oferta especial",
    image: "/delivery-truck-promotion-banner.png",
  },
  {
    id: 3,
    title: "Combo familiar 2x1",
    description: "Los mejores combos para compartir",
    image: "/family-meal-combo-promotion.png",
  },
]

export function PromotionsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % promotions.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + promotions.length) % promotions.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % promotions.length)
  }

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <Card className="overflow-hidden">
        <div className="relative h-48 md:h-64">
          <img
            src={promotions[currentIndex].image || "/placeholder.svg"}
            alt={promotions[currentIndex].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center text-white p-4">
              <h3 className="text-2xl md:text-3xl font-bold font-montserrat mb-2">{promotions[currentIndex].title}</h3>
              <p className="text-lg">{promotions[currentIndex].description}</p>
            </div>
          </div>
        </div>
      </Card>

      <Button
        variant="outline"
        size="icon"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
        onClick={goToPrevious}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        size="icon"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
        onClick={goToNext}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      <div className="flex justify-center mt-4 gap-2">
        {promotions.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex ? "bg-primary" : "bg-gray-300"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}
