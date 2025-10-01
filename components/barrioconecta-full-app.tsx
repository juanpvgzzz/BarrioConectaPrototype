"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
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
  Package,
  Bell,
  Zap,
  Gift,
  Percent,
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
  Settings,
  Trash2,
  ChevronLeft,
  Menu,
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
    id: "6",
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
    id: "7",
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
    id: "8",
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
]

const sampleOrders: Order[] = [
  {
    id: "ORD-001",
    date: "2025-01-15",
    status: "delivered",
    total: 45600,
    items: [sampleProducts[0], sampleProducts[5]].map((p) => ({ ...p, quantity: 1 })),
    deliveryAddress: "Calle 84 #42-151, El Prado",
  },
  {
    id: "ORD-002",
    date: "2025-01-18",
    status: "processing",
    total: 82300,
    items: [sampleProducts[4], sampleProducts[7]].map((p) => ({ ...p, quantity: 2 })),
    deliveryAddress: "Carrera 51B #85-60, Riomar",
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Gestos de swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      // Swipe izquierda - ir a carrito
      if (currentScreen === "home" || currentScreen === "catalog") {
        setCurrentScreen("cart")
      }
    }

    if (isRightSwipe) {
      // Swipe derecha - volver atrás
      handleBackNavigation()
    }

    setTouchStart(0)
    setTouchEnd(0)
  }

  const handleBackNavigation = () => {
    if (currentScreen === "product") setCurrentScreen("catalog")
    else if (currentScreen === "cart") setCurrentScreen("home")
    else if (currentScreen === "checkout") setCurrentScreen("cart")
    else if (["orders", "favorites", "addresses", "payment-methods", "notifications", "help"].includes(currentScreen))
      setCurrentScreen("account")
    else if (currentScreen !== "home") setCurrentScreen("home")
  }

  // Pull to refresh
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget
    if (target.scrollTop === 0 && !isRefreshing) {
      // Simular refresh
      setIsRefreshing(true)
      setTimeout(() => {
        setIsRefreshing(false)
      }, 1000)
    }
  }

  const addToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item))
      }
      return [...prev, { ...product, quantity }]
    })

    // Feedback táctil (vibración)
    if (navigator.vibrate) {
      navigator.vibrate(50)
    }
  }

  const removeFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
    if (navigator.vibrate) {
      navigator.vibrate(100)
    }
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
    if (navigator.vibrate) {
      navigator.vibrate(50)
    }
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

  // Header móvil mejorado
  const renderMobileHeader = () => (
    <div className="sticky top-0 bg-white z-50 border-b border-gray-100 shadow-sm md:hidden">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {currentScreen !== "home" && (
              <Button variant="ghost" size="icon" onClick={handleBackNavigation} className="h-9 w-9 hover:bg-green-50">
                <ChevronLeft size={20} className="text-gray-700" />
              </Button>
            )}
            <div className="text-xl font-bold text-green-600">BarrioConecta</div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 hover:bg-green-50"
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
              className="h-9 w-9 hover:bg-green-50"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={20} />
            </Button>
          </div>
        </div>

        {/* Barra de búsqueda móvil */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Buscar productos..."
            className="pl-10 h-11 border-gray-200 focus:border-green-500 focus:ring-green-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => {
              setMobileSearchOpen(true)
              setCurrentScreen("search")
            }}
          />
        </div>
      </div>
    </div>
  )

  // Menú móvil lateral
  const renderMobileMenu = () => (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetContent side="right" className="w-[300px] sm:w-[400px] p-0">
        <div className="flex flex-col h-full">
          <SheetHeader className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-green-100">
                <AvatarFallback className="bg-green-600 text-white">JP</AvatarFallback>
              </Avatar>
              <div>
                <SheetTitle className="text-left text-gray-900">Juan Pérez</SheetTitle>
                <p className="text-sm text-gray-600">juan.perez@email.com</p>
              </div>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto">
            <div className="p-4 space-y-1">
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2 px-2">Navegación</h3>
              {[
                { icon: Home, label: "Inicio", screen: "home" },
                { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
                { icon: Tag, label: "Ofertas", screen: "offers" },
                { icon: User, label: "Mi Cuenta", screen: "account" },
              ].map(({ icon: Icon, label, screen }) => (
                <Button
                  key={screen}
                  variant="ghost"
                  className={`w-full justify-start h-12 ${
                    currentScreen === screen ? "bg-green-50 text-green-600" : "hover:bg-gray-50"
                  }`}
                  onClick={() => {
                    setCurrentScreen(screen as Screen)
                    setMobileMenuOpen(false)
                  }}
                >
                  <Icon size={20} className="mr-3" />
                  {label}
                </Button>
              ))}

              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2 px-2 mt-6">Mi Cuenta</h3>
              {[
                { icon: Package, label: "Mis Pedidos", screen: "orders" },
                { icon: Heart, label: "Favoritos", screen: "favorites" },
                { icon: MapPin, label: "Direcciones", screen: "addresses" },
                { icon: CreditCard, label: "Métodos de Pago", screen: "payment-methods" },
                { icon: Bell, label: "Notificaciones", screen: "notifications", badge: notifications },
                { icon: HelpCircle, label: "Ayuda", screen: "help" },
              ].map(({ icon: Icon, label, screen, badge }) => (
                <Button
                  key={screen}
                  variant="ghost"
                  className="w-full justify-start h-12 hover:bg-gray-50 relative"
                  onClick={() => {
                    setCurrentScreen(screen as Screen)
                    setMobileMenuOpen(false)
                  }}
                >
                  <Icon size={20} className="mr-3" />
                  {label}
                  {badge && badge > 0 && <Badge className="absolute right-4 bg-green-600 text-white">{badge}</Badge>}
                </Button>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-gray-100">
            <Button
              variant="outline"
              className="w-full border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
              onClick={() => {
                switchRole()
                setMobileMenuOpen(false)
              }}
            >
              <Settings size={18} className="mr-2" />
              Panel Admin
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )

  // Filtros móviles en bottom sheet
  const renderMobileFilters = () => (
    <Sheet open={showFilters} onOpenChange={setShowFilters}>
      <SheetContent side="bottom" className="h-[80vh] rounded-t-3xl">
        <SheetHeader className="mb-6">
          <SheetTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-green-600" />
            Filtros
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-6 overflow-y-auto h-[calc(80vh-120px)] pb-6">
          <div>
            <h4 className="font-medium mb-4 text-gray-900">Categorías</h4>
            <div className="space-y-2">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                className={`w-full justify-start h-12 ${
                  selectedCategory === null
                    ? "bg-green-600 hover:bg-green-700"
                    : "border-gray-200 hover:border-green-600 hover:text-green-600"
                }`}
                onClick={() => setSelectedCategory(null)}
              >
                Todas las categorías
              </Button>
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.name ? "default" : "outline"}
                  className={`w-full justify-start h-12 ${
                    selectedCategory === category.name
                      ? "bg-green-600 hover:bg-green-700"
                      : "border-gray-200 hover:border-green-600 hover:text-green-600"
                  }`}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  <span className="mr-2 text-xl">{category.icon}</span>
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
              onClick={() => {
                setSelectedCategory(null)
                setShowFilters(false)
              }}
            >
              Limpiar
            </Button>
            <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={() => setShowFilters(false)}>
              Aplicar
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )

  const renderDesktopHeader = () => (
    <div className="sticky top-0 bg-white z-50 border-b border-gray-100 shadow-sm hidden md:block">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentScreen("home")}>
            <div className="text-2xl font-bold text-green-600">BarrioConecta</div>
          </div>

          <div className="flex items-center gap-8">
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
            <div className="relative">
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
              className="border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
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
    <div
      className="max-w-7xl mx-auto px-4 py-4 md:py-8 space-y-6 md:space-y-12"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onScroll={handleScroll}
    >
      {/* Pull to refresh indicator */}
      {isRefreshing && (
        <div className="flex justify-center py-4">
          <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Hero Banner */}
      <Card className="overflow-hidden border-0 shadow-lg">
        <CardContent className="p-0">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 md:p-12">
            <div className="flex items-center justify-between">
              <div className="space-y-3 md:space-y-4 max-w-2xl">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                  <span className="text-xs md:text-sm font-medium text-green-700 bg-white px-3 py-1 rounded-full shadow-sm">
                    Nuevas ofertas disponibles
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
                  Tu tienda del barrio
                  <span className="text-green-600"> digital</span>
                </h1>
                <p className="text-sm md:text-lg text-gray-600">
                  Productos frescos de Barranquilla directo a tu puerta en 30 minutos
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4">
                  <Button
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
                    onClick={() => setCurrentScreen("catalog")}
                  >
                    <Zap className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                    Explorar Ahora
                  </Button>
                  <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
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
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
        {[
          { icon: Truck, label: "Entrega Rápida", value: "30 min", color: "text-green-600", bg: "bg-green-50" },
          { icon: Shield, label: "Productos Frescos", value: "100%", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: Percent, label: "Descuentos", value: "Hasta 40%", color: "text-orange-600", bg: "bg-orange-50" },
          { icon: Headphones, label: "Soporte 24/7", value: "Siempre", color: "text-purple-600", bg: "bg-purple-50" },
        ].map((stat, index) => (
          <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 md:p-6 text-center">
              <div
                className={`w-10 h-10 md:w-14 md:h-14 mx-auto mb-2 md:mb-3 rounded-2xl ${stat.bg} flex items-center justify-center`}
              >
                <stat.icon className={`w-5 h-5 md:w-7 md:h-7 ${stat.color}`} />
              </div>
              <div className="font-bold text-base md:text-xl">{stat.value}</div>
              <div className="text-xs md:text-sm text-gray-600">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-8 text-gray-900">Categorías Populares</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 md:gap-4">
          {categories.map((category) => (
            <Card
              key={category.id}
              className={`cursor-pointer hover:shadow-lg transition-all duration-200 active:scale-95 border ${category.color}`}
              onClick={() => {
                setSelectedCategory(category.name)
                setCurrentScreen("catalog")
              }}
            >
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-3xl md:text-4xl mb-2 md:mb-3">{category.icon}</div>
                <div className="font-medium text-xs md:text-sm">{category.name}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex items-center justify-between mb-4 md:mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Productos Destacados</h2>
          <Button
            variant="ghost"
            onClick={() => setCurrentScreen("catalog")}
            className="text-green-600 hover:text-green-700 hover:bg-green-50 text-sm md:text-base"
          >
            Ver todos
            <ChevronRight size={18} className="ml-1" />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {sampleProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Special Offers */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-0 shadow-lg">
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">Ofertas Especiales</h3>
              </div>
              <p className="text-sm md:text-base text-gray-600">Descuentos exclusivos para Barranquilla</p>
            </div>
            <Button
              className="bg-green-600 hover:bg-green-700 shadow-lg w-full sm:w-auto"
              onClick={() => setCurrentScreen("offers")}
            >
              Ver Ofertas
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 active:scale-95 border-gray-100">
      <div className="relative">
        <div
          className="h-32 md:h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-4xl md:text-6xl cursor-pointer"
          onClick={() => {
            setSelectedProduct(product)
            setCurrentScreen("product")
            if (navigator.vibrate) navigator.vibrate(30)
          }}
        >
          {product.image}
        </div>
        {product.discount && (
          <Badge className="absolute top-2 right-2 bg-green-600 hover:bg-green-700 text-white text-xs">
            -{product.discount}%
          </Badge>
        )}
        {product.fastDelivery && (
          <Badge className="absolute top-2 left-2 bg-white text-green-600 border border-green-200 text-xs">
            <Zap className="w-3 h-3 mr-1" />
            Rápido
          </Badge>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-10 md:top-12 right-2 bg-white/90 hover:bg-white shadow-sm w-8 h-8 md:w-10 md:h-10"
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(product.id)
          }}
        >
          <Heart
            className={`w-3 h-3 md:w-4 md:h-4 ${favorites.includes(product.id) ? "fill-green-600 text-green-600" : "text-gray-600"}`}
          />
        </Button>
      </div>

      <CardContent className="p-3 md:p-4 space-y-2 md:space-y-3">
        <div>
          <h3
            className="font-semibold text-xs md:text-sm line-clamp-2 group-hover:text-green-600 transition-colors cursor-pointer"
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
                className={`w-2 h-2 md:w-3 md:h-3 ${
                  i < Math.floor(product.rating) ? "fill-green-500 text-green-500" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-bold text-green-600 text-sm md:text-base">${formatPrice(product.price)}</span>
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
          className="w-full bg-green-600 hover:bg-green-700 text-white transition-colors h-9 md:h-10 text-xs md:text-sm"
          onClick={(e) => {
            e.stopPropagation()
            addToCart(product)
          }}
          disabled={!product.inStock}
        >
          <Plus className="w-3 h-3 md:w-4 md:h-4 mr-2" />
          Agregar
        </Button>
      </CardContent>
    </Card>
  )

  const renderCatalogScreen = () => (
    <div
      className="max-w-7xl mx-auto px-4 py-4 md:py-8"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="flex flex-col lg:flex-row gap-4 md:gap-8">
        {/* Desktop Filters */}
        <div className="hidden lg:block lg:w-64 space-y-6">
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
          <div className="flex items-center justify-between mb-4 md:mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {selectedCategory || "Todos los productos"}
            </h1>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent"
                onClick={() => setShowFilters(true)}
              >
                <Filter size={16} className="mr-2" />
                Filtros
              </Button>
              <div className="text-xs md:text-sm text-gray-600">{filteredProducts.length} productos</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderCartScreen = () => (
    <div
      className="max-w-5xl mx-auto px-4 py-4 md:py-8"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-8 text-gray-900">
        Mi Carrito ({getTotalItems()} productos)
      </h1>

      {cartItems.length === 0 ? (
        <Card className="text-center py-12 md:py-16 border-0 shadow-sm">
          <CardContent>
            <ShoppingCart className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">Tu carrito está vacío</h3>
            <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">Agrega algunos productos para comenzar</p>
            <Button className="bg-green-600 hover:bg-green-700" onClick={() => setCurrentScreen("catalog")}>
              Explorar productos
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
          <div className="lg:col-span-2 space-y-3 md:space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 md:p-6">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-50 rounded-xl flex items-center justify-center text-2xl md:text-3xl">
                      {item.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm md:text-base text-gray-900 truncate">{item.name}</h3>
                      <p className="text-xs md:text-sm text-gray-500">{item.brand}</p>
                      <p className="font-bold text-green-600 mt-1 text-sm md:text-base">${formatPrice(item.price)}</p>
                    </div>
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="border-gray-200 hover:border-green-600 hover:text-green-600 h-8 w-8 md:h-10 md:w-10"
                        >
                          <Minus className="w-3 h-3 md:w-4 md:h-4" />
                        </Button>
                        <span className="w-8 md:w-10 text-center font-medium text-sm md:text-base">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="border-gray-200 hover:border-green-600 hover:text-green-600 h-8 w-8 md:h-10 md:w-10"
                        >
                          <Plus className="w-3 h-3 md:w-4 md:h-4" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 h-8 w-8 md:h-10 md:w-10"
                      >
                        <Trash2 className="w-3 h-3 md:w-4 md:h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-4 md:space-y-6">
            <Card className="border-0 shadow-sm sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl">Resumen del pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm md:text-base text-gray-600">
                    <span>Subtotal:</span>
                    <span>${formatPrice(getTotalPrice())}</span>
                  </div>
                  <div className="flex justify-between text-sm md:text-base text-gray-600">
                    <span>Envío:</span>
                    <span className="text-green-600 font-medium">Gratis</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-bold text-base md:text-lg text-gray-900">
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

            <Card className="border-0 shadow-sm bg-green-50 hidden md:block">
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

  const renderFooter = () => (
    <footer className="bg-gray-50 border-t border-gray-100 pt-12 md:pt-16 pb-6 md:pb-8 mt-12 md:mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-green-600 mb-4">BarrioConecta</h3>
            <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 leading-relaxed">
              Tu tienda de barrio digital en Barranquilla. Entrega rápida de productos frescos y de calidad.
            </p>
            <div className="flex items-center gap-2 text-sm md:text-base text-gray-600">
              <Store className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
              <span>Desde 2025</span>
            </div>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 text-gray-900">Contacto</h3>
            <div className="space-y-3 text-sm md:text-base text-gray-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-green-600 mt-0.5" />
                <address className="not-italic">
                  Calle 84 #42-151, Barrio El Prado
                  <br />
                  Barranquilla, Atlántico
                </address>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                <span>+57 605 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                <span>contacto@barrioconecta.co</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 text-gray-900">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm md:text-base text-gray-600">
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
            </ul>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 text-gray-900">Horario</h3>
            <div className="bg-white border border-gray-200 p-4 rounded-xl text-sm md:text-base">
              <h4 className="font-medium text-green-600 mb-2">Horario de Atención</h4>
              <p className="text-gray-600">Lunes a Sábado: 7:00 AM - 9:00 PM</p>
              <p className="text-gray-600">Domingos: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-xs md:text-sm text-center md:text-left">
              © 2025 BarrioConecta. Todos los derechos reservados.
            </p>
            <div className="text-xs text-gray-500 text-center md:text-right">
              Métodos de pago: PSE, Nequi, Visa, Mastercard
            </div>
          </div>
        </div>
      </div>
    </footer>
  )

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return renderHomeScreen()
      case "catalog":
      case "search":
      case "offers":
        return renderCatalogScreen()
      case "cart":
        return renderCartScreen()
      default:
        return renderHomeScreen()
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {renderMobileHeader()}
      {renderDesktopHeader()}
      {renderMobileMenu()}
      {renderMobileFilters()}

      <main className="pb-20 md:pb-0">{renderScreen()}</main>
      {renderFooter()}

      {/* Mobile Bottom Navigation */}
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
              className={`flex flex-col items-center py-2 px-3 relative transition-all active:scale-95 ${
                currentScreen === screen ? "text-green-600" : "text-gray-500"
              }`}
              onClick={() => {
                setCurrentScreen(screen as Screen)
                if (navigator.vibrate) navigator.vibrate(30)
              }}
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

      {/* Payment Success Dialog */}
      <Dialog open={showPaymentSuccess} onOpenChange={setShowPaymentSuccess}>
        <DialogContent className="sm:max-w-md border-0 shadow-2xl mx-4">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
            </div>
            <DialogTitle className="text-center text-xl md:text-2xl text-gray-900">¡Pago Exitoso!</DialogTitle>
            <DialogDescription className="text-center text-sm md:text-base text-gray-600">
              Tu pedido ha sido confirmado y está siendo procesado
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Card className="bg-green-50 border-green-200 border-0">
              <CardContent className="p-4">
                <div className="space-y-2 text-sm md:text-base">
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

            <div className="space-y-2 text-sm md:text-base">
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>Pago confirmado</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600">
                <Package className="w-4 h-4" />
                <span>Preparando tu pedido</span>
              </div>
              <div className="flex items-center gap-2 text-purple-600">
                <Truck className="w-4 h-4" />
                <span>En camino pronto</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent text-sm md:text-base"
                onClick={() => {
                  setShowPaymentSuccess(false)
                  setCurrentScreen("orders")
                }}
              >
                Ver pedido
              </Button>
              <Button
                className="flex-1 bg-green-600 hover:bg-green-700 shadow-lg text-sm md:text-base"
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
