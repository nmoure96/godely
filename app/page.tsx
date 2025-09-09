"use client"

import { useState } from "react"
import { LocationSelector } from "@/components/location-selector"
import { SearchBar } from "@/components/search-bar"
import { PromotionsCarousel } from "@/components/promotions-carousel"
import { CategoryGrid } from "@/components/category-grid"
import { RecommendedStores } from "@/components/recommended-stores"
import { Footer } from "@/components/footer"
import { AuthButton } from "@/components/auth/auth-button"
import { CartIcon } from "@/components/cart/cart-icon"
import { CartSidebar } from "@/components/cart/cart-sidebar"

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>()
  const [searchQuery, setSearchQuery] = useState("")
  const [isCartOpen, setIsCartOpen] = useState(false)

  const handleCategorySelect = (categoryId: number) => {
    setSelectedCategory(categoryId === selectedCategory ? undefined : categoryId)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl font-black font-montserrat text-primary">GooDely</h1>
              <LocationSelector />
            </div>
            <div className="flex items-center gap-4">
              <SearchBar onSearch={handleSearch} />
              <CartIcon onClick={() => setIsCartOpen(true)} />
              <AuthButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-12">
        {/* Promotions Carousel */}
        <section>
          <PromotionsCarousel />
        </section>

        {/* Categories */}
        <section>
          <h2 className="text-2xl font-bold font-montserrat mb-6">¿Qué estás buscando?</h2>
          <CategoryGrid onCategorySelect={handleCategorySelect} selectedCategory={selectedCategory} />
        </section>

        {/* Recommended Stores */}
        <section>
          <RecommendedStores selectedCategory={selectedCategory} searchQuery={searchQuery} />
        </section>
      </main>

      {/* Footer */}
      <Footer />

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  )
}
