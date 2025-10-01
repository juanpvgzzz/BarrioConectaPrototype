"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Home,
  ShoppingBag,
  Tag,
  ShoppingCart,
  User,
  Search,
  X,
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
} from "lucide-react"

type Screen =
  | "home"
  | "catalog"
  | "offers"
  | "cart"
  | "account"
  | "search"
  | "product"
  | "contact"
  | "checkout"
  | "orders"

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
  fastDelivery: boolean
  description: string
}

interface CartItem extends Product {
  quantity: number
}

const categories = [
  { id: "abarrotes", name: "Abarrotes", icon: "🛒", color: "bg-orange-100 text-orange-700" },
  { id: "panaderia", name: "Panadería", icon: "🥖", color: "bg-yellow-100 text-yellow-700" },
  { id: "bebidas", name: "Bebidas", icon: "🥤", color: "bg-blue-100 text-blue-700" },
  { id: "limpieza", name: "Limpieza", icon: "🧽", color: "bg-green-100 text-green-700" },
  { id: "lacteos", name: "Lácteos", icon: "🥛", color: "bg-purple-100 text-purple-700" },
  { id: "carnes", name: "Carnes", icon: "🥩", color: "bg-red-100 text-red-700" },
  { id: "frutas", name: "Frutas", icon: "🍎", color: "bg-pink-100 text-pink-700" },
  { id: "tecnologia", name: "Tecnología", icon: "📱", color: "bg-indigo-100 text-indigo-700" },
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
    fastDelivery: true,
    description:
      "Arroz de grano largo premium, cultivado en los mejores campos de Colombia. Ideal para preparar deliciosos platos caribeños.",
  },
  {
    id: "2",
    name: "Pan Bimbo Integral",
    price: 12500,
    category: "Panadería",
    image: "🍞",
    rating: 4.5,
    reviews: 89,
    inStock: true,
    fastDelivery: true,
    description: "Pan integral fresco, perfecto para un desayuno saludable en Barranquilla.",
  },
  {
    id: "3",
    name: "Coca-Cola 2.5L",
    price: 9800,
    originalPrice: 11200,
    category: "Bebidas",
    image: "🥤",
    rating: 4.7,
    reviews: 234,
    discount: 12,
    inStock: true,
    fastDelivery: true,
    description: "Refresca tu día caribeño con la clásica Coca-Cola familiar.",
  },
  {
    id: "4",
    name: "Detergente Ariel 1kg",
    price: 24500,
    category: "Limpieza",
    image: "🧽",
    rating: 4.6,
    reviews: 78,
    inStock: true,
    fastDelivery: false,
    description: "Detergente en polvo que deja tu ropa impecable, ideal para el clima húmedo de Barranquilla.",
  },
  {
    id: "5",
    name: "Leche Alquería 1L",
    price: 7200,
    category: "Lácteos",
    image: "🥛",
    rating: 4.9,
    reviews: 167,
    inStock: true,
    fastDelivery: true,
    description: "Leche fresca y nutritiva, directa de las mejores fincas colombianas.",
  },
  {
    id: "6",
    name: "Pollo Fresco 1kg",
    price: 18900,
    category: "Carnes",
    image: "🍗",
    rating: 4.4,
    reviews: 92,
    inStock: true,
    fastDelivery: true,
    description: "Pollo fresco de excelente calidad, perfecto para preparar sancocho costeño.",
  },
]

