export interface Store {
  id: number
  name: string
  logo: string
  rating: number
  category: string
  categoryId: number
  deliveryTime: string
  deliveryFee: string
  description: string
  products: Product[]
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
}

export const mockStores: Store[] = [
  {
    id: 1,
    name: "Pizza Palace",
    logo: "/pizza-restaurant-logo.png",
    rating: 4.8,
    category: "Restaurantes",
    categoryId: 1,
    deliveryTime: "25-35 min",
    deliveryFee: "Gratis",
    description: "Las mejores pizzas artesanales de la ciudad con ingredientes frescos y masa casera.",
    products: [
      {
        id: 1,
        name: "Pizza Margherita",
        description: "Tomate, mozzarella y albahaca fresca",
        price: 1200,
        image: "/margherita-pizza.png",
        category: "Pizzas",
      },
      {
        id: 2,
        name: "Pizza Pepperoni",
        description: "Pepperoni, mozzarella y salsa de tomate",
        price: 1400,
        image: "/pepperoni-pizza.png",
        category: "Pizzas",
      },
    ],
  },
  {
    id: 2,
    name: "Burger King",
    logo: "/burger-restaurant-logo.png",
    rating: 4.6,
    category: "Restaurantes",
    categoryId: 1,
    deliveryTime: "20-30 min",
    deliveryFee: "$150",
    description: "Hamburguesas flame-grilled con el sabor único que nos caracteriza.",
    products: [
      {
        id: 3,
        name: "Whopper",
        description: "Carne flame-grilled, tomate, lechuga, cebolla, pepinillos",
        price: 800,
        image: "/classic-burger.png",
        category: "Hamburguesas",
      },
    ],
  },
  {
    id: 3,
    name: "Sushi Express",
    logo: "/sushi-restaurant-logo.png",
    rating: 4.9,
    category: "Restaurantes",
    categoryId: 1,
    deliveryTime: "30-40 min",
    deliveryFee: "Gratis",
    description: "Sushi fresco preparado por chefs especializados en cocina japonesa.",
    products: [
      {
        id: 4,
        name: "Salmón Roll",
        description: "Salmón fresco, palta y pepino",
        price: 1600,
        image: "/salmon-sushi-roll.png",
        category: "Sushi",
      },
    ],
  },
  {
    id: 4,
    name: "Heladería Artesanal",
    logo: "/ice-cream-shop-logo.png",
    rating: 4.7,
    category: "Helados",
    categoryId: 3,
    deliveryTime: "15-25 min",
    deliveryFee: "$100",
    description: "Helados artesanales con sabores únicos y ingredientes naturales.",
    products: [
      {
        id: 5,
        name: "Helado de Vainilla",
        description: "Cremoso helado de vainilla natural",
        price: 400,
        image: "/vanilla-ice-cream.png",
        category: "Helados",
      },
    ],
  },
  {
    id: 5,
    name: "Farmacia Central",
    logo: "/pharmacy-logo.png",
    rating: 4.5,
    category: "Farmacia",
    categoryId: 4,
    deliveryTime: "20-30 min",
    deliveryFee: "$200",
    description: "Tu farmacia de confianza con medicamentos y productos de salud.",
    products: [
      {
        id: 6,
        name: "Paracetamol 500mg",
        description: "Analgésico y antipirético",
        price: 250,
        image: "/paracetamol-pills.png",
        category: "Medicamentos",
      },
    ],
  },
  {
    id: 6,
    name: "Bebidas Express",
    logo: "/drinks-store-logo.png",
    rating: 4.4,
    category: "Bebidas",
    categoryId: 6,
    deliveryTime: "10-20 min",
    deliveryFee: "Gratis",
    description: "Bebidas frías, jugos naturales y refrescos para toda ocasión.",
    products: [
      {
        id: 7,
        name: "Coca Cola 500ml",
        description: "Refresco de cola clásico",
        price: 180,
        image: "/classic-coca-cola.png",
        category: "Refrescos",
      },
    ],
  },
  {
    id: 7,
    name: "Tienda Don Juan",
    logo: "/generic-grocery-logo.png",
    rating: 4.3,
    category: "Tiendas",
    categoryId: 5,
    deliveryTime: "25-35 min",
    deliveryFee: "$120",
    description: "Almacén de barrio con productos frescos y artículos de primera necesidad.",
    products: [
      {
        id: 8,
        name: "Pan Lactal",
        description: "Pan de molde fresco",
        price: 320,
        image: "/sliced-bread.png",
        category: "Panadería",
      },
    ],
  },
  {
    id: 8,
    name: "Pizzería Napoli",
    logo: "/napoli-pizza-logo.png",
    rating: 4.9,
    category: "Pizzería",
    categoryId: 2,
    deliveryTime: "20-30 min",
    deliveryFee: "Gratis",
    description: "Auténtica pizza italiana con recetas tradicionales de Napoli.",
    products: [
      {
        id: 9,
        name: "Pizza Quattro Stagioni",
        description: "Tomate, mozzarella, jamón, champiñones, alcachofas y aceitunas",
        price: 1500,
        image: "/quattro-stagioni-pizza.png",
        category: "Pizzas",
      },
    ],
  },
]

export const categories = [
  { id: 1, name: "Restaurantes", icon: "/restaurant-icon.png", count: "120+" },
  { id: 2, name: "Pizzería", icon: "/pizza-slice-icon.png", count: "45+" },
  { id: 3, name: "Helados", icon: "/ice-cream-icon.png", count: "25+" },
  { id: 4, name: "Farmacia", icon: "/pharmacy-cross-icon.png", count: "30+" },
  { id: 5, name: "Tiendas", icon: "/shopping-bag-icon.png", count: "80+" },
  { id: 6, name: "Bebidas", icon: "/drink-bottle-icon.png", count: "35+" },
]
