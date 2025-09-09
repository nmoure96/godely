"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LogIn } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { AuthModal } from "./auth-modal"
import { UserMenu } from "./user-menu"

export function AuthButton() {
  const { user, isAuthenticated } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)

  if (isAuthenticated && user) {
    return <UserMenu user={user} />
  }

  return (
    <>
      <Button
        onClick={() => setShowAuthModal(true)}
        variant="outline"
        className="flex items-center gap-2 bg-white border-border hover:bg-muted"
      >
        <LogIn className="h-4 w-4" />
        <span className="hidden md:inline">Iniciar Sesión</span>
      </Button>

      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </>
  )
}
