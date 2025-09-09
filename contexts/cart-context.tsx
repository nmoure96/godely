"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { mockStores } from "@/lib/mock-data"

interface CartItem {
  id: number
  name: string
  price: number
  image: string
  storeId: number
  storeName: string
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addToCart: (productId: number, storeId: number) => Promise<boolean>
  removeFromCart: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  getSubtotal: () => number
  getDeliveryFee: () => number
  currentStoreId: number | null
  showStoreChangeModal: boolean
  setShowStoreChangeModal: (show: boolean) => void
  pendingProduct: { productId: number; storeId: number } | null
  confirmStoreChange: () => void
  cancelStoreChange: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [showStoreChangeModal, setShowStoreChangeModal] = useState(false)
  const [pendingProduct, setPendingProduct] = useState<{ productId: number; storeId: number } | null>(null)

  useEffect(() => {
    const savedCart = localStorage.getItem("goodely-cart")
    if (savedCart) {
      setItems(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("goodely-cart", JSON.stringify(items))
  }, [items])

  const addToCart = async (productId: number, storeId: number): Promise<boolean> => {
    const store = mockStores.find((s) => s.id === storeId)
    const product = store?.products.find((p) => p.id === productId)

    if (!store || !product) return false

    const currentStoreId = items.length > 0 ? items[0].storeId : null

    if (currentStoreId && currentStoreId !== storeId) {
      setPendingProduct({ productId, storeId })
      setShowStoreChangeModal(true)
      return false
    }

    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === productId)

      if (existingItem) {
        return prev.map((item) => (item.id === productId ? { ...item, quantity: item.quantity + 1 } : item))
      } else {
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image || "/placeholder.svg",
            storeId: store.id,
            storeName: store.name,
            quantity: 1,
          },
        ]
      }
    })

    return true
  }

  const removeFromCart = (productId: number) => {
    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === productId)

      if (!existingItem) return prev

      if (existingItem.quantity === 1) {
        return prev.filter((item) => item.id !== productId)
      } else {
        return prev.map((item) => (item.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
      }
    })
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== productId))
    } else {
      setItems((prev) => prev.map((item) => (item.id === productId ? { ...item, quantity } : item)))
    }
  }

  const clearCart = () => {
    setItems([])
  }

  const getTotalItems = () => {
    return items.reduce((sum, item) => sum + item.quantity, 0)
  }

  const getSubtotal = () => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  const getDeliveryFee = () => {
    return items.length > 0 ? 500 : 0
  }

  const getTotalPrice = () => {
    return getSubtotal() + getDeliveryFee()
  }

  const confirmStoreChange = () => {
    if (!pendingProduct) return

    const { productId, storeId } = pendingProduct
    const store = mockStores.find((s) => s.id === storeId)
    const product = store?.products.find((p) => p.id === productId)

    if (store && product) {
      setItems([
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image || "/placeholder.svg",
          storeId: store.id,
          storeName: store.name,
          quantity: 1,
        },
      ])
    }

    setShowStoreChangeModal(false)
    setPendingProduct(null)
  }

  const cancelStoreChange = () => {
    setShowStoreChangeModal(false)
    setPendingProduct(null)
  }

  const currentStoreId = items.length > 0 ? items[0].storeId : null

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
        getSubtotal,
        getDeliveryFee,
        currentStoreId,
        showStoreChangeModal,
        setShowStoreChangeModal,
        pendingProduct,
        confirmStoreChange,
        cancelStoreChange,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
