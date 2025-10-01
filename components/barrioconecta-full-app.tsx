"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Home,
  ShoppingBag,
  Tag,
  ShoppingCart,
  User,
  Search,
  Heart,
  Plus,
  Minus,
  Star,
  Truck,
  Filter,
  HelpCircle,
  ChevronRight,
  Clock,
  Package,
  Bell,
  Zap,
  Gift,
  Percent,
  TrendingUp,
  Shield,
  Headphones,
  Store,
  Sparkles,
  Timer,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Users,
  BarChart3,
  Settings,
  Edit,
  Trash2,
  Eye,
  Download,
  LogOut,
  DollarSign,
  ArrowUpRight,
  Activity,
  TrendingDown,
  Calendar,
  AlertCircle,
} from "lucide-react"

type UserRole = "customer" | "admin"

type Screen =
  | "home"
  | "catalog"
  | "offers"
  | "cart"
  | "account"
  | "search"
  | "product"
  | "checkout"
  | "orders"
  | "order-detail"
  | "favorites"
  | "addresses"
  | "payment-methods"
  | "notifications"
  | "help"
  | "admin-login"
  | "admin-dashboard"
  | "admin-products"
  | "admin-orders"
  | "admin-customers"
  | "admin-analytics"
  | "admin-settings"

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  category: string
  image: string
  rating: number
  reviews: number
  discount?: number
  inStock: boolean
  stock: number
  fastDelivery: boolean
  description: string
  brand: string
}

interface CartItem extends Product {
  quantity: number
}

interface Order {
  id: string
  date: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  total: number
  items: CartItem[]
  deliveryAddress: string
}

interface Address {
  id: string
  name: string
  address: string
  neighborhood: string
  phone: string
  isDefault: boolean
}

interface PaymentMethod {
  id: string
  type: "card" | "nequi" | "pse"
  name: string
  last4?: string
  isDefault: boolean
}

const categories = [
  { id: "abarrotes", name: "Abarrotes", icon: "🛒", color: "bg-orange-50 text-orange-600 border-orange-200" },
  { id: "panaderia", name: "Panadería", icon: "🥖", color: "bg-amber-50 text-amber-600 border-amber-200" },
  { id: "bebidas", name: "Bebidas", icon: "🥤", color: "bg-blue-50 text-blue-600 border-blue-200" },
  { id: "limpieza", name: "Limpieza", icon: "🧽", color: "bg-cyan-50 text-cyan-600 border-cyan-200" },
  { id: "lacteos", name: "Lácteos", icon: "🥛", color: "bg-purple-50 text-purple-600 border-purple-200" },
  { id: "carnes", name: "Carnes", icon: "🥩", color: "bg-red-50 text-red-600 border-red-200" },
  { id: "frutas", name: "Frutas", icon: "🍎", color: "bg-pink-50 text-pink-600 border-pink-200" },
  { id: "snacks", name: "Snacks", icon: "🍿", color: "bg-indigo-50 text-indigo-600 border-indigo-200" },
]

