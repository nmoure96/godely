"use client"

import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { AlertTriangle } from "lucide-react"

export function StoreChangeModal() {
  const { showStoreChangeModal, setShowStoreChangeModal, confirmStoreChange, cancelStoreChange, items } = useCart()

  const currentStoreName = items.length > 0 ? items[0].storeName : ""

  return (
    <Dialog open={showStoreChangeModal} onOpenChange={setShowStoreChangeModal}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-amber-600">
            <AlertTriangle className="h-5 w-5" />
            Cambiar de comercio
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Tu carrito contiene productos de <strong>{currentStoreName}</strong>.
            <br />
            Al agregar productos de otro comercio, se vaciará tu carrito actual.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={cancelStoreChange} className="w-full sm:w-auto bg-transparent">
            Cancelar
          </Button>
          <Button onClick={confirmStoreChange} className="w-full sm:w-auto bg-green-600 hover:bg-green-700">
            Vaciar y agregar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
