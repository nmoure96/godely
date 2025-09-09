"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

interface SearchBarProps {
  onSearch?: (query: string) => void
  placeholder?: string
}

export function SearchBar({ onSearch, placeholder = "Buscar comercios o productos..." }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    onSearch?.(searchQuery)
  }, [searchQuery, onSearch])

  const handleSearch = () => {
    onSearch?.(searchQuery)
  }

  return (
    <div className="flex w-full max-w-md gap-2">
      <Input
        type="text"
        placeholder={placeholder}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="flex-1"
        onKeyPress={(e) => e.key === "Enter" && handleSearch()}
      />
      <Button onClick={handleSearch} className="bg-primary hover:bg-primary/90">
        <Search className="h-4 w-4" />
      </Button>
    </div>
  )
}