const sampleProducts: Product[] = [
  // Abarrotes (15 productos)
  {
    id: "1",
    name: "Arroz Diana Premium 1kg",
    price: 8900,
    originalPrice: 10500,
    category: "Abarrotes",
    image: "🍚",
    rating: 4.8,
    reviews: 156,
    discount: 15,
    inStock: true,
    stock: 45,
    fastDelivery: true,
    description: "Arroz de grano largo premium, cultivado en los mejores campos de Colombia.",
    brand: "Diana",
  },
  {
    id: "2",
    name: "Aceite Girasol Premier 900ml",
    price: 15900,
    category: "Abarrotes",
    image: "🫙",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    stock: 30,
    fastDelivery: true,
    description: "Aceite de girasol 100% natural, ideal para cocinar.",
    brand: "Premier",
  },
  {
    id: "3",
    name: "Pasta Doria Spaghetti 500g",
    price: 4200,
    originalPrice: 5000,
    category: "Abarrotes",
    image: "🍝",
    rating: 4.7,
    reviews: 134,
    discount: 16,
    inStock: true,
    stock: 80,
    fastDelivery: true,
    description: "Pasta de trigo de alta calidad.",
    brand: "Doria",
  },
  {
    id: "4",
    name: "Atún Van Camp's 170g",
    price: 7800,
    category: "Abarrotes",
    image: "🐟",
    rating: 4.5,
    reviews: 201,
    inStock: true,
    stock: 60,
    fastDelivery: true,
    description: "Atún en lomitos en aceite.",
    brand: "Van Camp's",
  },
  {
    id: "5",
    name: "Lentejas x 500g",
    price: 5600,
    category: "Abarrotes",
    image: "🫘",
    rating: 4.4,
    reviews: 67,
    inStock: true,
    stock: 40,
    fastDelivery: false,
    description: "Lentejas de alta calidad.",
    brand: "Mercasa",
  },
  {
    id: "6",
    name: "Frijol Rojo Diablitos 500g",
    price: 6200,
    category: "Abarrotes",
    image: "🫘",
    rating: 4.6,
    reviews: 98,
    inStock: true,
    stock: 35,
    fastDelivery: true,
    description: "Frijol rojo premium para tus comidas.",
    brand: "Diablitos",
  },
  {
    id: "7",
    name: "Azúcar Manuelita 1kg",
    price: 4500,
    category: "Abarrotes",
    image: "🧊",
    rating: 4.8,
    reviews: 145,
    inStock: true,
    stock: 90,
    fastDelivery: true,
    description: "Azúcar refinada de caña.",
    brand: "Manuelita",
  },
  {
    id: "8",
    name: "Sal Marina Refisal 500g",
    price: 2800,
    category: "Abarrotes",
    image: "🧂",
    rating: 4.5,
    reviews: 78,
    inStock: true,
    stock: 100,
    fastDelivery: false,
    description: "Sal marina natural.",
    brand: "Refisal",
  },
  {
    id: "9",
    name: "Café Juan Valdez 250g",
    price: 18900,
    originalPrice: 22000,
    category: "Abarrotes",
    image: "☕",
    rating: 4.9,
    reviews: 289,
    discount: 14,
    inStock: true,
    stock: 25,
    fastDelivery: true,
    description: "Café colombiano 100% arábica.",
    brand: "Juan Valdez",
  },
  {
    id: "10",
    name: "Panela La Cabaña 500g",
    price: 5400,
    category: "Abarrotes",
    image: "🟫",
    rating: 4.7,
    reviews: 112,
    inStock: true,
    stock: 55,
    fastDelivery: true,
    description: "Panela pulverizada natural.",
    brand: "La Cabaña",
  },
  {
    id: "11",
    name: "Chocolate Corona 500g",
    price: 12500,
    category: "Abarrotes",
    image: "🍫",
    rating: 4.6,
    reviews: 156,
    inStock: true,
    stock: 40,
    fastDelivery: true,
    description: "Chocolate de mesa para preparar.",
    brand: "Corona",
  },
  {
    id: "12",
    name: "Avena Quaker 500g",
    price: 9200,
    category: "Abarrotes",
    image: "🥣",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    stock: 70,
    fastDelivery: true,
    description: "Avena en hojuelas instantánea.",
    brand: "Quaker",
  },
  {
    id: "13",
    name: "Salsa de Tomate Fruco 400g",
    price: 6800,
    category: "Abarrotes",
    image: "🍅",
    rating: 4.5,
    reviews: 167,
    inStock: true,
    stock: 85,
    fastDelivery: true,
    description: "Salsa de tomate tradicional.",
    brand: "Fruco",
  },
  {
    id: "14",
    name: "Mayonesa Hellmann's 475g",
    price: 11900,
    category: "Abarrotes",
    image: "🥫",
    rating: 4.7,
    reviews: 201,
    inStock: true,
    stock: 50,
    fastDelivery: true,
    description: "Mayonesa cremosa tradicional.",
    brand: "Hellmann's",
  },
  {
    id: "15",
    name: "Vinagre Blanco 500ml",
    price: 3200,
    category: "Abarrotes",
    image: "🧪",
    rating: 4.3,
    reviews: 89,
    inStock: true,
    stock: 65,
    fastDelivery: false,
    description: "Vinagre blanco destilado.",
    brand: "Maggi",
  },

  // Panadería (8 productos)
  {
    id: "16",
    name: "Pan Bimbo Integral",
    price: 12500,
    category: "Panadería",
    image: "🍞",
    rating: 4.5,
    reviews: 89,
    inStock: true,
    stock: 30,
    fastDelivery: true,
    description: "Pan integral fresco, perfecto para un desayuno saludable.",
    brand: "Bimbo",
  },
  {
    id: "17",
    name: "Pan Tajado Super Ricas",
    price: 10800,
    category: "Panadería",
    image: "🍞",
    rating: 4.4,
    reviews: 145,
    inStock: true,
    stock: 45,
    fastDelivery: true,
    description: "Pan tajado suave y fresco.",
    brand: "Super Ricas",
  },
  {
    id: "18",
    name: "Arepa de Maíz x5",
    price: 6500,
    category: "Panadería",
    image: "🫓",
    rating: 4.7,
    reviews: 234,
    inStock: true,
    stock: 50,
    fastDelivery: true,
    description: "Arepas frescas de maíz.",
    brand: "Arepas del Campo",
  },
  {
    id: "19",
    name: "Croissant x6",
    price: 15000,
    originalPrice: 18000,
    category: "Panadería",
    image: "🥐",
    rating: 4.6,
    reviews: 98,
    discount: 17,
    inStock: true,
    stock: 20,
    fastDelivery: true,
    description: "Croissants franceses recién horneados.",
    brand: "La Panadería",
  },
  {
    id: "20",
    name: "Galletas Ducales 294g",
    price: 7800,
    category: "Panadería",
    image: "🍪",
    rating: 4.8,
    reviews: 312,
    inStock: true,
    stock: 100,
    fastDelivery: true,
    description: "Galletas de soda tradicionales.",
    brand: "Noel",
  },
  {
    id: "21",
    name: "Ponqué Ramo Doble 250g",
    price: 9500,
    category: "Panadería",
    image: "🧁",
    rating: 4.5,
    reviews: 178,
    inStock: true,
    stock: 40,
    fastDelivery: true,
    description: "Ponqué relleno de arequipe.",
    brand: "Ramo",
  },
  {
    id: "22",
    name: "Tostadas Doria x24",
    price: 6200,
    category: "Panadería",
    image: "🍞",
    rating: 4.4,
    reviews: 134,
    inStock: true,
    stock: 60,
    fastDelivery: true,
    description: "Tostadas crujientes.",
    brand: "Doria",
  },
  {
    id: "23",
    name: "Pan Perro Caliente x8",
    price: 8900,
    category: "Panadería",
    image: "🌭",
    rating: 4.3,
    reviews: 89,
    inStock: true,
    stock: 35,
    fastDelivery: true,
    description: "Pan para hot dogs.",
    brand: "Bimbo",
  },

  // Bebidas (12 productos)
  {
    id: "24",
    name: "Coca-Cola 2.5L",
    price: 9800,
    originalPrice: 11200,
    category: "Bebidas",
    image: "🥤",
    rating: 4.7,
    reviews: 234,
    discount: 12,
    inStock: true,
    stock: 60,
    fastDelivery: true,
    description: "Refresca tu día caribeño con la clásica Coca-Cola familiar.",
    brand: "Coca-Cola",
  },
  {
    id: "25",
    name: "Jugo Hit Naranja 1L",
    price: 5600,
    category: "Bebidas",
    image: "🧃",
    rating: 4.5,
    reviews: 178,
    inStock: true,
    stock: 80,
    fastDelivery: true,
    description: "Jugo de naranja natural.",
    brand: "Hit",
  },
  {
    id: "26",
    name: "Agua Cristal 6L",
    price: 4200,
    category: "Bebidas",
    image: "💧",
    rating: 4.8,
    reviews: 456,
    inStock: true,
    stock: 100,
    fastDelivery: true,
    description: "Agua purificada.",
    brand: "Cristal",
  },
  {
    id: "27",
    name: "Cerveza Club Colombia x6",
    price: 18900,
    category: "Bebidas",
    image: "🍺",
    rating: 4.6,
    reviews: 289,
    inStock: true,
    stock: 45,
    fastDelivery: true,
    description: "Cerveza premium colombiana.",
    brand: "Club Colombia",
  },
  {
    id: "28",
    name: "Gaseosa Postobón Manzana 2L",
    price: 7800,
    category: "Bebidas",
    image: "🥤",
    rating: 4.4,
    reviews: 198,
    inStock: true,
    stock: 70,
    fastDelivery: true,
    description: "Gaseosa sabor manzana.",
    brand: "Postobón",
  },
  {
    id: "29",
    name: "Té Hatsu Limón 1.5L",
    price: 6200,
    category: "Bebidas",
    image: "🍵",
    rating: 4.5,
    reviews: 167,
    inStock: true,
    stock: 55,
    fastDelivery: true,
    description: "Té verde con limón.",
    brand: "Hatsu",
  },
  {
    id: "30",
    name: "Red Bull 250ml",
    price: 8900,
    originalPrice: 10500,
    category: "Bebidas",
    image: "🥫",
    rating: 4.7,
    reviews: 234,
    discount: 15,
    inStock: true,
    stock: 40,
    fastDelivery: true,
    description: "Bebida energizante.",
    brand: "Red Bull",
  },
  {
    id: "31",
    name: "Jugo de Naranja Natural 1L",
    price: 9500,
    category: "Bebidas",
    image: "🍊",
    rating: 4.8,
    reviews: 145,
    inStock: true,
    stock: 25,
    fastDelivery: true,
    description: "Jugo recién exprimido.",
    brand: "Natural Fresh",
  },
  {
    id: "32",
    name: "Pony Malta x6",
    price: 12600,
    category: "Bebidas",
    image: "🥤",
    rating: 4.6,
    reviews: 312,
    inStock: true,
    stock: 90,
    fastDelivery: true,
    description: "Bebida de malta.",
    brand: "Bavaria",
  },
  {
    id: "33",
    name: "Sprite 2.5L",
    price: 8900,
    category: "Bebidas",
    image: "🥤",
    rating: 4.5,
    reviews: 201,
    inStock: true,
    stock: 65,
    fastDelivery: true,
    description: "Gaseosa de limón.",
    brand: "Coca-Cola",
  },
  {
    id: "34",
    name: "Agua con Gas Bretaña 1.5L",
    price: 5600,
    category: "Bebidas",
    image: "💧",
    rating: 4.4,
    reviews: 123,
    inStock: true,
    stock: 50,
    fastDelivery: false,
    description: "Agua mineral con gas.",
    brand: "Bretaña",
  },
  {
    id: "35",
    name: "Gatorade Naranja 500ml",
    price: 5200,
    category: "Bebidas",
    image: "🥤",
    rating: 4.6,
    reviews: 178,
    inStock: true,
    stock: 75,
    fastDelivery: true,
    description: "Bebida isotónica.",
    brand: "Gatorade",
  },

  // Limpieza (8 productos)
  {
    id: "36",
    name: "Detergente Ariel 1kg",
    price: 24500,
    category: "Limpieza",
    image: "🧽",
    rating: 4.6,
    reviews: 78,
    inStock: true,
    stock: 25,
    fastDelivery: false,
    description: "Detergente en polvo que deja tu ropa impecable.",
    brand: "Ariel",
  },
  {
    id: "37",
    name: "Jabón Líquido Fab 3L",
    price: 32900,
    originalPrice: 38000,
    category: "Limpieza",
    image: "🧴",
    rating: 4.7,
    reviews: 145,
    discount: 13,
    inStock: true,
    stock: 30,
    fastDelivery: true,
    description: "Jabón líquido concentrado.",
    brand: "Fab",
  },
  {
    id: "38",
    name: "Limpiador Fabuloso 1L",
    price: 8900,
    category: "Limpieza",
    image: "🧽",
    rating: 4.5,
    reviews: 234,
    inStock: true,
    stock: 60,
    fastDelivery: true,
    description: "Limpiador multiusos.",
    brand: "Fabuloso",
  },
  {
    id: "39",
    name: "Cloro Clorox 1L",
    price: 7600,
    category: "Limpieza",
    image: "🧴",
    rating: 4.6,
    reviews: 189,
    inStock: true,
    stock: 45,
    fastDelivery: true,
    description: "Blanqueador desinfectante.",
    brand: "Clorox",
  },
  {
    id: "40",
    name: "Lavavajilla Axión 750ml",
    price: 9200,
    category: "Limpieza",
    image: "🧽",
    rating: 4.5,
    reviews: 167,
    inStock: true,
    stock: 55,
    fastDelivery: true,
    description: "Lavaloza cremoso.",
    brand: "Axión",
  },
  {
    id: "41",
    name: "Papel Higiénico Family x12",
    price: 18900,
    category: "Limpieza",
    image: "🧻",
    rating: 4.7,
    reviews: 312,
    inStock: true,
    stock: 40,
    fastDelivery: true,
    description: "Papel higiénico triple hoja.",
    brand: "Family",
  },
  {
    id: "42",
    name: "Toallas de Cocina Familia x3",
    price: 12500,
    category: "Limpieza",
    image: "🧻",
    rating: 4.4,
    reviews: 134,
    inStock: true,
    stock: 50,
    fastDelivery: true,
    description: "Toallas absorbentes.",
    brand: "Familia",
  },
  {
    id: "43",
    name: "Esponja Scotch Brite x3",
    price: 6800,
    category: "Limpieza",
    image: "🧽",
    rating: 4.5,
    reviews: 98,
    inStock: true,
    stock: 80,
    fastDelivery: false,
    description: "Esponjas multiusos.",
    brand: "3M",
  },

  // Lácteos (8 productos)
  {
    id: "44",
    name: "Leche Alquería 1L",
    price: 7200,
    category: "Lácteos",
    image: "🥛",
    rating: 4.9,
    reviews: 167,
    inStock: true,
    stock: 80,
    fastDelivery: true,
    description: "Leche fresca y nutritiva.",
    brand: "Alquería",
  },
  {
    id: "45",
    name: "Yogurt Alpina Fresa 1L",
    price: 9800,
    category: "Lácteos",
    image: "🥤",
    rating: 4.6,
    reviews: 234,
    inStock: true,
    stock: 60,
    fastDelivery: true,
    description: "Yogurt cremoso.",
    brand: "Alpina",
  },
  {
    id: "46",
    name: "Queso Costeño 500g",
    price: 16500,
    originalPrice: 19000,
    category: "Lácteos",
    image: "🧀",
    rating: 4.8,
    reviews: 189,
    discount: 13,
    inStock: true,
    stock: 35,
    fastDelivery: true,
    description: "Queso costeño tradicional.",
    brand: "La Campiña",
  },
  {
    id: "47",
    name: "Mantequilla Colanta 250g",
    price: 11900,
    category: "Lácteos",
    image: "🧈",
    rating: 4.5,
    reviews: 145,
    inStock: true,
    stock: 50,
    fastDelivery: true,
    description: "Mantequilla cremosa.",
    brand: "Colanta",
  },
  {
    id: "48",
    name: "Kumis Alpina 1L",
    price: 8500,
    category: "Lácteos",
    image: "🥤",
    rating: 4.6,
    reviews: 178,
    inStock: true,
    stock: 45,
    fastDelivery: true,
    description: "Bebida láctea fermentada.",
    brand: "Alpina",
  },
  {
    id: "49",
    name: "Queso Mozzarella 400g",
    price: 18900,
    category: "Lácteos",
    image: "🧀",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    stock: 30,
    fastDelivery: true,
    description: "Queso para pizza.",
    brand: "Alpina",
  },
  {
    id: "50",
    name: "Crema de Leche Alquería 200ml",
    price: 6800,
    category: "Lácteos",
    image: "🥛",
    rating: 4.5,
    reviews: 123,
    inStock: true,
    stock: 55,
    fastDelivery: true,
    description: "Crema de leche espesa.",
    brand: "Alquería",
  },
  {
    id: "51",
    name: "Leche Condensada La Lechera 395g",
    price: 9200,
    category: "Lácteos",
    image: "🥫",
    rating: 4.8,
    reviews: 267,
    inStock: true,
    stock: 70,
    fastDelivery: true,
    description: "Leche condensada azucarada.",
    brand: "Nestlé",
  },

  // Carnes (7 productos)
  {
    id: "52",
    name: "Pollo Fresco 1kg",
    price: 18900,
    category: "Carnes",
    image: "🍗",
    rating: 4.4,
    reviews: 92,
    inStock: true,
    stock: 15,
    fastDelivery: true,
    description: "Pollo fresco de excelente calidad.",
    brand: "Surtimix",
  },
  {
    id: "53",
    name: "Carne Molida 500g",
    price: 15600,
    category: "Carnes",
    image: "🥩",
    rating: 4.5,
    reviews: 134,
    inStock: true,
    stock: 20,
    fastDelivery: true,
    description: "Carne molida fresca.",
    brand: "La Fazenda",
  },
  {
    id: "54",
    name: "Salchichas Zenú x15",
    price: 12800,
    category: "Carnes",
    image: "🌭",
    rating: 4.6,
    reviews: 267,
    inStock: true,
    stock: 60,
    fastDelivery: true,
    description: "Salchichas de pollo y cerdo.",
    brand: "Zenú",
  },
  {
    id: "55",
    name: "Chorizo Santarrosano x10",
    price: 14500,
    category: "Carnes",
    image: "🌭",
    rating: 4.7,
    reviews: 189,
    inStock: true,
    stock: 35,
    fastDelivery: true,
    description: "Chorizo tradicional.",
    brand: "Pietran",
  },
  {
    id: "56",
    name: "Pechuga Pollo 1kg",
    price: 22900,
    originalPrice: 26000,
    category: "Carnes",
    image: "🍗",
    rating: 4.5,
    reviews: 156,
    discount: 12,
    inStock: true,
    stock: 25,
    fastDelivery: true,
    description: "Pechuga sin hueso.",
    brand: "La Granja",
  },
  {
    id: "57",
    name: "Jamón de Cerdo 500g",
    price: 19500,
    category: "Carnes",
    image: "🥓",
    rating: 4.6,
    reviews: 178,
    inStock: true,
    stock: 30,
    fastDelivery: true,
    description: "Jamón ahumado premium.",
    brand: "Zenú",
  },
  {
    id: "58",
    name: "Tocineta 250g",
    price: 13900,
    category: "Carnes",
    image: "🥓",
    rating: 4.5,
    reviews: 123,
    inStock: true,
    stock: 40,
    fastDelivery: true,
    description: "Tocineta ahumada.",
    brand: "Pietran",
  },

  // Frutas (8 productos)
  {
    id: "59",
    name: "Manzanas Rojas 1kg",
    price: 6500,
    category: "Frutas",
    image: "🍎",
    rating: 4.7,
    reviews: 43,
    inStock: true,
    stock: 50,
    fastDelivery: true,
    description: "Manzanas frescas y dulces.",
    brand: "Campo Verde",
  },
  {
    id: "60",
    name: "Banano Maduro 1kg",
    price: 4200,
    category: "Frutas",
    image: "🍌",
    rating: 4.8,
    reviews: 289,
    inStock: true,
    stock: 100,
    fastDelivery: true,
    description: "Bananos frescos del Magdalena.",
    brand: "Tropical",
  },
  {
    id: "61",
    name: "Naranja Valencia 1kg",
    price: 5600,
    category: "Frutas",
    image: "🍊",
    rating: 4.6,
    reviews: 167,
    inStock: true,
    stock: 80,
    fastDelivery: true,
    description: "Naranjas jugosas.",
    brand: "Citrus",
  },
  {
    id: "62",
    name: "Papaya 1kg",
    price: 6800,
    category: "Frutas",
    image: "🥭",
    rating: 4.5,
    reviews: 134,
    inStock: true,
    stock: 45,
    fastDelivery: true,
    description: "Papaya dulce y madura.",
    brand: "Tropical",
  },
  {
    id: "63",
    name: "Piña Miel",
    price: 8900,
    originalPrice: 11000,
    category: "Frutas",
    image: "🍍",
    rating: 4.7,
    reviews: 178,
    discount: 19,
    inStock: true,
    stock: 30,
    fastDelivery: true,
    description: "Piña dulce y jugosa.",
    brand: "Golden",
  },
  {
    id: "64",
    name: "Sandía 2kg",
    price: 12500,
    category: "Frutas",
    image: "🍉",
    rating: 4.6,
    reviews: 156,
    inStock: true,
    stock: 25,
    fastDelivery: true,
    description: "Sandía fresca y dulce.",
    brand: "Valle Fresh",
  },
  {
    id: "65",
    name: "Uvas Rojas 500g",
    price: 9800,
    category: "Frutas",
    image: "🍇",
    rating: 4.5,
    reviews: 98,
    inStock: true,
    stock: 35,
    fastDelivery: true,
    description: "Uvas sin semilla.",
    brand: "Premium",
  },
  {
    id: "66",
    name: "Mango Tommy 1kg",
    price: 7500,
    category: "Frutas",
    image: "🥭",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    stock: 60,
    fastDelivery: true,
    description: "Mango dulce y jugoso.",
    brand: "Tropical",
  },

  // Snacks (10 productos)
  {
    id: "67",
    name: "Papas Margarita 150g",
    price: 3500,
    originalPrice: 4200,
    category: "Snacks",
    image: "🍿",
    rating: 4.3,
    reviews: 112,
    discount: 16,
    inStock: true,
    stock: 100,
    fastDelivery: true,
    description: "Papas crujientes sabor natural.",
    brand: "Margarita",
  },
  {
    id: "68",
    name: "Doritos Nachos 230g",
    price: 8900,
    category: "Snacks",
    image: "🔺",
    rating: 4.7,
    reviews: 289,
    inStock: true,
    stock: 75,
    fastDelivery: true,
    description: "Tortillas de maíz con queso.",
    brand: "Doritos",
  },
  {
    id: "69",
    name: "Maní Salado 200g",
    price: 4500,
    category: "Snacks",
    image: "🥜",
    rating: 4.4,
    reviews: 156,
    inStock: true,
    stock: 90,
    fastDelivery: true,
    description: "Maní japonés crujiente.",
    brand: "Suquitos",
  },
  {
    id: "70",
    name: "Choclitos Tostados 180g",
    price: 3800,
    category: "Snacks",
    image: "🌽",
    rating: 4.5,
    reviews: 134,
    inStock: true,
    stock: 85,
    fastDelivery: true,
    description: "Maíz tostado con sal.",
    brand: "Ricos",
  },
  {
    id: "71",
    name: "Cheetos Boliqueso 110g",
    price: 4200,
    category: "Snacks",
    image: "🧀",
    rating: 4.6,
    reviews: 267,
    inStock: true,
    stock: 95,
    fastDelivery: true,
    description: "Snack con sabor a queso.",
    brand: "Cheetos",
  },
  {
    id: "72",
    name: "Platanitos Tajados 150g",
    price: 5600,
    category: "Snacks",
    image: "🍌",
    rating: 4.5,
    reviews: 178,
    inStock: true,
    stock: 70,
    fastDelivery: true,
    description: "Plátano verde frito.",
    brand: "Caribian",
  },
  {
    id: "73",
    name: "Chocolatina Jet 40g",
    price: 2800,
    category: "Snacks",
    image: "🍫",
    rating: 4.7,
    reviews: 312,
    inStock: true,
    stock: 120,
    fastDelivery: true,
    description: "Chocolate con maní.",
    brand: "Jet",
  },
  {
    id: "74",
    name: "Nucita x12",
    price: 18900,
    originalPrice: 22000,
    category: "Snacks",
    image: "🍫",
    rating: 4.8,
    reviews: 289,
    discount: 14,
    inStock: true,
    stock: 60,
    fastDelivery: true,
    description: "Chocolate relleno de maní.",
    brand: "Nucita",
  },
  {
    id: "75",
    name: "Galletas Oreo 432g",
    price: 12500,
    category: "Snacks",
    image: "🍪",
    rating: 4.6,
    reviews: 234,
    inStock: true,
    stock: 55,
    fastDelivery: true,
    description: "Galletas de chocolate con crema.",
    brand: "Oreo",
  },
  {
    id: "76",
    name: "Gomitas Trululu 100g",
    price: 4800,
    category: "Snacks",
    image: "🍬",
    rating: 4.4,
    reviews: 167,
    inStock: true,
    stock: 80,
    fastDelivery: true,
    description: "Gomitas de colores.",
    brand: "Trululu",
  },
]

