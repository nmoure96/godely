"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MapPin, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const cities = ["Buenos Aires", "Córdoba", "Rosario", "Mendoza", "La Plata", "Mar del Plata"]

export function LocationSelector() {
  const [selectedCity, setSelectedCity] = useState("Seleccionar ciudad")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2 bg-white border-border hover:bg-muted">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="font-medium">{selectedCity}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        {cities.map((city) => (
          <DropdownMenuItem key={city} onClick={() => setSelectedCity(city)} className="cursor-pointer">
            {city}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
