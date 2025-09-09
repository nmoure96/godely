"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Mail, Lock, Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { GoogleButton } from "./google-button"

interface LoginFormProps {
  onSuccess: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { signIn, signInWithGoogle, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    emailOrPhone: "",
    password: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = "El correo electrónico o número de celular es requerido"
    }

    if (!formData.password) {
      newErrors.password = "La contraseña es requerida"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      await signIn(formData.emailOrPhone, formData.password)
      onSuccess()
    } catch (error) {
      setErrors({ submit: "Credenciales incorrectas. Verifica tu información y contraseña." })
    }
  }

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle()
      onSuccess()
    } catch (error) {
      setErrors({ submit: "Error al conectar con Google. Intenta nuevamente." })
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="emailOrPhone">Correo electrónico o número de celular</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="emailOrPhone"
              type="text"
              placeholder="Correo electrónico o número de celular"
              value={formData.emailOrPhone}
              onChange={(e) => handleInputChange("emailOrPhone", e.target.value)}
              className="pl-10"
              disabled={isLoading}
            />
          </div>
          {errors.emailOrPhone && <p className="text-sm text-red-600">{errors.emailOrPhone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Contraseña</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              placeholder="Tu contraseña"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className="pl-10"
              disabled={isLoading}
            />
          </div>
          {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-end">
          <Button variant="link" className="px-0 text-sm text-primary hover:underline">
            ¿Olvidaste tu contraseña?
          </Button>
        </div>

        {errors.submit && <p className="text-sm text-red-600 text-center">{errors.submit}</p>}

        <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Iniciando sesión...
            </>
          ) : (
            "Iniciar sesión"
          )}
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator className="w-full" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">O continúa con</span>
        </div>
      </div>

      <GoogleButton onClick={handleGoogleSignIn} disabled={isLoading} />
    </div>
  )
}