const sampleOrders: Order[] = [
  {
    id: "ORD-001",
    date: "2025-01-15",
    status: "delivered",
    total: 45600,
    items: [sampleProducts[0], sampleProducts[15]].map((p) => ({ ...p, quantity: 1 })),
    deliveryAddress: "Calle 84 #42-151, El Prado",
  },
  {
    id: "ORD-002",
    date: "2025-01-18",
    status: "processing",
    total: 82300,
    items: [sampleProducts[23], sampleProducts[35]].map((p) => ({ ...p, quantity: 2 })),
    deliveryAddress: "Carrera 51B #85-60, Riomar",
  },
  {
    id: "ORD-003",
    date: "2025-01-20",
    status: "shipped",
    total: 156200,
    items: [sampleProducts[8], sampleProducts[43], sampleProducts[51]].map((p) => ({ ...p, quantity: 1 })),
    deliveryAddress: "Calle 76 #52-14, El Country",
  },
  {
    id: "ORD-004",
    date: "2025-01-22",
    status: "pending",
    total: 67800,
    items: [sampleProducts[59], sampleProducts[66], sampleProducts[67]].map((p) => ({ ...p, quantity: 3 })),
    deliveryAddress: "Carrera 38 #74-28, Altos del Prado",
  },
]

const sampleAddresses: Address[] = [
  {
    id: "1",
    name: "Casa",
    address: "Calle 84 #42-151",
    neighborhood: "El Prado",
    phone: "3001234567",
    isDefault: true,
  },
  {
    id: "2",
    name: "Oficina",
    address: "Carrera 51B #85-60",
    neighborhood: "Riomar",
    phone: "3007654321",
    isDefault: false,
  },
]

