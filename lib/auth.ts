export interface User {
  id: string
  phone: string
  name?: string
  email?: string
  userType: "client" | "business" | "driver"
  createdAt: Date
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

export const authService = {
  async signInWithPhone(phone: string, password: string): Promise<User> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock validation - in real app, validate against backend
    if (phone === "+54911234567" && password === "123456") {
      return {
        id: "1",
        phone,
        name: "Usuario Demo",
        userType: "client",
        createdAt: new Date(),
      }
    }

    throw new Error("Credenciales incorrectas")
  },

  async signUpWithPhone(phone: string, password: string, name: string): Promise<User> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock validation - check if phone already exists
    const existingUser = this.getCurrentUser()
    if (existingUser && existingUser.phone === phone) {
      throw new Error("Este número ya está registrado")
    }

    return {
      id: Math.random().toString(36).substr(2, 9),
      phone,
      name,
      userType: "client",
      createdAt: new Date(),
    }
  },

  async signInWithGoogle(): Promise<User> {
    try {
      // Simulate Google OAuth popup and consent flow
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Simulate Google user data response
      const googleUserData = {
        id: "google_" + Math.random().toString(36).substr(2, 9),
        email: "usuario@gmail.com",
        name: "Usuario Google",
        picture: "https://lh3.googleusercontent.com/a/default-user",
      }

      // Create or update user with Google data
      const user: User = {
        id: googleUserData.id,
        phone: "+54911234567", // In real app, prompt user for phone if not provided
        name: googleUserData.name,
        email: googleUserData.email,
        userType: "client",
        createdAt: new Date(),
      }

      return user
    } catch (error) {
      throw new Error("Error al conectar con Google. Intenta nuevamente.")
    }
  },

  async signOut(): Promise<void> {
    // Clear session
    if (typeof window !== "undefined") {
      localStorage.removeItem("goodely_user")
      localStorage.removeItem("goodely_auth_token")
    }
  },

  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null

    try {
      const userData = localStorage.getItem("goodely_user")
      return userData ? JSON.parse(userData) : null
    } catch (error) {
      console.error("Error parsing user data:", error)
      return null
    }
  },

  saveUser(user: User): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("goodely_user", JSON.stringify(user))
      localStorage.setItem("goodely_auth_token", `token_${user.id}`)
    }
  },

  isValidSession(): boolean {
    if (typeof window === "undefined") return false

    const user = this.getCurrentUser()
    const token = localStorage.getItem("goodely_auth_token")

    return !!(user && token)
  },
}
