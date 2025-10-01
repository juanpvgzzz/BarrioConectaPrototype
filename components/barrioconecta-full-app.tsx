"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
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
  BarChart3,
  Users,
  DollarSign,
  TrendingUp,
  Edit,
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

interface Notification {
  id: string
  title: string
  message: string
  date: string
  read: boolean
  type: "order" | "promotion" | "system"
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

const sampleNotifications: Notification[] = [
  {
    id: "1",
    title: "Pedido Entregado",
    message: "Tu pedido #ORD-001 ha sido entregado exitosamente",
    date: "2025-01-15",
    read: false,
    type: "order",
  },
  {
    id: "2",
    title: "Nueva Oferta",
    message: "¡40% de descuento en productos seleccionados!",
    date: "2025-01-18",
    read: false,
    type: "promotion",
  },
  {
    id: "3",
    title: "Pedido en Proceso",
    message: "Tu pedido #ORD-002 está siendo preparado",
    date: "2025-01-18",
    read: true,
    type: "order",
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
  const [notificationsList, setNotificationsList] = useState<Notification[]>(sampleNotifications)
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
  const [productQuantity, setProductQuantity] = useState(1)
  const scrollRef = useRef<HTMLDivElement>(null)

  const notifications = notificationsList.filter((n) => !n.read).length

  // Gestos de swipe para móvil
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 100
    const isRightSwipe = distance < -100

    if (isLeftSwipe) {
      if (currentScreen === "home" || currentScreen === "catalog") {
        setCurrentScreen("cart")
      }
    }

    if (isRightSwipe) {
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
    else if (currentScreen.startsWith("admin-") && currentScreen !== "admin-dashboard")
      setCurrentScreen("admin-dashboard")
    else if (currentScreen !== "home") setCurrentScreen("home")
  }

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget
    if (target.scrollTop === 0 && !isRefreshing) {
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

  const markNotificationAsRead = (id: string) => {
    setNotificationsList((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  // Header móvil mejorado
  const renderMobileHeader = () => (
    <div className="sticky top-0 bg-white z-50 border-b border-gray-100 shadow-sm md:hidden">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {currentScreen !== "home" && !currentScreen.startsWith("admin") && (
              <button
                onClick={handleBackNavigation}
                className="h-10 w-10 flex items-center justify-center rounded-full active:bg-gray-100 transition-colors touch-manipulation"
              >
                <ChevronLeft size={24} className="text-gray-700" />
              </button>
            )}
            <div className="text-xl font-bold text-green-600">BarrioConecta</div>
          </div>

          <div className="flex items-center gap-2">
            {!currentScreen.startsWith("admin") && (
              <>
                <button
                  onClick={() => setCurrentScreen("cart")}
                  className="relative h-10 w-10 flex items-center justify-center rounded-full active:bg-gray-100 transition-colors touch-manipulation"
                >
                  <ShoppingCart size={22} />
                  {getTotalItems() > 0 && (
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs bg-green-600 hover:bg-green-700 flex items-center justify-center">
                      {getTotalItems()}
                    </Badge>
                  )}
                </button>

                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="h-10 w-10 flex items-center justify-center rounded-full active:bg-gray-100 transition-colors touch-manipulation"
                >
                  <Menu size={22} />
                </button>
              </>
            )}
          </div>
        </div>

        {!currentScreen.startsWith("admin") && (
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar productos..."
              className="pl-10 h-12 border-gray-200 focus:border-green-500 focus:ring-green-500 text-base touch-manipulation"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => {
                setMobileSearchOpen(true)
                setCurrentScreen("search")
              }}
            />
          </div>
        )}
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
              <Avatar className="w-14 h-14 border-2 border-green-100">
                <AvatarFallback className="bg-green-600 text-white text-lg">JP</AvatarFallback>
              </Avatar>
              <div>
                <SheetTitle className="text-left text-gray-900">Juan Pérez</SheetTitle>
                <p className="text-sm text-gray-600">juan.perez@email.com</p>
              </div>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto">
            <div className="p-4 space-y-1">
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3 px-2">Navegación</h3>
              {[
                { icon: Home, label: "Inicio", screen: "home" },
                { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
                { icon: Tag, label: "Ofertas", screen: "offers" },
                { icon: User, label: "Mi Cuenta", screen: "account" },
              ].map(({ icon: Icon, label, screen }) => (
                <button
                  key={screen}
                  onClick={() => {
                    setCurrentScreen(screen as Screen)
                    setMobileMenuOpen(false)
                  }}
                  className={`w-full flex items-center gap-3 h-14 px-4 rounded-xl transition-colors touch-manipulation ${
                    currentScreen === screen ? "bg-green-50 text-green-600" : "active:bg-gray-50"
                  }`}
                >
                  <Icon size={22} />
                  <span className="font-medium">{label}</span>
                </button>
              ))}

              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3 px-2 mt-6">Mi Cuenta</h3>
              {[
                { icon: Package, label: "Mis Pedidos", screen: "orders" },
                { icon: Heart, label: "Favoritos", screen: "favorites" },
                { icon: MapPin, label: "Direcciones", screen: "addresses" },
                { icon: CreditCard, label: "Métodos de Pago", screen: "payment-methods" },
                { icon: Bell, label: "Notificaciones", screen: "notifications", badge: notifications },
                { icon: HelpCircle, label: "Ayuda", screen: "help" },
              ].map(({ icon: Icon, label, screen, badge }) => (
                <button
                  key={screen}
                  onClick={() => {
                    setCurrentScreen(screen as Screen)
                    setMobileMenuOpen(false)
                  }}
                  className="w-full flex items-center gap-3 h-14 px-4 rounded-xl active:bg-gray-50 transition-colors relative touch-manipulation"
                >
                  <Icon size={22} />
                  <span className="font-medium">{label}</span>
                  {badge && badge > 0 && <Badge className="absolute right-4 bg-green-600 text-white">{badge}</Badge>}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-gray-100">
            <Button
              variant="outline"
              className="w-full h-12 border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent touch-manipulation"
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
          <SheetTitle className="flex items-center gap-2 text-xl">
            <Filter className="w-6 h-6 text-green-600" />
            Filtros
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-6 overflow-y-auto h-[calc(80vh-120px)] pb-6">
          <div>
            <h4 className="font-medium mb-4 text-gray-900 text-lg">Categorías</h4>
            <div className="space-y-2">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                className={`w-full justify-start h-14 text-base touch-manipulation ${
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
                  className={`w-full justify-start h-14 text-base touch-manipulation ${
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
              className="flex-1 h-14 text-base border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent touch-manipulation"
              onClick={() => {
                setSelectedCategory(null)
                setShowFilters(false)
              }}
            >
              Limpiar
            </Button>
            <Button
              className="flex-1 h-14 text-base bg-green-600 hover:bg-green-700 touch-manipulation"
              onClick={() => setShowFilters(false)}
            >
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

          {!currentScreen.startsWith("admin") ? (
            <>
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
            </>
          ) : (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-6">
                {[
                  { icon: BarChart3, label: "Dashboard", screen: "admin-dashboard" },
                  { icon: Package, label: "Productos", screen: "admin-products" },
                  { icon: ShoppingBag, label: "Pedidos", screen: "admin-orders" },
                  { icon: Users, label: "Clientes", screen: "admin-customers" },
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
              <Button variant="outline" size="sm" onClick={handleAdminLogout}>
                Cerrar Sesión
              </Button>
            </div>
          )}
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
      {isRefreshing && (
        <div className="flex justify-center py-4 md:hidden">
          <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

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
                    className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all w-full sm:w-auto h-12 md:h-auto text-base touch-manipulation"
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

      <div>
        <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-8 text-gray-900">Categorías Populares</h2>
        <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-3 md:gap-4">
          {categories.map((category) => (
            <Card
              key={category.id}
              className={`cursor-pointer hover:shadow-lg transition-all duration-200 active:scale-95 border touch-manipulation ${category.color}`}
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

      <div>
        <div className="flex items-center justify-between mb-4 md:mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Productos Destacados</h2>
          <Button
            variant="ghost"
            onClick={() => setCurrentScreen("catalog")}
            className="text-green-600 hover:text-green-700 hover:bg-green-50 text-sm md:text-base touch-manipulation"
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
              className="bg-green-600 hover:bg-green-700 shadow-lg w-full sm:w-auto h-12 text-base touch-manipulation"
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
    <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 active:scale-95 border-gray-100 touch-manipulation">
      <div className="relative">
        <div
          className="h-32 md:h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-4xl md:text-6xl cursor-pointer"
          onClick={() => {
            setSelectedProduct(product)
            setProductQuantity(1)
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
          className="absolute top-10 md:top-12 right-2 bg-white/90 hover:bg-white shadow-sm w-10 h-10 touch-manipulation"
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

      <CardContent className="p-3 md:p-4 space-y-2 md:space-y-3">
        <div>
          <h3
            className="font-semibold text-xs md:text-sm line-clamp-2 group-hover:text-green-600 transition-colors cursor-pointer"
            onClick={() => {
              setSelectedProduct(product)
              setProductQuantity(1)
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
          className="w-full bg-green-600 hover:bg-green-700 text-white transition-colors h-10 md:h-10 text-sm touch-manipulation"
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
      <div
        className="max-w-7xl mx-auto px-4 py-4 md:py-8"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
          <div>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl h-64 md:h-[500px] flex items-center justify-center text-8xl md:text-[200px] mb-4 md:mb-6">
              {selectedProduct.image}
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4 text-gray-900">{selectedProduct.name}</h1>
              <p className="text-base md:text-lg text-gray-600 mb-3 md:mb-4">{selectedProduct.brand}</p>

              <div className="flex items-center gap-4 mb-4 md:mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 md:w-5 md:h-5 ${i < Math.floor(selectedProduct.rating) ? "fill-green-500 text-green-500" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <span className="text-sm md:text-base text-gray-600">
                  {selectedProduct.rating} ({selectedProduct.reviews} reseñas)
                </span>
              </div>

              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">{selectedProduct.description}</p>
            </div>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 md:p-6 space-y-4 md:space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl md:text-4xl font-bold text-green-600">
                      ${formatPrice(selectedProduct.price)}
                    </span>
                    {selectedProduct.originalPrice && (
                      <span className="text-lg md:text-xl text-gray-400 line-through">
                        ${formatPrice(selectedProduct.originalPrice)}
                      </span>
                    )}
                  </div>
                  {selectedProduct.discount && (
                    <Badge className="bg-green-600 text-sm md:text-base">Ahorra {selectedProduct.discount}%</Badge>
                  )}
                </div>

                <div className="space-y-2 md:space-y-3">
                  <div className="flex items-center gap-2 text-sm md:text-base text-green-600">
                    <Truck className="w-4 h-4 md:w-5 md:h-5" />
                    <span>Envío gratis en Barranquilla</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm md:text-base text-blue-600">
                    <Timer className="w-4 h-4 md:w-5 md:h-5" />
                    <span>Entrega en 30-45 minutos</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm md:text-base text-purple-600">
                    <Shield className="w-4 h-4 md:w-5 md:h-5" />
                    <span>Producto garantizado</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-base md:text-lg text-gray-900">Cantidad</h3>
                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setProductQuantity(Math.max(1, productQuantity - 1))}
                      className="border-2 border-gray-200 hover:border-green-600 hover:text-green-600 h-12 w-12 md:h-14 md:w-14 touch-manipulation"
                    >
                      <Minus className="w-5 h-5 md:w-6 md:h-6" />
                    </Button>
                    <div className="w-16 md:w-20 h-12 md:h-14 border-2 border-gray-200 rounded-xl flex items-center justify-center text-xl md:text-2xl font-bold">
                      {productQuantity}
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setProductQuantity(productQuantity + 1)}
                      className="border-2 border-gray-200 hover:border-green-600 hover:text-green-600 h-12 w-12 md:h-14 md:w-14 touch-manipulation"
                    >
                      <Plus className="w-5 h-5 md:w-6 md:h-6" />
                    </Button>
                  </div>
                </div>

                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white shadow-lg h-14 md:h-16 text-base md:text-lg font-bold touch-manipulation"
                  onClick={() => {
                    addToCart(selectedProduct, productQuantity)
                    setCurrentScreen("cart")
                  }}
                  disabled={!selectedProduct.inStock}
                >
                  <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                  Agregar al Carrito - ${formatPrice(selectedProduct.price * productQuantity)}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  const renderCatalogScreen = () => (
    <div
      className="max-w-7xl mx-auto px-4 py-4 md:py-8"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="flex flex-col lg:flex-row gap-4 md:gap-8">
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
                className="lg:hidden border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent h-10 md:h-9 text-sm touch-manipulation"
                onClick={() => setShowFilters(true)}
              >
                <Filter size={16} className="mr-2" />
                Filtros
              </Button>
              <div className="text-xs md:text-sm text-gray-600 hidden sm:block">
                {filteredProducts.length} productos
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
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
            <Button
              className="bg-green-600 hover:bg-green-700 h-12 text-base touch-manipulation"
              onClick={() => setCurrentScreen("catalog")}
            >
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
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-50 rounded-xl flex items-center justify-center text-2xl md:text-3xl flex-shrink-0">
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
                          className="border-gray-200 hover:border-green-600 hover:text-green-600 h-10 w-10 touch-manipulation"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 md:w-10 text-center font-medium text-sm md:text-base">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="border-gray-200 hover:border-green-600 hover:text-green-600 h-10 w-10 touch-manipulation"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 h-10 w-10 touch-manipulation"
                      >
                        <Trash2 className="w-4 h-4" />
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
                  className="w-full bg-green-600 hover:bg-green-700 h-12 md:h-12 shadow-lg text-base touch-manipulation"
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

  const renderCheckoutScreen = () => (
    <div className="max-w-5xl mx-auto px-4 py-4 md:py-8 space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Finalizar Compra</h1>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
            <MapPin className="w-5 h-5 text-green-600" />
            Dirección de entrega
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`p-4 border-2 rounded-xl transition-colors cursor-pointer touch-manipulation ${
                addr.isDefault ? "border-green-500 bg-green-50" : "border-gray-200 active:bg-gray-50"
              }`}
            >
              <div className="font-semibold text-gray-900 mb-1">{addr.name}</div>
              <p className="text-sm text-gray-600">
                {addr.address}, {addr.neighborhood}
              </p>
              <p className="text-sm text-gray-600">{addr.phone}</p>
            </div>
          ))}
          <Button
            variant="outline"
            className="w-full h-14 md:h-12 border-2 border-dashed border-gray-300 hover:border-green-600 hover:text-green-600 text-base touch-manipulation bg-transparent"
            onClick={() => setCurrentScreen("addresses")}
          >
            <Plus className="w-5 h-5 mr-2" />
            Agregar dirección
          </Button>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
            <CreditCard className="w-5 h-5 text-green-600" />
            Método de pago
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`p-4 border-2 rounded-xl transition-colors cursor-pointer touch-manipulation ${
                method.isDefault ? "border-green-500 bg-green-50" : "border-gray-200 active:bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-8 bg-white rounded flex items-center justify-center shadow-sm text-xl">
                  {method.type === "card" && "💳"}
                  {method.type === "nequi" && "📱"}
                  {method.type === "pse" && "🏦"}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">{method.name}</div>
                </div>
              </div>
            </div>
          ))}
          <Button
            variant="outline"
            className="w-full h-14 md:h-12 border-2 border-dashed border-gray-300 hover:border-green-600 hover:text-green-600 text-base touch-manipulation bg-transparent"
            onClick={() => setCurrentScreen("payment-methods")}
          >
            <Plus className="w-5 h-5 mr-2" />
            Agregar método de pago
          </Button>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm bg-gray-50">
        <CardHeader>
          <CardTitle className="text-lg md:text-xl">Resumen del pedido</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between text-base md:text-lg">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">${formatPrice(getTotalPrice())}</span>
            </div>
            <div className="flex justify-between text-base md:text-lg">
              <span className="text-gray-600">Envío:</span>
              <span className="text-green-600 font-semibold">Gratis</span>
            </div>
            <div className="border-t-2 pt-3 flex justify-between text-xl md:text-2xl font-bold">
              <span>Total:</span>
              <span className="text-green-600">${formatPrice(getTotalPrice())}</span>
            </div>
          </div>

          <Button
            className="w-full bg-green-600 hover:bg-green-700 h-14 md:h-16 text-base md:text-lg font-bold shadow-lg touch-manipulation"
            onClick={handleCheckout}
          >
            <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 mr-2" />
            Confirmar Pedido
          </Button>
        </CardContent>
      </Card>
    </div>
  )

  const renderOrdersScreen = () => (
    <div className="max-w-6xl mx-auto px-4 py-4 md:py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900">Mis Pedidos</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 md:p-6">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-base md:text-lg text-gray-900">Pedido #{order.id}</h3>
                    <p className="text-sm md:text-base text-gray-600 mt-1">
                      {new Date(order.date).toLocaleDateString("es-CO", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <Badge
                    className={`w-fit ${
                      order.status === "delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {order.status === "delivered" && "Entregado"}
                    {order.status === "processing" && "En proceso"}
                    {order.status === "shipped" && "En camino"}
                    {order.status === "pending" && "Pendiente"}
                    {order.status === "cancelled" && "Cancelado"}
                  </Badge>
                </div>

                <p className="text-sm md:text-base text-gray-600 flex items-start gap-2">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 mt-0.5" />
                  <span>{order.deliveryAddress}</span>
                </p>

                <div className="flex items-center gap-2 overflow-x-auto">
                  {order.items.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="w-14 h-14 md:w-16 md:h-16 bg-gray-50 rounded-lg flex items-center justify-center text-xl md:text-2xl flex-shrink-0"
                    >
                      {item.image}
                    </div>
                  ))}
                  {order.items.length > 4 && (
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-gray-50 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600 flex-shrink-0">
                      +{order.items.length - 4}
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t">
                  <div>
                    <p className="text-xl md:text-2xl font-bold text-green-600">${formatPrice(order.total)}</p>
                    <p className="text-sm md:text-base text-gray-600">{order.items.length} productos</p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto h-12 border-gray-200 hover:border-green-600 hover:text-green-600 text-base touch-manipulation bg-transparent"
                  >
                    Ver Detalles
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderFavoritesScreen = () => {
    const favoriteProducts = sampleProducts.filter((p) => favorites.includes(p.id))

    return (
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900">
          Mis Favoritos ({favoriteProducts.length})
        </h1>

        {favoriteProducts.length === 0 ? (
          <Card className="text-center py-12 md:py-16 border-0 shadow-sm">
            <CardContent>
              <Heart className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">No tienes favoritos aún</h3>
              <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">
                Agrega productos a favoritos para encontrarlos fácilmente
              </p>
              <Button
                className="bg-green-600 hover:bg-green-700 h-12 text-base touch-manipulation"
                onClick={() => setCurrentScreen("catalog")}
              >
                Explorar productos
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    )
  }

  const renderAddressesScreen = () => (
    <div className="max-w-4xl mx-auto px-4 py-4 md:py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900">Mis Direcciones</h1>

      <div className="space-y-4">
        {addresses.map((addr) => (
          <Card key={addr.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-base md:text-lg text-gray-900">{addr.name}</h3>
                    {addr.isDefault && <Badge className="bg-green-600">Predeterminada</Badge>}
                  </div>
                  <p className="text-sm md:text-base text-gray-600 mb-1">
                    {addr.address}, {addr.neighborhood}
                  </p>
                  <p className="text-sm md:text-base text-gray-600 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {addr.phone}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-green-50 hover:text-green-600 h-10 w-10 touch-manipulation"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-red-50 hover:text-red-600 h-10 w-10 touch-manipulation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Button
          variant="outline"
          className="w-full h-14 md:h-12 border-2 border-dashed border-gray-300 hover:border-green-600 hover:text-green-600 text-base touch-manipulation bg-transparent"
        >
          <Plus className="w-5 h-5 mr-2" />
          Agregar nueva dirección
        </Button>
      </div>
    </div>
  )

  const renderPaymentMethodsScreen = () => (
    <div className="max-w-4xl mx-auto px-4 py-4 md:py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900">Métodos de Pago</h1>

      <div className="space-y-4">
        {paymentMethods.map((method) => (
          <Card key={method.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-16 h-12 md:w-20 md:h-14 bg-gray-50 rounded-lg flex items-center justify-center shadow-sm text-2xl md:text-3xl">
                    {method.type === "card" && "💳"}
                    {method.type === "nequi" && "📱"}
                    {method.type === "pse" && "🏦"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-base md:text-lg text-gray-900">{method.name}</h3>
                      {method.isDefault && <Badge className="bg-green-600">Predeterminado</Badge>}
                    </div>
                    <p className="text-sm md:text-base text-gray-600 capitalize">{method.type}</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-green-50 hover:text-green-600 h-10 w-10 touch-manipulation"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-red-50 hover:text-red-600 h-10 w-10 touch-manipulation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Button
          variant="outline"
          className="w-full h-14 md:h-12 border-2 border-dashed border-gray-300 hover:border-green-600 hover:text-green-600 text-base touch-manipulation bg-transparent"
        >
          <Plus className="w-5 h-5 mr-2" />
          Agregar método de pago
        </Button>
      </div>
    </div>
  )

  const renderNotificationsScreen = () => (
    <div className="max-w-4xl mx-auto px-4 py-4 md:py-8">
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Notificaciones</h1>
        <Button
          variant="ghost"
          size="sm"
          className="text-green-600 hover:text-green-700 hover:bg-green-50 text-sm md:text-base touch-manipulation"
          onClick={() => setNotificationsList((prev) => prev.map((n) => ({ ...n, read: true })))}
        >
          Marcar todas como leídas
        </Button>
      </div>

      <div className="space-y-3">
        {notificationsList.map((notif) => (
          <Card
            key={notif.id}
            className={`border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer touch-manipulation ${
              !notif.read ? "bg-green-50" : ""
            }`}
            onClick={() => markNotificationAsRead(notif.id)}
          >
            <CardContent className="p-4 md:p-6">
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    notif.type === "order"
                      ? "bg-blue-100"
                      : notif.type === "promotion"
                        ? "bg-orange-100"
                        : "bg-purple-100"
                  }`}
                >
                  {notif.type === "order" && <Package className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />}
                  {notif.type === "promotion" && <Gift className="w-5 h-5 md:w-6 md:h-6 text-orange-600" />}
                  {notif.type === "system" && <Bell className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-sm md:text-base text-gray-900">{notif.title}</h3>
                    {!notif.read && <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2" />}
                  </div>
                  <p className="text-sm md:text-base text-gray-600 mb-2">{notif.message}</p>
                  <p className="text-xs md:text-sm text-gray-500">
                    {new Date(notif.date).toLocaleDateString("es-CO", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderHelpScreen = () => (
    <div className="max-w-4xl mx-auto px-4 py-4 md:py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900">Centro de Ayuda</h1>

      <div className="space-y-6">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Contáctanos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <Phone className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
              <div>
                <p className="font-semibold text-sm md:text-base text-gray-900">Teléfono</p>
                <p className="text-sm md:text-base text-gray-600">+57 605 123 4567</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <Mail className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
              <div>
                <p className="font-semibold text-sm md:text-base text-gray-900">Email</p>
                <p className="text-sm md:text-base text-gray-600">contacto@barrioconecta.co</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              <MapPin className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
              <div>
                <p className="font-semibold text-sm md:text-base text-gray-900">Dirección</p>
                <p className="text-sm md:text-base text-gray-600">Calle 84 #42-151, Barrio El Prado, Barranquilla</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Preguntas Frecuentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                q: "¿Cuál es el tiempo de entrega?",
                a: "Nuestro tiempo de entrega promedio es de 30-45 minutos en Barranquilla.",
              },
              { q: "¿El envío tiene costo?", a: "El envío es completamente gratis en todas nuestras entregas." },
              {
                q: "¿Cómo puedo rastrear mi pedido?",
                a: "Puedes ver el estado de tu pedido en la sección 'Mis Pedidos' de tu cuenta.",
              },
              {
                q: "¿Qué métodos de pago aceptan?",
                a: "Aceptamos tarjetas de crédito/débito, Nequi y PSE.",
              },
            ].map((faq, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-sm md:text-base text-gray-900 mb-2">{faq.q}</h4>
                <p className="text-sm md:text-base text-gray-600">{faq.a}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Envíanos un mensaje</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Asunto</label>
              <Input placeholder="¿En qué podemos ayudarte?" className="h-12 text-base" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Mensaje</label>
              <Textarea placeholder="Describe tu consulta..." className="min-h-[120px] text-base" />
            </div>
            <Button className="w-full bg-green-600 hover:bg-green-700 h-12 text-base touch-manipulation">
              Enviar Mensaje
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderAccountScreen = () => (
    <div className="max-w-5xl mx-auto px-4 py-4 md:py-8">
      <div className="flex items-center gap-4 mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl">
        <Avatar className="w-14 h-14 md:w-16 md:h-16 border-4 border-white shadow-lg">
          <AvatarFallback className="text-lg md:text-xl bg-green-600 text-white">JP</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">Juan Pérez</h1>
          <p className="text-sm md:text-base text-gray-600">juan.perez@email.com</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {[
          { icon: Package, title: "Mis Pedidos", desc: `${orders.length} pedidos`, screen: "orders" },
          { icon: Heart, title: "Favoritos", desc: `${favorites.length} productos`, screen: "favorites" },
          { icon: MapPin, title: "Direcciones", desc: `${addresses.length} guardadas`, screen: "addresses" },
          {
            icon: CreditCard,
            title: "Métodos de Pago",
            desc: `${paymentMethods.length} activos`,
            screen: "payment-methods",
          },
          { icon: Bell, title: "Notificaciones", desc: `${notifications} nuevas`, screen: "notifications" },
          { icon: HelpCircle, title: "Ayuda", desc: "Centro de ayuda", screen: "help" },
        ].map((item, index) => (
          <Card
            key={index}
            className="cursor-pointer border-0 shadow-sm hover:shadow-md transition-all active:scale-95 touch-manipulation"
            onClick={() => setCurrentScreen(item.screen as Screen)}
          >
            <CardContent className="p-4 md:p-6 text-center">
              <item.icon className="w-8 h-8 md:w-10 md:h-10 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-sm md:text-base text-gray-900 mb-1">{item.title}</h3>
              <p className="text-xs md:text-sm text-gray-600">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderAdminLogin = () => (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <Card className="w-full max-w-md border-0 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Panel Administrativo</CardTitle>
          <CardDescription className="text-center">Ingresa tus credenciales para continuar</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Email</label>
              <Input
                type="email"
                placeholder="admin@barrioconecta.co"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Contraseña</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            {loginError && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center">{loginError}</div>
            )}

            <div className="bg-green-50 p-4 rounded-xl text-sm">
              <p className="font-semibold mb-2 text-green-700">Credenciales de prueba:</p>
              <p className="text-gray-700">Email: juanpg@gmail.com</p>
              <p className="text-gray-700">Contraseña: 123456</p>
            </div>

            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 h-12 text-base touch-manipulation">
              Iniciar Sesión
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full h-12 text-base border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent touch-manipulation"
              onClick={() => setCurrentScreen("home")}
            >
              Volver al Inicio
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )

  const renderAdminDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 py-4 md:py-8 space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Panel Administrativo</h1>
          <p className="text-sm md:text-base text-gray-600">Bienvenido de vuelta, Admin</p>
        </div>
        <Button
          variant="outline"
          onClick={handleAdminLogout}
          className="w-full sm:w-auto h-12 border-gray-200 hover:border-red-600 hover:text-red-600 bg-transparent touch-manipulation"
        >
          Cerrar Sesión
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {[
          {
            icon: DollarSign,
            label: "Ventas Hoy",
            value: "$2,450,000",
            change: "+12%",
            color: "text-green-600",
            bg: "bg-green-50",
          },
          { icon: Package, label: "Pedidos", value: "156", change: "+8%", color: "text-blue-600", bg: "bg-blue-50" },
          {
            icon: Users,
            label: "Clientes",
            value: "1,234",
            change: "+15%",
            color: "text-purple-600",
            bg: "bg-purple-50",
          },
          {
            icon: TrendingUp,
            label: "Productos",
            value: "76",
            change: "+3",
            color: "text-orange-600",
            bg: "bg-orange-50",
          },
        ].map((stat, index) => (
          <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 md:w-6 md:h-6 ${stat.color}`} />
                </div>
                <Badge className="bg-green-100 text-green-700">{stat.change}</Badge>
              </div>
              <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-xs md:text-sm text-gray-600">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Pedidos Recientes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-semibold text-sm md:text-base text-gray-900">#{order.id}</p>
                  <p className="text-xs md:text-sm text-gray-600">${formatPrice(order.total)}</p>
                </div>
                <Badge
                  className={
                    order.status === "delivered"
                      ? "bg-green-100 text-green-700"
                      : order.status === "processing"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                  }
                >
                  {order.status === "delivered" && "Entregado"}
                  {order.status === "processing" && "En proceso"}
                  {order.status === "pending" && "Pendiente"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Productos Populares</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {sampleProducts.slice(0, 3).map((product) => (
              <div key={product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl">
                  {product.image}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm md:text-base text-gray-900 truncate">{product.name}</p>
                  <p className="text-xs md:text-sm text-gray-600">{product.reviews} ventas</p>
                </div>
                <p className="font-bold text-sm md:text-base text-green-600">${formatPrice(product.price)}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {[
          { icon: Package, label: "Productos", screen: "admin-products", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: ShoppingBag, label: "Pedidos", screen: "admin-orders", color: "text-green-600", bg: "bg-green-50" },
          { icon: Users, label: "Clientes", screen: "admin-customers", color: "text-purple-600", bg: "bg-purple-50" },
          {
            icon: BarChart3,
            label: "Analíticas",
            screen: "admin-analytics",
            color: "text-orange-600",
            bg: "bg-orange-50",
          },
        ].map((item, index) => (
          <Card
            key={index}
            className="cursor-pointer border-0 shadow-sm hover:shadow-md transition-all active:scale-95 touch-manipulation"
            onClick={() => setCurrentScreen(item.screen as Screen)}
          >
            <CardContent className="p-4 md:p-6 text-center">
              <div
                className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 rounded-2xl ${item.bg} flex items-center justify-center`}
              >
                <item.icon className={`w-6 h-6 md:w-8 md:h-8 ${item.color}`} />
              </div>
              <h3 className="font-semibold text-sm md:text-base text-gray-900">{item.label}</h3>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderFooter = () => (
    <footer className="bg-gray-50 border-t border-gray-100 pt-12 md:pt-16 pb-6 md:pb-8 mt-12 md:mt-20 hidden md:block">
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
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <address className="not-italic">
                  Calle 84 #42-151, Barrio El Prado
                  <br />
                  Barranquilla, Atlántico
                </address>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-green-600 flex-shrink-0" />
                <span>+57 605 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 md:w-5 md:h-5 text-green-600 flex-shrink-0" />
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
      case "product":
        return renderProductScreen()
      case "cart":
        return renderCartScreen()
      case "checkout":
        return renderCheckoutScreen()
      case "orders":
        return renderOrdersScreen()
      case "favorites":
        return renderFavoritesScreen()
      case "addresses":
        return renderAddressesScreen()
      case "payment-methods":
        return renderPaymentMethodsScreen()
      case "notifications":
        return renderNotificationsScreen()
      case "help":
        return renderHelpScreen()
      case "account":
        return renderAccountScreen()
      case "admin-login":
        return renderAdminLogin()
      case "admin-dashboard":
        return renderAdminDashboard()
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
        <div className="flex justify-around py-2">
          {[
            { icon: Home, label: "Inicio", screen: "home" },
            { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
            { icon: Tag, label: "Ofertas", screen: "offers" },
            { icon: ShoppingCart, label: "Carrito", screen: "cart", badge: getTotalItems() },
            { icon: User, label: "Cuenta", screen: "account" },
          ].map(({ icon: Icon, label, screen, badge }) => (
            <button
              key={screen}
              className={`flex flex-col items-center py-3 px-3 relative transition-all active:scale-95 touch-manipulation ${
                currentScreen === screen ? "text-green-600" : "text-gray-500"
              }`}
              onClick={() => {
                setCurrentScreen(screen as Screen)
                if (navigator.vibrate) navigator.vibrate(30)
              }}
            >
              <Icon size={22} />
              <span className="text-xs mt-1 font-medium">{label}</span>
              {badge && badge > 0 && (
                <Badge className="absolute -top-1 right-0 w-5 h-5 p-0 text-xs bg-green-600 flex items-center justify-center">
                  {badge}
                </Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Payment Success Dialog */}
      <Dialog open={showPaymentSuccess} onOpenChange={setShowPaymentSuccess}>
        <DialogContent className="sm:max-w-md border-0 shadow-2xl mx-4 rounded-3xl">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 md:w-12 md:h-12 text-green-600" />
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
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
                <span>Pago confirmado</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600">
                <Package className="w-4 h-4 md:w-5 md:h-5" />
                <span>Preparando tu pedido</span>
              </div>
              <div className="flex items-center gap-2 text-purple-600">
                <Truck className="w-4 h-4 md:w-5 md:h-5" />
                <span>En camino pronto</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-12 text-sm md:text-base border-gray-200 hover:border-green-600 hover:text-green-600 bg-transparent touch-manipulation"
                onClick={() => {
                  setShowPaymentSuccess(false)
                  setCurrentScreen("orders")
                }}
              >
                Ver pedido
              </Button>
              <Button
                className="flex-1 h-12 text-sm md:text-base bg-green-600 hover:bg-green-700 shadow-lg touch-manipulation"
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