const samplePaymentMethods: PaymentMethod[] = [
  {
    id: "1",
    type: "card",
    name: "Visa terminada en 4242",
    last4: "4242",
    isDefault: true,
  },
  {
    id: "2",
    type: "nequi",
    name: "Nequi 300-1234567",
    isDefault: false,
  },
]

const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export default function BarrioConectaFullApp() {
  const [userRole, setUserRole] = useState<UserRole>("customer")
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [orders, setOrders] = useState<Order[]>(sampleOrders)
  const [addresses, setAddresses] = useState<Address[]>(sampleAddresses)
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(samplePaymentMethods)
  const [notifications, setNotifications] = useState(3)
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false)
  const [adminEmail, setAdminEmail] = useState("")
  const [adminPassword, setAdminPassword] = useState("")
  const [loginError, setLoginError] = useState("")

  const addToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item))
      }
      return [...prev, { ...product, quantity }]
    })
  }

  const removeFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCartItems((prev) => prev.map((item) => (item.id === productId ? { ...item, quantity } : item)))
  }

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const getTotalItems = () => cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const filteredProducts = sampleProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (adminEmail === "juanpg@gmail.com" && adminPassword === "123456") {
      setIsAdminAuthenticated(true)
      setUserRole("admin")
      setCurrentScreen("admin-dashboard")
      setLoginError("")
    } else {
      setLoginError("Credenciales incorrectas")
    }
  }

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false)
    setUserRole("customer")
    setCurrentScreen("home")
    setAdminEmail("")
    setAdminPassword("")
  }

  const switchRole = () => {
    if (userRole === "admin") {
      handleAdminLogout()
    } else {
      setCurrentScreen("admin-login")
    }
  }

  const handleCheckout = () => {
    const newOrder: Order = {
      id: `ORD-${String(orders.length + 1).padStart(3, "0")}`,
      date: new Date().toISOString().split("T")[0],
      status: "pending",
      total: getTotalPrice(),
      items: cartItems,
      deliveryAddress: addresses.find((a) => a.isDefault)?.address || "Dirección no especificada",
    }
    setOrders([...orders, newOrder])
    setShowPaymentSuccess(true)
    setCartItems([])
  }

  // Customer Views
  const renderCustomerHeader = () => (
    <div className="sticky top-0 bg-white z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentScreen("home")}>
            <div className="text-2xl font-bold text-green-600">BarrioConecta</div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {[
              { icon: Home, label: "Inicio", screen: "home" },
              { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
              { icon: Tag, label: "Ofertas", screen: "offers" },
              { icon: User, label: "Mi Cuenta", screen: "account" },
            ].map(({ icon: Icon, label, screen }) => (
              <button
                key={screen}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  currentScreen === screen ? "text-green-600" : "text-gray-600 hover:text-green-600"
                }`}
                onClick={() => setCurrentScreen(screen as Screen)}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Buscar productos..."
                className="pl-10 w-64 border-gray-200 focus:border-green-500 focus:ring-green-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setCurrentScreen("search")}
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-green-50 hover:text-green-600"
              onClick={() => setCurrentScreen("cart")}
            >
              <ShoppingCart size={20} />
              {getTotalItems() > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs bg-green-600 hover:bg-green-700">
                  {getTotalItems()}
                </Badge>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-green-50 hover:text-green-600"
              onClick={() => setCurrentScreen("notifications")}
            >
              <Bell size={20} />
              {notifications > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs bg-green-600">{notifications}</Badge>
              )}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={switchRole}
              className="hidden md:flex border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
            >
              <Settings size={16} className="mr-2" />
              Panel Admin
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderHomeScreen = () => (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Hero Banner */}
      <Card className="overflow-hidden border-0 shadow-lg">
        <CardContent className="p-0">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-12">
            <div className="flex items-center justify-between">
              <div className="space-y-4 max-w-2xl">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-700 bg-white px-3 py-1 rounded-full shadow-sm">
                    Nuevas ofertas disponibles
                  </span>
                </div>
                <h1 className="text-5xl font-bold text-gray-900">
                  Tu tienda del barrio
                  <span className="text-green-600"> digital</span>
                </h1>
                <p className="text-lg text-gray-600">
                  Productos frescos de Barranquilla directo a tu puerta en 30 minutos
                </p>
                <div className="flex items-center gap-4">
                  <Button
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all"
                    onClick={() => setCurrentScreen("catalog")}
                  >
                    <Zap className="w-5 h-5 mr-2" />
                    Explorar Ahora
                  </Button>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Timer className="w-4 h-4 text-green-600" />
                    <span>Entrega en 30 min</span>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block text-9xl opacity-10">🏪</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: Truck, label: "Entrega Rápida", value: "30 min", color: "text-green-600", bg: "bg-green-50" },
          { icon: Shield, label: "Productos Frescos", value: "100%", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: Percent, label: "Descuentos", value: "Hasta 40%", color: "text-orange-600", bg: "bg-orange-50" },
          { icon: Headphones, label: "Soporte 24/7", value: "Siempre", color: "text-purple-600", bg: "bg-purple-50" },
        ].map((stat, index) => (
          <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div className="font-bold text-xl">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Categorías Populares</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => (
            <Card
              key={category.id}
              className={`cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 border ${category.color}`}
              onClick={() => {
                setSelectedCategory(category.name)
                setCurrentScreen("catalog")
              }}
            >
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-3">{category.icon}</div>
                <div className="font-medium text-sm">{category.name}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Productos Destacados</h2>
          <Button
            variant="ghost"
            onClick={() => setCurrentScreen("catalog")}
            className="text-green-600 hover:text-green-700 hover:bg-green-50"
          >
            Ver todos
            <ChevronRight size={18} className="ml-1" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sampleProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Special Offers */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-0 shadow-lg">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Gift className="w-6 h-6 text-green-600" />
                <h3 className="text-2xl font-bold text-gray-900">Ofertas Especiales</h3>
              </div>
              <p className="text-gray-600">Descuentos exclusivos para Barranquilla</p>
            </div>
            <Button className="bg-green-600 hover:bg-green-700 shadow-lg" onClick={() => setCurrentScreen("offers")}>
              Ver Ofertas
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-gray-100">
      <div className="relative">
        <div
          className="h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-6xl cursor-pointer"
          onClick={() => {
            setSelectedProduct(product)
            setCurrentScreen("product")
          }}
        >
          {product.image}
        </div>
        {product.discount && (
          <Badge className="absolute top-3 right-3 bg-green-600 hover:bg-green-700 text-white">
            -{product.discount}%
          </Badge>
        )}
        {product.fastDelivery && (
          <Badge className="absolute top-3 left-3 bg-white text-green-600 border border-green-200">
            <Zap className="w-3 h-3 mr-1" />
            Rápido
          </Badge>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-12 right-3 bg-white/90 hover:bg-white shadow-sm"
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(product.id)
          }}
        >
          <Heart
            className={`w-4 h-4 ${favorites.includes(product.id) ? "fill-green-600 text-green-600" : "text-gray-600"}`}
          />
        </Button>
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3
            className="font-semibold text-sm line-clamp-2 group-hover:text-green-600 transition-colors cursor-pointer"
            onClick={() => {
              setSelectedProduct(product)
              setCurrentScreen("product")
            }}
          >
            {product.name}
          </h3>
          <p className="text-xs text-gray-500">{product.brand}</p>
        </div>

        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating) ? "fill-green-500 text-green-500" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-bold text-green-600">${formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">${formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
          <span className={`text-xs ${product.inStock ? "text-green-600" : "text-red-600"}`}>
            {product.inStock ? `${product.stock} disponibles` : "Agotado"}
          </span>
        </div>

        <Button
          className="w-full bg-green-600 hover:bg-green-700 text-white transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            addToCart(product)
          }}
          disabled={!product.inStock}
        >
          <Plus className="w-4 h-4 mr-2" />
          Agregar
        </Button>
      </CardContent>
    </Card>
  )

  const renderProductScreen = () => {
    if (!selectedProduct) return null

    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => setCurrentScreen("catalog")}
          className="mb-6 hover:bg-green-50 hover:text-green-600"
        >
          ← Volver al catálogo
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl h-96 flex items-center justify-center text-9xl shadow-sm">
              {selectedProduct.image}
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-xl h-24 flex items-center justify-center text-3xl cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  {selectedProduct.image}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <Badge variant="outline" className="border-green-200 text-green-700">
                  {selectedProduct.category}
                </Badge>
                {selectedProduct.fastDelivery && (
                  <Badge className="bg-green-600">
                    <Zap className="w-3 h-3 mr-1" />
                    Entrega rápida
                  </Badge>
                )}
              </div>
              <h1 className="text-4xl font-bold mb-2 text-gray-900">{selectedProduct.name}</h1>
              <p className="text-gray-600 mb-4">{selectedProduct.brand}</p>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(selectedProduct.rating) ? "fill-green-500 text-green-500" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {selectedProduct.rating} ({selectedProduct.reviews} reseñas)
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed">{selectedProduct.description}</p>
            </div>

            <Card className="border-0 shadow-sm bg-gray-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl font-bold text-green-600">${formatPrice(selectedProduct.price)}</span>
                      {selectedProduct.originalPrice && (
                        <span className="text-xl text-gray-400 line-through">
                          ${formatPrice(selectedProduct.originalPrice)}
                        </span>
                      )}
                    </div>
                    {selectedProduct.discount && (
                      <Badge variant="destructive" className="mt-2 bg-green-600">
                        Ahorra {selectedProduct.discount}%
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <div
                      className={`flex items-center gap-2 ${selectedProduct.inStock ? "text-green-600" : "text-red-600"}`}
                    >
                      <div
                        className={`w-3 h-3 rounded-full ${selectedProduct.inStock ? "bg-green-500" : "bg-red-500"}`}
                      />
                      <span className="font-medium">{selectedProduct.inStock ? "En stock" : "Agotado"}</span>
                    </div>
                    {selectedProduct.inStock && (
                      <p className="text-sm text-gray-500">{selectedProduct.stock} unidades disponibles</p>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Truck className="w-4 h-4" />
                    <span>Envío gratis en Barranquilla</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-blue-600">
                    <Timer className="w-4 h-4" />
                    <span>Entrega en 30-45 minutos</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-purple-600">
                    <Shield className="w-4 h-4" />
                    <span>Garantía de frescura</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                onClick={() => toggleFavorite(selectedProduct.id)}
              >
                <Heart
                  className={`w-4 h-4 mr-2 ${favorites.includes(selectedProduct.id) ? "fill-green-600 text-green-600" : ""}`}
                />
                {favorites.includes(selectedProduct.id) ? "Guardado" : "Guardar"}
              </Button>
              <Button
                className="flex-1 bg-green-600 hover:bg-green-700 shadow-lg"
                onClick={() => {
                  addToCart(selectedProduct)
                  setCurrentScreen("cart")
                }}
                disabled={!selectedProduct.inStock}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Agregar al carrito
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderCartScreen = () => (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Mi Carrito ({getTotalItems()} productos)</h1>

      {cartItems.length === 0 ? (
        <Card className="text-center py-16 border-0 shadow-sm">
          <CardContent>
            <ShoppingCart className="w-20 h-20 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Tu carrito está vacío</h3>
            <p className="text-gray-600 mb-6">Agrega algunos productos para comenzar</p>
            <Button className="bg-green-600 hover:bg-green-700" onClick={() => setCurrentScreen("catalog")}>
              Explorar productos
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-24 bg-gray-50 rounded-xl flex items-center justify-center text-3xl">
                      {item.image}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.brand}</p>
                      <p className="font-bold text-green-600 mt-1">${formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="border-gray-200 hover:border-green-600 hover:text-green-600"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-10 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="border-gray-200 hover:border-green-600 hover:text-green-600"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Resumen del pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span>${formatPrice(getTotalPrice())}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Envío:</span>
                    <span className="text-green-600 font-medium">Gratis</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-bold text-lg text-gray-900">
                    <span>Total:</span>
                    <span className="text-green-600">${formatPrice(getTotalPrice())}</span>
                  </div>
                </div>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 h-12 shadow-lg"
                  onClick={() => setCurrentScreen("checkout")}
                >
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Proceder al pago
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-green-50">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-green-700">
                  <Truck className="w-4 h-4" />
                  <span>Entrega gratis en Barranquilla</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-green-700">
                  <Timer className="w-4 h-4" />
                  <span>Entrega en 30-45 minutos</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-green-700">
                  <Shield className="w-4 h-4" />
                  <span>Pago 100% seguro</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )

  const renderCheckoutScreen = () => (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Finalizar Compra</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-600" />
                Dirección de entrega
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    addr.isDefault
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-green-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold flex items-center gap-2 text-gray-900">
                        {addr.name}
                        {addr.isDefault && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            Predeterminada
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {addr.address}, {addr.neighborhood}
                      </p>
                      <p className="text-sm text-gray-600">{addr.phone}</p>
                    </div>
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                className="w-full border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                onClick={() => setCurrentScreen("addresses")}
              >
                <Plus className="w-4 h-4 mr-2" />
                Agregar nueva dirección
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-green-600" />
                Método de pago
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    method.isDefault
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-green-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-8 bg-white rounded flex items-center justify-center shadow-sm">
                        {method.type === "card" && "💳"}
                        {method.type === "nequi" && "📱"}
                        {method.type === "pse" && "🏦"}
                      </div>
                      <div>
                        <div className="font-semibold flex items-center gap-2 text-gray-900">
                          {method.name}
                          {method.isDefault && (
                            <Badge variant="secondary" className="bg-green-100 text-green-700">
                              Predeterminado
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                className="w-full border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                onClick={() => setCurrentScreen("payment-methods")}
              >
                <Plus className="w-4 h-4 mr-2" />
                Agregar método de pago
              </Button>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="border-0 shadow-sm sticky top-24">
            <CardHeader>
              <CardTitle>Resumen del pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 text-sm">
                    <span className="flex-1 text-gray-600">{item.name}</span>
                    <span className="text-gray-500">x{item.quantity}</span>
                    <span className="font-medium text-gray-900">${formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span>${formatPrice(getTotalPrice())}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Envío:</span>
                  <span className="text-green-600 font-medium">Gratis</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-gray-900">
                  <span>Total:</span>
                  <span className="text-green-600">${formatPrice(getTotalPrice())}</span>
                </div>
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700 h-12 shadow-lg" onClick={handleCheckout}>
                <CheckCircle2 className="w-5 h-5 mr-2" />
                Confirmar pedido
              </Button>

              <div className="text-xs text-gray-500 text-center">
                Al confirmar aceptas nuestros términos y condiciones
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  const renderOrdersScreen = () => (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Mis Pedidos</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg text-gray-900">Pedido #{order.id}</h3>
                    <Badge
                      className={
                        order.status === "delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                      }
                    >
                      {order.status === "delivered" && "Entregado"}
                      {order.status === "processing" && "En proceso"}
                      {order.status === "shipped" && "En camino"}
                      {order.status === "pending" && "Pendiente"}
                      {order.status === "cancelled" && "Cancelado"}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    <Clock className="w-4 h-4 inline mr-1" />
                    {new Date(order.date).toLocaleDateString("es-CO", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-sm text-gray-600">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    {order.deliveryAddress}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">${formatPrice(order.total)}</p>
                  <p className="text-sm text-gray-600">{order.items.length} productos</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                {order.items.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-xl"
                  >
                    {item.image}
                  </div>
                ))}
                {order.items.length > 4 && (
                  <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600">
                    +{order.items.length - 4}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                  onClick={() => setCurrentScreen("order-detail")}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Ver detalles
                </Button>
                {order.status === "delivered" && (
                  <Button
                    variant="outline"
                    className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                    onClick={() => setCurrentScreen("help")}
                  >
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Ayuda
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderAccountScreen = () => (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-12 p-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl">
        <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
          <AvatarImage src="/placeholder-avatar.jpg" />
          <AvatarFallback className="text-2xl bg-green-600 text-white">JP</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Juan Pérez</h1>
          <p className="text-gray-600">juan.perez@email.com</p>
          <p className="text-sm text-gray-500 mt-1">Miembro desde enero 2025</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            icon: Package,
            title: "Mis pedidos",
            desc: `${orders.length} pedidos realizados`,
            screen: "orders",
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            icon: Heart,
            title: "Lista de favoritos",
            desc: `${favorites.length} productos guardados`,
            screen: "favorites",
            color: "text-red-600",
            bg: "bg-red-50",
          },
          {
            icon: MapPin,
            title: "Mis direcciones",
            desc: `${addresses.length} direcciones guardadas`,
            screen: "addresses",
            color: "text-green-600",
            bg: "bg-green-50",
          },
          {
            icon: CreditCard,
            title: "Métodos de pago",
            desc: `${paymentMethods.length} métodos activos`,
            screen: "payment-methods",
            color: "text-purple-600",
            bg: "bg-purple-50",
          },
          {
            icon: Bell,
            title: "Notificaciones",
            desc: `${notifications} notificaciones nuevas`,
            screen: "notifications",
            color: "text-orange-600",
            bg: "bg-orange-50",
          },
          {
            icon: HelpCircle,
            title: "Ayuda y soporte",
            desc: "Centro de ayuda",
            screen: "help",
            color: "text-indigo-600",
            bg: "bg-indigo-50",
          },
        ].map((item, index) => (
          <Card
            key={index}
            className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 border-0 shadow-sm"
            onClick={() => setCurrentScreen(item.screen as Screen)}
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderAdminLogin = () => (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <Card className="w-full max-w-md border-0 shadow-xl">
        <CardHeader className="space-y-1 pb-8">
          <CardTitle className="text-3xl text-center text-gray-900">Panel de Administración</CardTitle>
          <CardDescription className="text-center text-gray-600">
            Ingresa tus credenciales para continuar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdminLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700">
                Correo electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@barrioconecta.co"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="border-gray-200 focus:border-green-500 focus:ring-green-500"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700">
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="border-gray-200 focus:border-green-500 focus:ring-green-500"
                required
              />
            </div>
            {loginError && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-4 rounded-xl">
                <AlertCircle className="w-4 h-4" />
                {loginError}
              </div>
            )}
            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 h-12 shadow-lg">
              Iniciar Sesión
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
              onClick={() => setCurrentScreen("home")}
            >
              Volver al inicio
            </Button>
          </form>
          <div className="mt-6 p-4 bg-green-50 rounded-xl text-sm text-green-700">
            <p className="font-semibold mb-2">Credenciales de prueba:</p>
            <p>Email: juanpg@gmail.com</p>
            <p>Contraseña: 123456</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderAdminDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Panel de Administración</h1>
          <p className="text-gray-600 mt-1">Bienvenido de vuelta, Juan</p>
        </div>
        <Button
          variant="outline"
          onClick={handleAdminLogout}
          className="border-gray-200 hover:border-red-600 hover:text-red-600 bg-transparent"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Cerrar Sesión
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center">
                <DollarSign className="w-7 h-7 text-green-600" />
              </div>
              <Badge className="bg-green-100 text-green-700 border-0">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                +12.5%
              </Badge>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">${formatPrice(1250000)}</h3>
            <p className="text-sm text-gray-600 mt-1">Ventas del mes</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                <Package className="w-7 h-7 text-blue-600" />
              </div>
              <Badge className="bg-blue-100 text-blue-700 border-0">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                +8.2%
              </Badge>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">{orders.length}</h3>
            <p className="text-sm text-gray-600 mt-1">Pedidos activos</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center">
                <Users className="w-7 h-7 text-purple-600" />
              </div>
              <Badge className="bg-purple-100 text-purple-700 border-0">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                +15.3%
              </Badge>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">1,234</h3>
            <p className="text-sm text-gray-600 mt-1">Clientes activos</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-orange-600" />
              </div>
              <Badge className="bg-orange-100 text-orange-700 border-0">
                <Activity className="w-3 h-3 mr-1" />
                {sampleProducts.length}
              </Badge>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">{sampleProducts.length}</h3>
            <p className="text-sm text-gray-600 mt-1">Productos en catálogo</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-gray-900">Ventas Mensuales</CardTitle>
            <CardDescription>Resumen de ventas de los últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { month: "Enero", amount: 1250000, trend: "up" },
                { month: "Diciembre", amount: 1120000, trend: "up" },
                { month: "Noviembre", amount: 980000, trend: "down" },
                { month: "Octubre", amount: 1050000, trend: "up" },
                { month: "Septiembre", amount: 890000, trend: "down" },
                { month: "Agosto", amount: 950000, trend: "up" },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="font-medium text-gray-900">{item.month}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-900">${formatPrice(item.amount)}</span>
                    {item.trend === "up" ? (
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-gray-900">Categorías Más Vendidas</CardTitle>
            <CardDescription>Top 5 categorías por volumen de ventas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {[
                { category: "Abarrotes", sales: 345, percentage: 28, color: "bg-green-600" },
                { category: "Bebidas", sales: 289, percentage: 23, color: "bg-blue-600" },
                { category: "Snacks", sales: 234, percentage: 19, color: "bg-purple-600" },
                { category: "Lácteos", sales: 198, percentage: 16, color: "bg-orange-600" },
                { category: "Carnes", sales: 167, percentage: 14, color: "bg-red-600" },
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-900">{item.category}</span>
                    <span className="text-gray-600">{item.sales} ventas</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div
                      className={`${item.color} h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 border-0 shadow-sm"
          onClick={() => setCurrentScreen("admin-products")}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Gestionar Productos</h3>
                <p className="text-sm text-gray-600">Ver y editar catálogo</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 border-0 shadow-sm"
          onClick={() => setCurrentScreen("admin-orders")}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                <Package className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Ver Pedidos</h3>
                <p className="text-sm text-gray-600">Gestionar pedidos activos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 border-0 shadow-sm"
          onClick={() => setCurrentScreen("admin-customers")}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center">
                <Users className="w-7 h-7 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Clientes</h3>
                <p className="text-sm text-gray-600">Ver base de clientes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-gray-900">Pedidos Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orders.slice(0, 5).map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{order.id}</h4>
                    <p className="text-sm text-gray-600">{order.deliveryAddress}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge
                    className={
                      order.status === "delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                    }
                  >
                    {order.status === "delivered" && "Entregado"}
                    {order.status === "processing" && "En proceso"}
                    {order.status === "shipped" && "En camino"}
                    {order.status === "pending" && "Pendiente"}
                  </Badge>
                  <span className="font-bold text-gray-900">${formatPrice(order.total)}</span>
                  <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Inventory Alerts */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            Alertas de Inventario
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sampleProducts
              .filter((p) => p.stock < 30)
              .slice(0, 5)
              .map((product) => (
                <div key={product.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{product.image}</div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">{product.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-orange-600">{product.stock} unidades</p>
                    <p className="text-xs text-gray-600">Stock bajo</p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderAdminProducts = () => (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Productos</h1>
        <Button className="bg-green-600 hover:bg-green-700 shadow-lg">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Producto
        </Button>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-4">
            {sampleProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center text-3xl">
                  {product.image}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{product.name}</h3>
                  <p className="text-sm text-gray-600">
                    {product.brand} - {product.category}
                  </p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-sm text-gray-600">Stock: {product.stock}</span>
                    <Badge className={product.inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                      {product.inStock ? "Disponible" : "Agotado"}
                    </Badge>
                    {product.discount && <Badge className="bg-blue-100 text-blue-700">-{product.discount}%</Badge>}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-gray-900">${formatPrice(product.price)}</p>
                  {product.originalPrice && (
                    <p className="text-sm text-gray-400 line-through">${formatPrice(product.originalPrice)}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-gray-200 hover:border-red-600 hover:text-red-600 bg-transparent"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderAdminOrders = () => (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Pedidos</h1>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filtrar
          </Button>
          <Button
            variant="outline"
            className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList className="mb-8 bg-gray-50">
          <TabsTrigger value="all">Todos ({orders.length})</TabsTrigger>
          <TabsTrigger value="pending">Pendientes ({orders.filter((o) => o.status === "pending").length})</TabsTrigger>
          <TabsTrigger value="processing">
            En proceso ({orders.filter((o) => o.status === "processing").length})
          </TabsTrigger>
          <TabsTrigger value="delivered">
            Entregados ({orders.filter((o) => o.status === "delivered").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-gray-900">{order.id}</h3>
                        <Badge
                          className={
                            order.status === "delivered"
                              ? "bg-green-100 text-green-700"
                              : order.status === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
                          }
                        >
                          {order.status === "delivered" && "Entregado"}
                          {order.status === "processing" && "En proceso"}
                          {order.status === "shipped" && "En camino"}
                          {order.status === "pending" && "Pendiente"}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{order.deliveryAddress}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(order.date).toLocaleDateString("es-CO")} - {order.items.length} productos
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-gray-900">${formatPrice(order.total)}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )

  const renderAdminCustomers = () => (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Clientes</h1>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filtrar
          </Button>
          <Button
            variant="outline"
            className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-4">
            {[
              {
                id: "1",
                name: "Juan Pérez",
                email: "juan.perez@email.com",
                phone: "300-1234567",
                orders: 12,
                total: 450000,
              },
              {
                id: "2",
                name: "María García",
                email: "maria.garcia@email.com",
                phone: "301-7654321",
                orders: 8,
                total: 320000,
              },
              {
                id: "3",
                name: "Carlos Rodríguez",
                email: "carlos.rodriguez@email.com",
                phone: "302-9876543",
                orders: 15,
                total: 580000,
              },
              {
                id: "4",
                name: "Ana Martínez",
                email: "ana.martinez@email.com",
                phone: "303-5551234",
                orders: 6,
                total: 245000,
              },
              {
                id: "5",
                name: "Luis Fernández",
                email: "luis.fernandez@email.com",
                phone: "304-6667890",
                orders: 20,
                total: 890000,
              },
            ].map((customer) => (
              <div
                key={customer.id}
                className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50"
              >
                <Avatar className="w-14 h-14 border-2 border-gray-100">
                  <AvatarFallback className="bg-green-100 text-green-700 font-semibold">
                    {customer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                  <p className="text-sm text-gray-600">{customer.email}</p>
                  <p className="text-sm text-gray-600">{customer.phone}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{customer.orders} pedidos</p>
                  <p className="text-sm text-gray-600">${formatPrice(customer.total)}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderFooter = () => (
    <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-green-600 mb-4">BarrioConecta</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Tu tienda de barrio digital en Barranquilla. Entrega rápida de productos frescos y de calidad.
            </p>
            <div className="flex items-center gap-2 text-gray-600">
              <Store className="w-5 h-5 text-green-600" />
              <span>Desde 2025</span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Contacto</h3>
            <div className="space-y-3 text-gray-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                <address className="not-italic">
                  Calle 84 #42-151, Barrio El Prado
                  <br />
                  Barranquilla, Atlántico
                </address>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-green-600" />
                <span>+57 605 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-green-600" />
                <span>contacto@barrioconecta.co</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Trabaja con Nosotros
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Síguenos</h3>
            <div className="flex gap-3 mb-6">
              <a
                href="#"
                className="w-10 h-10 bg-white border border-gray-200 hover:border-green-600 hover:bg-green-50 transition-colors rounded-xl flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white border border-gray-200 hover:border-green-600 hover:bg-green-50 transition-colors rounded-xl flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white border border-gray-200 hover:border-green-600 hover:bg-green-50 transition-colors rounded-xl flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
            </div>
            <div className="bg-white border border-gray-200 p-4 rounded-xl">
              <h4 className="font-medium text-green-600 mb-2">Horario de Atención</h4>
              <p className="text-sm text-gray-600">Lunes a Sábado: 7:00 AM - 9:00 PM</p>
              <p className="text-sm text-gray-600">Domingos: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">© 2025 BarrioConecta. Todos los derechos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <div className="text-xs text-gray-500">Métodos de pago aceptados: PSE, Nequi, Visa, Mastercard</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )

  const renderScreen = () => {
    if (currentScreen === "admin-login") {
      return renderAdminLogin()
    }

    if (userRole === "admin") {
      switch (currentScreen) {
        case "admin-dashboard":
          return renderAdminDashboard()
        case "admin-products":
          return renderAdminProducts()
        case "admin-orders":
          return renderAdminOrders()
        case "admin-customers":
          return renderAdminCustomers()
        default:
          return renderAdminDashboard()
      }
    }

    switch (currentScreen) {
      case "home":
        return renderHomeScreen()
      case "catalog":
      case "search":
      case "offers":
        return (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-64 space-y-6">
                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Filter className="w-5 h-5 text-green-600" />
                      Filtros
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-3 text-gray-900">Categorías</h4>
                      <div className="space-y-2">
                        <Button
                          variant={selectedCategory === null ? "default" : "ghost"}
                          className={`w-full justify-start ${selectedCategory === null ? "bg-green-600 hover:bg-green-700" : "hover:bg-green-50 hover:text-green-600"}`}
                          onClick={() => setSelectedCategory(null)}
                        >
                          Todas las categorías
                        </Button>
                        {categories.map((category) => (
                          <Button
                            key={category.id}
                            variant={selectedCategory === category.name ? "default" : "ghost"}
                            className={`w-full justify-start ${selectedCategory === category.name ? "bg-green-600 hover:bg-green-700" : "hover:bg-green-50 hover:text-green-600"}`}
                            onClick={() => setSelectedCategory(category.name)}
                          >
                            <span className="mr-2">{category.icon}</span>
                            {category.name}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-8">
                  <h1 className="text-3xl font-bold text-gray-900">
                    {currentScreen === "offers" ? "Ofertas Especiales" : selectedCategory || "Todos los productos"}
                  </h1>
                  <div className="text-sm text-gray-600">{filteredProducts.length} productos encontrados</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {(currentScreen === "offers" ? sampleProducts.filter((p) => p.discount) : filteredProducts).map(
                    (product) => (
                      <ProductCard key={product.id} product={product} />
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      case "product":
        return renderProductScreen()
      case "cart":
        return renderCartScreen()
      case "checkout":
        return renderCheckoutScreen()
      case "orders":
        return renderOrdersScreen()
      case "account":
        return renderAccountScreen()
      default:
        return renderHomeScreen()
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {userRole === "customer" ? (
        renderCustomerHeader()
      ) : (
        <div className="sticky top-0 bg-gray-900 text-white z-50 border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="text-xl font-bold text-green-400">BarrioConecta Admin</div>
                <nav className="hidden md:flex gap-4">
                  {[
                    { icon: BarChart3, label: "Dashboard", screen: "admin-dashboard" },
                    { icon: ShoppingBag, label: "Productos", screen: "admin-products" },
                    { icon: Package, label: "Pedidos", screen: "admin-orders" },
                    { icon: Users, label: "Clientes", screen: "admin-customers" },
                  ].map(({ icon: Icon, label, screen }) => (
                    <button
                      key={screen}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                        currentScreen === screen
                          ? "bg-green-600 text-white"
                          : "text-gray-300 hover:text-white hover:bg-gray-800"
                      }`}
                      onClick={() => setCurrentScreen(screen as Screen)}
                    >
                      <Icon size={18} />
                      <span>{label}</span>
                    </button>
                  ))}
                </nav>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={handleAdminLogout}
                  className="bg-gray-800 text-white border-gray-700 hover:bg-gray-700"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar Sesión
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="pb-20 md:pb-0">{renderScreen()}</main>
      {userRole === "customer" && renderFooter()}

      {/* Mobile Bottom Navigation - Only for customers */}
      {userRole === "customer" && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 md:hidden z-40 shadow-lg">
          <div className="flex justify-around py-3">
            {[
              { icon: Home, label: "Inicio", screen: "home" },
              { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
              { icon: Tag, label: "Ofertas", screen: "offers" },
              { icon: ShoppingCart, label: "Carrito", screen: "cart", badge: getTotalItems() },
              { icon: User, label: "Cuenta", screen: "account" },
            ].map(({ icon: Icon, label, screen, badge }) => (
              <button
                key={screen}
                className={`flex flex-col items-center py-2 px-3 relative transition-colors ${
                  currentScreen === screen ? "text-green-600" : "text-gray-500"
                }`}
                onClick={() => setCurrentScreen(screen as Screen)}
              >
                <Icon size={20} />
                <span className="text-xs mt-1 font-medium">{label}</span>
                {badge && badge > 0 && (
                  <Badge className="absolute -top-1 right-1 w-5 h-5 p-0 text-xs bg-green-600">{badge}</Badge>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Payment Success Dialog */}
      <Dialog open={showPaymentSuccess} onOpenChange={setShowPaymentSuccess}>
        <DialogContent className="sm:max-w-md border-0 shadow-2xl">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
            </div>
            <DialogTitle className="text-center text-2xl text-gray-900">¡Pago Exitoso!</DialogTitle>
            <DialogDescription className="text-center text-gray-600">
              Tu pedido ha sido confirmado y está siendo procesado
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Card className="bg-green-50 border-green-200 border-0">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-700">Número de pedido:</span>
                    <span className="font-bold text-gray-900">{orders[orders.length - 1]?.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-700">Total pagado:</span>
                    <span className="font-bold text-green-600">
                      ${formatPrice(orders[orders.length - 1]?.total || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-700">Tiempo estimado:</span>
                    <span className="font-bold text-gray-900">30-45 minutos</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-green-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>Pago confirmado</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <Package className="w-4 h-4" />
                <span>Preparando tu pedido</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-purple-600">
                <Truck className="w-4 h-4" />
                <span>En camino pronto</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                onClick={() => {
                  setShowPaymentSuccess(false)
                  setCurrentScreen("orders")
                }}
              >
                Ver pedido
              </Button>
              <Button
                className="flex-1 bg-green-600 hover:bg-green-700 shadow-lg"
                onClick={() => {
                  setShowPaymentSuccess(false)
                  setCurrentScreen("home")
                }}
              >
                Seguir comprando
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
