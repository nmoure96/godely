"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { categories } from "@/lib/mock-data"

interface CategoryGridProps {
  onCategorySelect?: (categoryId: number) => void
  selectedCategory?: number
}

export function CategoryGrid({ onCategorySelect, selectedCategory }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((category) => (
        <Link key={category.id} href={`/categoria/${encodeURIComponent(category.name.toLowerCase())}`}>
          <Card
            className={`cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 bg-card ${
              selectedCategory === category.id ? "ring-2 ring-primary bg-primary/5" : ""
            }`}
            onClick={() => onCategorySelect?.(category.id)}
          >
            <CardContent className="p-4 text-center">
              <div className="mb-3">
                <img src={category.icon || "/placeholder.svg"} alt={category.name} className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="font-semibold font-montserrat text-sm mb-1">{category.name}</h3>
              <p className="text-xs text-muted-foreground">{category.count}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
