"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Search, Eye, EyeOff, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function RegistroPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    tipoDocumento: "",
    numeroDocumento: "",
    email: "",
    fechaNacimiento: "",
    direccion: "",
    piso: "",
    departamento: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
    receivePromotions: true,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const documentTypes = [
    { value: "dni", label: "DNI" },
    { value: "cuil", label: "CUIL" },
    { value: "cuit", label: "CUIT" },
    { value: "pasaporte", label: "PASAPORTE" },
    { value: "libreta_civica", label: "LIBRETA CÍVICA" },
    { value: "libreta_enrolamiento", label: "LIBRETA DE ENROLAMIENTO" },
  ]

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Required fields validation
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es obligatorio"
    if (!formData.apellido.trim()) newErrors.apellido = "El apellido es obligatorio"
    if (!formData.telefono.trim()) newErrors.telefono = "El teléfono es obligatorio"
    if (!formData.tipoDocumento) newErrors.tipoDocumento = "Selecciona un tipo de documento"
    if (!formData.numeroDocumento.trim()) newErrors.numeroDocumento = "El número de documento es obligatorio"
    if (!formData.email.trim()) newErrors.email = "El email es obligatorio"
    if (!formData.fechaNacimiento) newErrors.fechaNacimiento = "La fecha de nacimiento es obligatoria"
    if (!formData.direccion.trim()) newErrors.direccion = "La dirección es obligatoria"
    if (!formData.password) newErrors.password = "La contraseña es obligatoria"
    if (!formData.confirmPassword) newErrors.confirmPassword = "Confirma tu contraseña"

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Ingresa un email válido"
    }

    // Document number validation (basic numeric check)
    if (formData.numeroDocumento && !/^\d+$/.test(formData.numeroDocumento)) {
      newErrors.numeroDocumento = "El número de documento debe contener solo números"
    }

    // Password match validation
    if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden"
    }

    // Terms acceptance validation
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = "Debes aceptar los términos y condiciones"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // Simulate account creation
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setShowSuccess(true)

    // Redirect after success message
    setTimeout(() => {
      router.push("/")
    }, 2000)
  }

  const isFormValid = () => {
    return (
      formData.nombre.trim() &&
      formData.apellido.trim() &&
      formData.telefono.trim() &&
      formData.tipoDocumento &&
      formData.numeroDocumento.trim() &&
      formData.email.trim() &&
      formData.fechaNacimiento &&
      formData.direccion.trim() &&
      formData.password &&
      formData.confirmPassword &&
      formData.acceptTerms &&
      formData.password === formData.confirmPassword &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    )
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold font-montserrat text-green-600 mb-2">
              ¡Tu cuenta ha sido creada con éxito!
            </h2>
            <p className="text-muted-foreground mb-4">Bienvenido a GooDely. Serás redirigido en unos segundos...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver
            </Button>
            <Link href="/">
              <h1 className="text-2xl font-black font-montserrat text-primary">GooDely</h1>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold font-montserrat text-primary">
                Crea tu cuenta en GooDely
              </CardTitle>
              <p className="text-muted-foreground">
                Completa tus datos para comenzar a disfrutar de nuestros servicios
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nombre">Nombre *</Label>
                    <Input
                      id="nombre"
                      value={formData.nombre}
                      onChange={(e) => handleInputChange("nombre", e.target.value)}
                      placeholder="Juan"
                      className={errors.nombre ? "border-red-500" : ""}
                    />
                    {errors.nombre && <p className="text-sm text-red-500 mt-1">{errors.nombre}</p>}
                  </div>
                  <div>
                    <Label htmlFor="apellido">Apellido *</Label>
                    <Input
                      id="apellido"
                      value={formData.apellido}
                      onChange={(e) => handleInputChange("apellido", e.target.value)}
                      placeholder="Pérez"
                      className={errors.apellido ? "border-red-500" : ""}
                    />
                    {errors.apellido && <p className="text-sm text-red-500 mt-1">{errors.apellido}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="telefono">Teléfono *</Label>
                    <Input
                      id="telefono"
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) => handleInputChange("telefono", e.target.value)}
                      placeholder="+54 9 11 1234-5678"
                      className={errors.telefono ? "border-red-500" : ""}
                    />
                    {errors.telefono && <p className="text-sm text-red-500 mt-1">{errors.telefono}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email">Correo electrónico *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="juan@email.com"
                      className={errors.email ? "border-red-500" : ""}
                    />
                    {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Document Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="tipoDocumento">Tipo de Documento *</Label>
                    <Select
                      value={formData.tipoDocumento}
                      onValueChange={(value) => handleInputChange("tipoDocumento", value)}
                    >
                      <SelectTrigger className={errors.tipoDocumento ? "border-red-500" : ""}>
                        <SelectValue placeholder="Selecciona un tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        {documentTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.tipoDocumento && <p className="text-sm text-red-500 mt-1">{errors.tipoDocumento}</p>}
                  </div>
                  <div>
                    <Label htmlFor="numeroDocumento">Número de Documento *</Label>
                    <Input
                      id="numeroDocumento"
                      value={formData.numeroDocumento}
                      onChange={(e) => handleInputChange("numeroDocumento", e.target.value)}
                      placeholder="12345678"
                      className={errors.numeroDocumento ? "border-red-500" : ""}
                    />
                    {errors.numeroDocumento && <p className="text-sm text-red-500 mt-1">{errors.numeroDocumento}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="fechaNacimiento">Fecha de Nacimiento *</Label>
                  <Input
                    id="fechaNacimiento"
                    type="date"
                    value={formData.fechaNacimiento}
                    onChange={(e) => handleInputChange("fechaNacimiento", e.target.value)}
                    className={errors.fechaNacimiento ? "border-red-500" : ""}
                  />
                  {errors.fechaNacimiento && <p className="text-sm text-red-500 mt-1">{errors.fechaNacimiento}</p>}
                </div>

                {/* Address Information */}
                <div>
                  <Label htmlFor="direccion">Dirección *</Label>
                  <div className="relative">
                    <Input
                      id="direccion"
                      value={formData.direccion}
                      onChange={(e) => handleInputChange("direccion", e.target.value)}
                      placeholder="Av. Corrientes 1234"
                      className={`pr-10 ${errors.direccion ? "border-red-500" : ""}`}
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                  {errors.direccion && <p className="text-sm text-red-500 mt-1">{errors.direccion}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="piso">Piso (opcional)</Label>
                    <Input
                      id="piso"
                      value={formData.piso}
                      onChange={(e) => handleInputChange("piso", e.target.value)}
                      placeholder="4"
                    />
                  </div>
                  <div>
                    <Label htmlFor="departamento">Departamento (opcional)</Label>
                    <Input
                      id="departamento"
                      value={formData.departamento}
                      onChange={(e) => handleInputChange("departamento", e.target.value)}
                      placeholder="B"
                    />
                  </div>
                </div>

                {/* Password Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="password">Contraseña *</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        placeholder="••••••••"
                        className={`pr-10 ${errors.password ? "border-red-500" : ""}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password}</p>}
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">Reingresar Contraseña *</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        placeholder="••••••••"
                        className={`pr-10 ${errors.confirmPassword ? "border-red-500" : ""}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {errors.confirmPassword && <p className="text-sm text-red-500 mt-1">{errors.confirmPassword}</p>}
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="acceptTerms"
                      checked={formData.acceptTerms}
                      onCheckedChange={(checked) => handleInputChange("acceptTerms", checked as boolean)}
                      className={errors.acceptTerms ? "border-red-500" : ""}
                    />
                    <Label htmlFor="acceptTerms" className="text-sm leading-relaxed">
                      He leído y acepto los{" "}
                      <Link href="/terminos" className="text-primary hover:underline">
                        Términos y Condiciones
                      </Link>
                      *
                    </Label>
                  </div>
                  {errors.acceptTerms && <p className="text-sm text-red-500">{errors.acceptTerms}</p>}

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="receivePromotions"
                      checked={formData.receivePromotions}
                      onCheckedChange={(checked) => handleInputChange("receivePromotions", checked as boolean)}
                    />
                    <Label htmlFor="receivePromotions" className="text-sm">
                      Deseo recibir novedades y promociones
                    </Label>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                  disabled={!isFormValid()}
                >
                  Crear Cuenta
                </Button>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    ¿Ya tienes una cuenta?{" "}
                    <Link href="/login" className="text-primary hover:underline">
                      Inicia sesión
                    </Link>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