const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export default function BarrioConectaApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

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

  const renderHeader = () => (
    <div className="sticky top-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              BarrioConecta
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {[
              { icon: Home, label: "Inicio", screen: "home" },
              { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
              { icon: Tag, label: "Ofertas", screen: "offers" },
              { icon: User, label: "Mi Cuenta", screen: "account" },
            ].map(({ icon: Icon, label, screen }) => (
              <button
                key={screen}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  currentScreen === screen
                    ? "bg-green-100 text-green-700 shadow-sm"
                    : "text-gray-600 hover:text-green-600 hover:bg-gray-50"
                }`}
                onClick={() => setCurrentScreen(screen as Screen)}
              >
                <Icon size={18} />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Buscar productos..."
                className="pl-10 w-64 bg-gray-50 border-0 focus:bg-white transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setCurrentScreen("search")}
              />
            </div>

            <Button
              variant="outline"
              size="icon"
              className="relative hover:bg-green-50 hover:border-green-200 bg-transparent"
              onClick={() => setCurrentScreen("cart")}
            >
              <ShoppingCart size={18} />
              {getTotalItems() > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs bg-red-500 hover:bg-red-600">
                  {getTotalItems()}
                </Badge>
              )}
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="relative hover:bg-blue-50 hover:border-blue-200 bg-transparent"
            >
              <Bell size={18} />
              <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs bg-blue-500">3</Badge>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderHomeScreen = () => (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
      {/* Hero Banner */}
      <Card className="overflow-hidden bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 text-white">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">Nuevo en 2025</span>
              </div>
              <h1 className="text-4xl font-bold">¡Bienvenido a tu tienda del barrio digital!</h1>
              <p className="text-lg opacity-90">Productos frescos de Barranquilla directo a tu puerta en 30 minutos</p>
              <div className="flex items-center gap-4">
                <Button
                  size="lg"
                  className="bg-white text-green-600 hover:bg-gray-100"
                  onClick={() => setCurrentScreen("catalog")}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Explorar Ahora
                </Button>
                <div className="flex items-center gap-2 text-sm">
                  <Timer className="w-4 h-4" />
                  <span>Entrega en 30 min</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block text-8xl opacity-20">🏪</div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Truck, label: "Entrega Rápida", value: "30 min", color: "text-green-600" },
          { icon: Shield, label: "Productos Frescos", value: "100%", color: "text-blue-600" },
          { icon: Percent, label: "Descuentos", value: "Hasta 40%", color: "text-red-600" },
          { icon: Headphones, label: "Soporte 24/7", value: "Siempre", color: "text-purple-600" },
        ].map((stat, index) => (
          <Card key={index} className="text-center hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
              <div className="font-bold text-lg">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Store className="w-6 h-6 text-green-600" />
          Categorías Populares
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
              onClick={() => {
                setSelectedCategory(category.name)
                setCurrentScreen("catalog")
              }}
            >
              <CardContent className="p-4 text-center">
                <div
                  className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center text-2xl ${category.color}`}
                >
                  {category.icon}
                </div>
                <div className="font-medium text-sm">{category.name}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-green-600" />
            Productos Destacados
          </h2>
          <Button
            variant="outline"
            onClick={() => setCurrentScreen("catalog")}
            className="hover:bg-green-50 hover:border-green-200"
          >
            Ver todos
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sampleProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Special Offers */}
      <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Gift className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-bold text-red-700">Ofertas Especiales</h3>
              </div>
              <p className="text-red-600">Descuentos exclusivos para Barranquilla</p>
            </div>
            <Button className="bg-red-600 hover:bg-red-700" onClick={() => setCurrentScreen("offers")}>
              Ver Ofertas
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
      <div className="relative">
        <div
          className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-6xl cursor-pointer"
          onClick={() => setCurrentScreen("product")}
        >
          {product.image}
        </div>
        {product.discount && (
          <Badge className="absolute top-2 right-2 bg-red-500 hover:bg-red-600">-{product.discount}%</Badge>
        )}
        {product.fastDelivery && (
          <Badge className="absolute top-2 left-2 bg-green-500 hover:bg-green-600">
            <Zap className="w-3 h-3 mr-1" />
            Rápido
          </Badge>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-12 bg-white/80 hover:bg-white"
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(product.id)
          }}
        >
          <Heart
            className={`w-4 h-4 ${favorites.includes(product.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
          />
        </Button>
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-green-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500">{product.category}</p>
        </div>

        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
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
            {product.inStock ? "Disponible" : "Agotado"}
          </span>
        </div>

        <Button
          className="w-full bg-green-600 hover:bg-green-700 transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            addToCart(product)
          }}
          disabled={!product.inStock}
        >
          <Plus className="w-4 h-4 mr-2" />
          Agregar al carrito
        </Button>
      </CardContent>
    </Card>
  )

  const renderCatalogScreen = () => (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters Sidebar */}
        <div className="lg:w-64 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filtros
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Categorías</h4>
                <div className="space-y-2">
                  <Button
                    variant={selectedCategory === null ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedCategory(null)}
                  >
                    Todas las categorías
                  </Button>
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.name ? "default" : "ghost"}
                      className="w-full justify-start"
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

        {/* Products Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">{selectedCategory || "Todos los productos"}</h1>
            <div className="text-sm text-gray-500">{filteredProducts.length} productos encontrados</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderCartScreen = () => (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <ShoppingCart className="w-6 h-6" />
        Mi Carrito ({getTotalItems()} productos)
      </h1>

      {cartItems.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold mb-2">Tu carrito está vacío</h3>
            <p className="text-gray-600 mb-4">Agrega algunos productos para comenzar</p>
            <Button onClick={() => setCurrentScreen("catalog")}>Explorar productos</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                      {item.image}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-600">{item.category}</p>
                      <p className="font-bold text-green-600">${formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button variant="outline" size="icon" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Resumen del pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${formatPrice(getTotalPrice())}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Envío:</span>
                    <span className="text-green-600">Gratis</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${formatPrice(getTotalPrice())}</span>
                  </div>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => setCurrentScreen("checkout")}>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Proceder al pago
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <Truck className="w-4 h-4" />
                  <span>Entrega gratis en Barranquilla</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-blue-600 mt-1">
                  <Timer className="w-4 h-4" />
                  <span>Entrega en 30-45 minutos</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return renderHomeScreen()
      case "catalog":
      case "search":
        return renderCatalogScreen()
      case "cart":
        return renderCartScreen()
      case "offers":
        return (
          <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Tag className="w-6 h-6 text-red-600" />
              Ofertas Especiales
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sampleProducts
                .filter((p) => p.discount)
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </div>
        )
      case "account":
        return (
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="flex items-center gap-4 mb-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
              <Avatar className="w-20 h-20">
                <AvatarImage src="/placeholder-avatar.jpg" />
                <AvatarFallback className="text-xl">JP</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">Juan Pérez</h1>
                <p className="text-gray-600">juan.perez@email.com</p>
                <p className="text-sm text-gray-500">Miembro desde enero 2025</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Clock, title: "Historial de compras", desc: "Ver pedidos anteriores" },
                { icon: Heart, title: "Lista de favoritos", desc: "Productos guardados" },
                { icon: Package, title: "Seguir pedidos", desc: "Estado de entregas" },
                { icon: HelpCircle, title: "Ayuda y soporte", desc: "Contactar equipo" },
              ].map((item, index) => (
                <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.title}</h3>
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
      default:
        return renderHomeScreen()
    }
  }

  const renderFooter = () => (
    <footer className="bg-gray-900 text-white pt-12 pb-6 mt-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-400">BarrioConecta</h3>
            <p className="text-gray-300 mb-4">
              Tu tienda de barrio digital en Barranquilla. Entrega rápida de productos frescos y de calidad.
            </p>
            <div className="flex items-center gap-2 text-gray-300">
              <Store className="w-5 h-5 text-green-400" />
              <span>Desde 2025</span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-400" />
                <address className="not-italic">
                  Calle 84 #42-151, Barrio El Prado
                  <br />
                  Barranquilla, Atlántico
                </address>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-green-400" />
                <span>+57 605 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-green-400" />
                <span>contacto@barrioconecta.co</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Trabaja con Nosotros
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Síguenos</h3>
            <div className="flex gap-4 mb-4">
              <a href="#" className="bg-gray-700 hover:bg-green-600 transition-colors p-2 rounded-full">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-green-600 transition-colors p-2 rounded-full">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427a4.902 4.902 0 011.772 1.772 4.902 4.902 0 011.153 1.772c.636.247 1.363.416 2.427.465 1.067.048 1.407.06 4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.636-.247-1.363-.416-2.427-.465-1.067-.048-1.407-.06-4.123-.06h-.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-green-600 transition-colors p-2 rounded-full">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-green-600 transition-colors p-2 rounded-full">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </a>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <h4 className="font-medium text-green-400 mb-2">Horario de Atención</h4>
              <p className="text-sm text-gray-300">Lunes a Sábado: 7:00 AM - 9:00 PM</p>
              <p className="text-sm text-gray-300">Domingos: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 BarrioConecta. Todos los derechos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <img src="/placeholder.svg?height=30&width=50" alt="PSE" className="h-8" />
              <img src="/placeholder.svg?height=30&width=50" alt="Nequi" className="h-8" />
              <img src="/placeholder.svg?height=30&width=50" alt="Visa" className="h-8" />
              <img src="/placeholder.svg?height=30&width=50" alt="Mastercard" className="h-8" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {renderHeader()}
      <main className="pb-20 md:pb-0">{renderScreen()}</main>
      {renderFooter()}

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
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
              className={`flex flex-col items-center py-2 px-3 relative ${
                currentScreen === screen ? "text-green-600" : "text-gray-500"
              }`}
              onClick={() => setCurrentScreen(screen as Screen)}
            >
              <Icon size={20} />
              <span className="text-xs mt-1">{label}</span>
              {badge && badge > 0 && (
                <Badge className="absolute -top-1 right-1 w-5 h-5 p-0 text-xs bg-red-500">{badge}</Badge>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
