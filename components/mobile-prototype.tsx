"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  ShoppingBag,
  Tag,
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  ArrowLeft,
  Heart,
  Share2,
  Plus,
  Minus,
  Star,
  Truck,
  MapPin,
  Filter,
  ChevronDown,
  ChevronUp,
  Send,
  Phone,
  MessageSquare,
  HelpCircle,
  ChevronRight,
  Clock,
  List,
  Package,
  Bell,
} from "lucide-react"

type Screen = "home" | "catalog" | "offers" | "cart" | "account" | "search" | "product" | "contact" | "navigation"

export default function MobilePrototype() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartItems, setCartItems] = useState(2)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const [contactTab, setContactTab] = useState("contacto")

  const addToCart = () => {
    setCartItems(cartItems + quantity)
    setCurrentScreen("cart")
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen />
      case "catalog":
        return <CatalogScreen />
      case "offers":
        return <OffersScreen />
      case "cart":
        return <CartScreen />
      case "account":
        return <AccountScreen />
      case "search":
        return <SearchScreen />
      case "product":
        return <ProductScreen />
      case "contact":
        return <ContactScreen />
      case "navigation":
        return <NavigationScreen />
      default:
        return <HomeScreen />
    }
  }

  const HomeScreen = () => (
    <div className="overflow-y-auto h-[calc(100%-132px)] p-4">
      {/* Banner */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg h-32 mb-4 flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-lg font-bold">¡Ofertas del día!</h2>
          <p className="text-sm">Hasta 30% de descuento</p>
        </div>
      </div>

      {/* Categorías */}
      <div className="mb-4">
        <h2 className="text-sm font-semibold mb-2">Categorías</h2>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="h-20 flex flex-col items-center justify-center"
            onClick={() => setCurrentScreen("catalog")}
          >
            <div className="w-8 h-8 bg-orange-100 rounded-full mb-1 flex items-center justify-center">🛒</div>
            Abarrotes
          </Button>
          <Button
            variant="outline"
            className="h-20 flex flex-col items-center justify-center"
            onClick={() => setCurrentScreen("catalog")}
          >
            <div className="w-8 h-8 bg-yellow-100 rounded-full mb-1 flex items-center justify-center">🍞</div>
            Panadería
          </Button>
          <Button
            variant="outline"
            className="h-20 flex flex-col items-center justify-center"
            onClick={() => setCurrentScreen("catalog")}
          >
            <div className="w-8 h-8 bg-blue-100 rounded-full mb-1 flex items-center justify-center">🧽</div>
            Limpieza
          </Button>
          <Button
            variant="outline"
            className="h-20 flex flex-col items-center justify-center"
            onClick={() => setCurrentScreen("catalog")}
          >
            <div className="w-8 h-8 bg-red-100 rounded-full mb-1 flex items-center justify-center">🥤</div>
            Bebidas
          </Button>
        </div>
      </div>

      {/* Productos Populares */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-sm font-semibold">Productos Populares</h2>
          <Button variant="ghost" size="sm" onClick={() => setCurrentScreen("catalog")}>
            Ver todos
          </Button>
        </div>
        <div className="flex overflow-x-auto gap-3 pb-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="border rounded-md p-2 min-w-[120px] h-36 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("product")}
            >
              <div className="w-16 h-16 bg-gray-200 rounded mb-2 flex items-center justify-center">🍚</div>
              <div className="text-xs font-medium text-center">Arroz Premium</div>
              <div className="text-xs text-green-600 font-bold">$3.990</div>
            </div>
          ))}
        </div>
      </div>

      {/* Ofertas */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-sm font-semibold">Ofertas del Día</h2>
          <Button variant="ghost" size="sm" onClick={() => setCurrentScreen("offers")}>
            Ver todas
          </Button>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-600 font-bold">¡30% OFF!</div>
            <div className="text-sm text-red-500">En productos seleccionados</div>
          </div>
        </div>
      </div>
    </div>
  )

  const CatalogScreen = () => (
    <div className="overflow-y-auto h-[calc(100%-132px)] p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Catálogo</h2>
        <Button variant="outline" size="sm" onClick={() => setCurrentScreen("search")}>
          <Search size={16} className="mr-1" />
          Buscar
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="border rounded-lg p-3 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setCurrentScreen("product")}
          >
            <div className="w-full h-24 bg-gray-200 rounded mb-2 flex items-center justify-center">🍚</div>
            <div className="text-sm font-medium mb-1">Arroz Premium {item}kg</div>
            <div className="text-xs text-gray-500 mb-1">Marca Premium</div>
            <div className="text-sm font-bold text-green-600">${(3990 * item).toLocaleString()}</div>
            <Button
              size="sm"
              className="w-full mt-2"
              onClick={(e) => {
                e.stopPropagation()
                addToCart()
              }}
            >
              <Plus size={14} className="mr-1" />
              Agregar
            </Button>
          </div>
        ))}
      </div>
    </div>
  )

  const SearchScreen = () => (
    <div className="h-[calc(100%-132px)]">
      {/* Búsqueda */}
      <div className="p-3 border-b">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input placeholder="Buscar productos..." className="pl-10" />
        </div>
      </div>

      {/* Filtros */}
      <div className="border-b">
        <div
          className="flex justify-between items-center p-3 cursor-pointer"
          onClick={() => setFiltersExpanded(!filtersExpanded)}
        >
          <div className="flex items-center gap-2">
            <Filter size={16} />
            <span className="text-sm font-medium">Filtros</span>
          </div>
          {filtersExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>

        {filtersExpanded && (
          <div className="p-3 pt-0 border-t">
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Categoría</label>
                <div className="mt-1 space-y-1">
                  {["Abarrotes", "Panadería", "Limpieza", "Bebidas"].map((cat) => (
                    <label key={cat} className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Limpiar
                </Button>
                <Button size="sm" className="flex-1">
                  Aplicar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resultados */}
      <div className="overflow-y-auto p-3">
        <div className="text-xs text-gray-500 mb-2">12 resultados encontrados</div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex border rounded-md p-3 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("product")}
            >
              <div className="w-16 h-16 bg-gray-200 rounded-md mr-3 flex items-center justify-center">🍚</div>
              <div className="flex-1">
                <div className="font-medium text-sm mb-1">Arroz Premium {item}kg</div>
                <div className="text-xs text-gray-500 mb-1">Marca Premium</div>
                <div className="font-bold text-sm text-green-600">${(3990 * item).toLocaleString()}</div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation()
                  addToCart()
                }}
              >
                <Plus size={16} />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const ProductScreen = () => (
    <div className="h-[calc(100%-132px)]">
      {/* Header */}
      <div className="flex justify-between items-center p-3 border-b">
        <Button variant="ghost" size="icon" onClick={() => setCurrentScreen("catalog")}>
          <ArrowLeft size={20} />
        </Button>
        <div className="text-base font-medium">Producto</div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={() => setIsFavorite(!isFavorite)}>
            <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : ""} />
          </Button>
          <Button variant="ghost" size="icon">
            <Share2 size={20} />
          </Button>
        </div>
      </div>

      <div className="overflow-y-auto h-[calc(100%-60px)] p-4">
        {/* Imagen */}
        <div className="bg-gray-100 rounded-lg h-48 mb-4 flex items-center justify-center">
          <div className="text-6xl">🍚</div>
        </div>

        {/* Información */}
        <div className="mb-4">
          <h1 className="text-lg font-bold mb-2">Arroz Premium Grano Largo 1kg</h1>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl font-bold text-green-600">$3.990</span>
            <span className="text-sm text-gray-500 line-through">$4.590</span>
            <Badge variant="destructive" className="text-xs">
              -13%
            </Badge>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Arroz de grano largo premium, ideal para acompañar cualquier comida. Producto de alta calidad con excelente
            textura y sabor.
          </p>
        </div>

        {/* Disponibilidad */}
        <div className="mb-4">
          <h3 className="font-semibold text-sm mb-2">Disponibilidad y Entrega</h3>
          <div className="bg-green-50 border border-green-200 rounded-md p-3 mb-2">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-green-700">Disponible</span>
            </div>
            <div className="text-xs text-green-600">15 unidades en stock</div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 p-2 border rounded-md">
              <Truck size={16} className="text-blue-600" />
              <div className="flex-1">
                <div className="text-sm font-medium">Delivery</div>
                <div className="text-xs text-gray-500">30-45 min</div>
              </div>
              <span className="text-xs text-green-600 font-medium">Gratis</span>
            </div>
            <div className="flex items-center gap-2 p-2 border rounded-md">
              <MapPin size={16} className="text-green-600" />
              <div className="flex-1">
                <div className="text-sm font-medium">Retiro en tienda</div>
                <div className="text-xs text-gray-500">15 min</div>
              </div>
              <span className="text-xs text-green-600 font-medium">Gratis</span>
            </div>
          </div>
        </div>

        {/* Cantidad */}
        <div className="mb-4">
          <h3 className="font-semibold text-sm mb-2">Cantidad</h3>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              <Minus size={16} />
            </Button>
            <div className="border rounded-md px-4 py-2 min-w-[60px] text-center">{quantity}</div>
            <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
              <Plus size={16} />
            </Button>
          </div>
        </div>

        {/* Reseñas */}
        <div className="mb-4">
          <div className="flex items-center justify-between p-3 border rounded-md">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
                <Star size={14} className="text-gray-300" />
              </div>
              <span className="text-sm">4.2 (24 reseñas)</span>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* Botones fijos */}
      <div className="absolute bottom-[60px] left-0 right-0 bg-white border-t p-3">
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1">
            <Heart size={16} className="mr-2" />
            Guardar
          </Button>
          <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={addToCart}>
            <ShoppingCart size={16} className="mr-2" />
            Agregar al carrito
          </Button>
        </div>
        <div className="text-xs text-center text-gray-500 mt-2">Total: ${(3990 * quantity).toLocaleString()}</div>
      </div>
    </div>
  )

  const CartScreen = () => (
    <div className="overflow-y-auto h-[calc(100%-132px)] p-4">
      <h2 className="text-lg font-semibold mb-4">Mi Carrito ({cartItems} productos)</h2>

      <div className="space-y-3 mb-6">
        {[1, 2].map((item) => (
          <div key={item} className="flex items-center gap-3 p-3 border rounded-lg">
            <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">🍚</div>
            <div className="flex-1">
              <div className="font-medium text-sm">Arroz Premium {item}kg</div>
              <div className="text-xs text-gray-500">Marca Premium</div>
              <div className="font-bold text-sm text-green-600">${(3990 * item).toLocaleString()}</div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Minus size={14} />
              </Button>
              <span className="text-sm font-medium">{item}</span>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Plus size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span>$11.970</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Delivery:</span>
            <span className="text-green-600">Gratis</span>
          </div>
          <div className="flex justify-between font-bold">
            <span>Total:</span>
            <span>$11.970</span>
          </div>
        </div>

        <Button className="w-full h-12 bg-green-600 hover:bg-green-700">Proceder al pago</Button>
      </div>
    </div>
  )

  const OffersScreen = () => (
    <div className="overflow-y-auto h-[calc(100%-132px)] p-4">
      <h2 className="text-lg font-semibold mb-4">Ofertas Especiales</h2>

      <div className="grid grid-cols-2 gap-3">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="border rounded-lg p-3 cursor-pointer hover:shadow-md transition-shadow relative"
            onClick={() => setCurrentScreen("product")}
          >
            <Badge className="absolute top-2 right-2 bg-red-500">-{item * 10}%</Badge>
            <div className="w-full h-24 bg-gray-200 rounded mb-2 flex items-center justify-center">🍚</div>
            <div className="text-sm font-medium mb-1">Arroz Premium {item}kg</div>
            <div className="text-xs text-gray-500 mb-1">Marca Premium</div>
            <div className="flex items-center gap-1 mb-2">
              <span className="text-sm font-bold text-green-600">${(3990 * item * (1 - item * 0.1)).toFixed(0)}</span>
              <span className="text-xs text-gray-400 line-through">${(3990 * item).toLocaleString()}</span>
            </div>
            <Button
              size="sm"
              className="w-full"
              onClick={(e) => {
                e.stopPropagation()
                addToCart()
              }}
            >
              <Plus size={14} className="mr-1" />
              Agregar
            </Button>
          </div>
        ))}
      </div>
    </div>
  )

  const AccountScreen = () => (
    <div className="overflow-y-auto h-[calc(100%-132px)] p-4">
      <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 rounded-lg">
        <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center">👤</div>
        <div>
          <div className="font-semibold">Juan Pérez</div>
          <div className="text-sm text-gray-600">juan.perez@email.com</div>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          variant="outline"
          className="w-full justify-between h-12"
          onClick={() => setCurrentScreen("navigation")}
        >
          <div className="flex items-center gap-2">
            <Clock size={18} />
            <span>Historial de compras</span>
          </div>
          <ChevronRight size={16} />
        </Button>

        <Button
          variant="outline"
          className="w-full justify-between h-12"
          onClick={() => setCurrentScreen("navigation")}
        >
          <div className="flex items-center gap-2">
            <List size={18} />
            <span>Mis listas</span>
          </div>
          <ChevronRight size={16} />
        </Button>

        <Button
          variant="outline"
          className="w-full justify-between h-12"
          onClick={() => setCurrentScreen("navigation")}
        >
          <div className="flex items-center gap-2">
            <Package size={18} />
            <span>Estado del pedido</span>
          </div>
          <ChevronRight size={16} />
        </Button>

        <Button variant="outline" className="w-full justify-between h-12" onClick={() => setCurrentScreen("contact")}>
          <div className="flex items-center gap-2">
            <HelpCircle size={18} />
            <span>Ayuda y soporte</span>
          </div>
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  )

  const NavigationScreen = () => (
    <div className="overflow-y-auto h-[calc(100%-132px)] p-4">
      <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 rounded-lg">
        <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">👤</div>
        <div>
          <div className="font-semibold">Hola, Juan</div>
          <div className="text-sm text-gray-600">Bienvenido de vuelta</div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-sm font-semibold mb-3 text-gray-700">Accesos Rápidos</h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock size={20} className="text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-sm">Historial de compras</div>
                <div className="text-xs text-gray-500">Ver compras anteriores</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <List size={20} className="text-green-600" />
              </div>
              <div>
                <div className="font-medium text-sm">Mis listas</div>
                <div className="text-xs text-gray-500">Listas de compras guardadas</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Package size={20} className="text-orange-600" />
              </div>
              <div>
                <div className="font-medium text-sm">Estado del pedido</div>
                <div className="text-xs text-gray-500">Seguir pedidos activos</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <ChevronRight size={16} className="text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-sm font-semibold mb-3 text-gray-700">Mi Cuenta</h2>
        <div className="space-y-2">
          {["Mi perfil", "Direcciones", "Métodos de pago", "Configuración"].map((item) => (
            <div key={item} className="flex items-center justify-between p-3 border rounded-md">
              <span className="text-sm">{item}</span>
              <ChevronRight size={14} className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const ContactScreen = () => (
    <div className="h-[calc(100%-132px)]">
      {/* Header */}
      <div className="flex items-center gap-2 p-3 border-b">
        <Button variant="ghost" size="icon" onClick={() => setCurrentScreen("account")}>
          <ArrowLeft size={20} />
        </Button>
        <div className="text-base font-medium">Ayuda y Contacto</div>
      </div>

      {/* Tabs */}
      <div className="flex border-b">
        <button
          className={`flex-1 py-3 text-sm font-medium ${
            contactTab === "contacto" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
          }`}
          onClick={() => setContactTab("contacto")}
        >
          Contacto
        </button>
        <button
          className={`flex-1 py-3 text-sm font-medium ${
            contactTab === "ayuda" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
          }`}
          onClick={() => setContactTab("ayuda")}
        >
          Ayuda
        </button>
      </div>

      <div className="overflow-y-auto h-[calc(100%-120px)] p-4">
        {contactTab === "contacto" ? (
          <>
            <h2 className="text-lg font-semibold mb-4">Contáctanos</h2>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-1">Nombre</label>
                <Input placeholder="Ingresa tu nombre completo" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Correo electrónico</label>
                <Input placeholder="ejemplo@correo.com" type="email" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Mensaje</label>
                <textarea
                  className="w-full p-3 border rounded-md h-24 resize-none"
                  placeholder="Escribe tu mensaje aquí..."
                />
              </div>
              <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700">
                <Send size={18} className="mr-2" />
                Enviar mensaje
              </Button>
            </div>

            <h3 className="text-sm font-semibold mb-3">Otros métodos de contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border rounded-md">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Phone size={20} className="text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Llamar</div>
                  <div className="text-xs text-gray-500">Lun-Vie: 9:00 - 18:00</div>
                </div>
                <Button variant="ghost" size="sm">
                  Llamar
                </Button>
              </div>

              <div className="flex items-center gap-3 p-3 border rounded-md">
                <div className="bg-green-100 p-2 rounded-full">
                  <MessageSquare size={20} className="text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Chat</div>
                  <div className="text-xs text-gray-500">Disponible 24/7</div>
                </div>
                <Button variant="ghost" size="sm">
                  Iniciar
                </Button>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-lg font-semibold mb-4">Centro de Ayuda</h2>

            <div className="relative mb-4">
              <HelpCircle size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input placeholder="Buscar ayuda..." className="pl-10" />
            </div>

            <h3 className="text-sm font-semibold mb-3">Preguntas Frecuentes</h3>
            <div className="space-y-2 mb-4">
              {["¿Cómo realizar un pedido?", "Métodos de pago", "Tiempos de entrega", "Política de devoluciones"].map(
                (question) => (
                  <div key={question} className="flex items-center justify-between p-3 border rounded-md">
                    <div className="text-sm">{question}</div>
                    <ChevronRight size={16} className="text-gray-400" />
                  </div>
                ),
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <h3 className="text-sm font-semibold mb-2">¿No encuentras lo que buscas?</h3>
              <p className="text-xs text-gray-600 mb-3">Nuestro equipo de soporte está listo para ayudarte.</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">Contactar soporte</Button>
            </div>
          </>
        )}
      </div>
    </div>
  )

  return (
    <div className="border-2 border-gray-300 rounded-xl w-[320px] h-[640px] overflow-hidden bg-white relative mx-auto shadow-lg">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 border-b border-gray-200 p-3">
        <div className="flex justify-between items-center">
          <div className="text-lg font-bold text-green-600">BarrioConecta</div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Bell size={16} />
              <Badge className="absolute -top-1 -right-1 w-4 h-4 p-0 text-xs bg-red-500">3</Badge>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setCurrentScreen("search")}>
              <Search size={16} />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-[60px] left-0 right-0 bottom-0 bg-white z-50 overflow-y-auto">
          <div className="p-4">
            <h3 className="font-bold text-sm mb-3 text-gray-500">MENÚ PRINCIPAL</h3>
            {[
              { icon: Home, label: "Inicio", screen: "home" },
              { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
              { icon: Tag, label: "Ofertas", screen: "offers" },
              { icon: ShoppingCart, label: "Carrito", screen: "cart" },
              { icon: User, label: "Mi Cuenta", screen: "account" },
            ].map(({ icon: Icon, label, screen }) => (
              <div
                key={screen}
                className="flex items-center gap-3 p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md cursor-pointer"
                onClick={() => {
                  setCurrentScreen(screen as Screen)
                  setMobileMenuOpen(false)
                }}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contenido principal */}
      {!mobileMenuOpen && renderScreen()}

      {/* Navegación inferior */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 px-4">
        {[
          { icon: Home, label: "Inicio", screen: "home" },
          { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
          { icon: Tag, label: "Ofertas", screen: "offers" },
          { icon: ShoppingCart, label: "Carrito", screen: "cart", badge: cartItems },
          { icon: User, label: "Cuenta", screen: "account" },
        ].map(({ icon: Icon, label, screen, badge }) => (
          <button
            key={screen}
            className={`flex flex-col items-center relative ${
              currentScreen === screen ? "text-green-600" : "text-gray-500"
            }`}
            onClick={() => setCurrentScreen(screen as Screen)}
          >
            <Icon size={20} />
            <span className="text-xs mt-1">{label}</span>
            {badge && badge > 0 && (
              <Badge className="absolute -top-1 right-0 w-4 h-4 p-0 text-xs bg-red-500">{badge}</Badge>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
