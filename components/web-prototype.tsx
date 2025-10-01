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
  Heart,
  Star,
  Plus,
  Minus,
  Truck,
  MapPin,
  Filter,
  Send,
  Phone,
  MessageSquare,
  Mail,
  HelpCircle,
  ChevronRight,
  Bell,
} from "lucide-react"

type Screen = "home" | "catalog" | "offers" | "cart" | "account" | "search" | "product" | "contact"

export default function WebPrototype() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [cartItems, setCartItems] = useState(2)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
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
      default:
        return <HomeScreen />
    }
  }

  const HomeScreen = () => (
    <div className="grid grid-cols-12 gap-6 p-6">
      {/* Banner principal */}
      <div className="col-span-12">
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg h-64 flex items-center justify-center text-white">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">¡Bienvenido a BarrioConecta!</h1>
            <p className="text-lg">Tu tienda de barrio digital</p>
            <Button className="mt-4 bg-white text-green-600 hover:bg-gray-100">Explorar productos</Button>
          </div>
        </div>
      </div>

      {/* Categorías */}
      <div className="col-span-12">
        <h2 className="text-2xl font-bold mb-4">Categorías Populares</h2>
        <div className="grid grid-cols-4 gap-4">
          {[
            { name: "Abarrotes", emoji: "🛒", color: "orange" },
            { name: "Panadería", emoji: "🍞", color: "yellow" },
            { name: "Limpieza", emoji: "🧽", color: "blue" },
            { name: "Bebidas", emoji: "🥤", color: "red" },
          ].map((category) => (
            <Button
              key={category.name}
              variant="outline"
              className="h-32 flex flex-col items-center justify-center hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("catalog")}
            >
              <div
                className={`w-16 h-16 bg-${category.color}-100 rounded-full mb-2 flex items-center justify-center text-2xl`}
              >
                {category.emoji}
              </div>
              <span className="font-medium">{category.name}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Productos populares */}
      <div className="col-span-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Productos Populares</h2>
          <Button variant="ghost" onClick={() => setCurrentScreen("catalog")}>
            Ver todos
          </Button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="border rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("product")}
            >
              <div className="w-full h-32 bg-gray-200 rounded mb-3 flex items-center justify-center text-3xl">🍚</div>
              <div className="font-medium mb-1">Arroz Premium {item}kg</div>
              <div className="text-sm text-gray-500 mb-2">Marca Premium</div>
              <div className="font-bold text-green-600 mb-3">${(3990 * item).toLocaleString()}</div>
              <Button
                size="sm"
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation()
                  addToCart()
                }}
              >
                <Plus size={16} className="mr-1" />
                Agregar
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Ofertas del día */}
      <div className="col-span-4">
        <h2 className="text-2xl font-bold mb-4">Ofertas del Día</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="border rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow relative"
              onClick={() => setCurrentScreen("product")}
            >
              <Badge className="absolute top-2 right-2 bg-red-500">-{item * 15}%</Badge>
              <div className="flex gap-3">
                <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">🍚</div>
                <div className="flex-1">
                  <div className="font-medium text-sm">Producto {item}</div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-green-600">${(2990 * item).toLocaleString()}</span>
                    <span className="text-xs text-gray-400 line-through">${(3990 * item).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const CatalogScreen = () => (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Catálogo de Productos</h1>
        <div className="flex gap-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input placeholder="Buscar productos..." className="pl-10 w-80" />
          </div>
          <Button variant="outline" onClick={() => setCurrentScreen("search")}>
            <Filter size={16} className="mr-2" />
            Filtros
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
          <div
            key={item}
            className="border rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setCurrentScreen("product")}
          >
            <div className="w-full h-32 bg-gray-200 rounded mb-3 flex items-center justify-center text-2xl">🍚</div>
            <div className="font-medium mb-1">Arroz Premium {item}kg</div>
            <div className="text-sm text-gray-500 mb-2">Marca Premium</div>
            <div className="font-bold text-green-600 mb-3">${(3990 * item).toLocaleString()}</div>
            <Button
              size="sm"
              className="w-full"
              onClick={(e) => {
                e.stopPropagation()
                addToCart()
              }}
            >
              <Plus size={16} className="mr-1" />
              Agregar
            </Button>
          </div>
        ))}
      </div>
    </div>
  )

  const ProductScreen = () => (
    <div className="grid grid-cols-12 gap-6 p-6">
      {/* Imagen del producto */}
      <div className="col-span-6">
        <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center text-8xl">🍚</div>
      </div>

      {/* Información del producto */}
      <div className="col-span-6">
        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Arroz Premium Grano Largo 1kg</h1>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl font-bold text-green-600">$3.990</span>
              <span className="text-lg text-gray-500 line-through">$4.590</span>
              <Badge variant="destructive">-13%</Badge>
            </div>
            <p className="text-gray-600 mb-6">
              Arroz de grano largo premium, ideal para acompañar cualquier comida. Producto de alta calidad con
              excelente textura y sabor.
            </p>
          </div>

          {/* Disponibilidad */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="font-medium text-green-700">Disponible</span>
            </div>
            <div className="text-sm text-green-600">15 unidades en stock</div>
          </div>

          {/* Métodos de entrega */}
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <Truck size={20} className="text-blue-600" />
              <div className="flex-1">
                <div className="font-medium">Delivery</div>
                <div className="text-sm text-gray-500">Entrega en 30-45 min</div>
              </div>
              <span className="text-green-600 font-medium">Gratis</span>
            </div>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <MapPin size={20} className="text-green-600" />
              <div className="flex-1">
                <div className="font-medium">Retiro en tienda</div>
                <div className="text-sm text-gray-500">Disponible en 15 min</div>
              </div>
              <span className="text-green-600 font-medium">Gratis</span>
            </div>
          </div>

          {/* Cantidad y botones */}
          <div className="space-y-4">
            <div>
              <label className="block font-medium mb-2">Cantidad</label>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus size={16} />
                </Button>
                <div className="border rounded-md px-4 py-2 min-w-[80px] text-center">{quantity}</div>
                <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
                  <Plus size={16} />
                </Button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setIsFavorite(!isFavorite)}>
                <Heart size={20} className={`mr-2 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                Guardar
              </Button>
              <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={addToCart}>
                <ShoppingCart size={20} className="mr-2" />
                Agregar al carrito
              </Button>
            </div>

            <div className="text-center text-gray-600">Total: ${(3990 * quantity).toLocaleString()}</div>
          </div>

          {/* Reseñas */}
          <div className="border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4].map((star) => (
                    <Star key={star} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star size={16} className="text-gray-300" />
                </div>
                <span>4.2 (24 reseñas)</span>
              </div>
              <Button variant="ghost" size="sm">
                Ver todas
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const CartScreen = () => (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Mi Carrito ({cartItems} productos)</h1>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <div className="space-y-4">
            {[1, 2].map((item) => (
              <div key={item} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center text-2xl">🍚</div>
                <div className="flex-1">
                  <div className="font-medium">Arroz Premium {item}kg</div>
                  <div className="text-sm text-gray-500">Marca Premium</div>
                  <div className="font-bold text-green-600">${(3990 * item).toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="icon">
                    <Minus size={16} />
                  </Button>
                  <span className="font-medium">{item}</span>
                  <Button variant="outline" size="icon">
                    <Plus size={16} />
                  </Button>
                </div>
                <Button variant="ghost" size="sm" className="text-red-500">
                  Eliminar
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-4">
          <div className="border rounded-lg p-6 sticky top-6">
            <h3 className="text-lg font-semibold mb-4">Resumen del pedido</h3>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>$11.970</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery:</span>
                <span className="text-green-600">Gratis</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>$11.970</span>
              </div>
            </div>
            <Button className="w-full h-12 bg-green-600 hover:bg-green-700">Proceder al pago</Button>
          </div>
        </div>
      </div>
    </div>
  )

  const OffersScreen = () => (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Ofertas Especiales</h1>

      <div className="grid grid-cols-5 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
          <div
            key={item}
            className="border rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow relative"
            onClick={() => setCurrentScreen("product")}
          >
            <Badge className="absolute top-2 right-2 bg-red-500">-{item * 10}%</Badge>
            <div className="w-full h-32 bg-gray-200 rounded mb-3 flex items-center justify-center text-2xl">🍚</div>
            <div className="font-medium mb-1">Arroz Premium {item}kg</div>
            <div className="text-sm text-gray-500 mb-2">Marca Premium</div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-bold text-green-600">${(3990 * item * (1 - item * 0.1)).toFixed(0)}</span>
              <span className="text-sm text-gray-400 line-through">${(3990 * item).toLocaleString()}</span>
            </div>
            <Button
              size="sm"
              className="w-full"
              onClick={(e) => {
                e.stopPropagation()
                addToCart()
              }}
            >
              <Plus size={16} className="mr-1" />
              Agregar
            </Button>
          </div>
        ))}
      </div>
    </div>
  )

  const SearchScreen = () => (
    <div className="p-6">
      <div className="flex gap-6">
        {/* Filtros laterales */}
        <div className="w-64 space-y-4">
          <h2 className="text-lg font-semibold">Filtros</h2>

          <div>
            <h3 className="font-medium mb-2">Categorías</h3>
            <div className="space-y-2">
              {["Abarrotes", "Panadería", "Limpieza", "Bebidas"].map((cat) => (
                <label key={cat} className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Precio</h3>
            <div className="space-y-2">
              {["Menos de $5.000", "$5.000 - $10.000", "$10.000 - $20.000", "Más de $20.000"].map((price) => (
                <label key={price} className="flex items-center gap-2">
                  <input type="radio" name="price" className="rounded-full" />
                  <span className="text-sm">{price}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Entrega</h3>
            <div className="space-y-2">
              {["Delivery", "Retiro en tienda"].map((delivery) => (
                <label key={delivery} className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">{delivery}</span>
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

        {/* Resultados */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-4">
            <div className="relative flex-1 max-w-md">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input placeholder="Buscar productos..." className="pl-10" />
            </div>
            <div className="text-sm text-gray-500">24 resultados encontrados</div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="border rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setCurrentScreen("product")}
              >
                <div className="w-full h-32 bg-gray-200 rounded mb-3 flex items-center justify-center text-2xl">🍚</div>
                <div className="font-medium mb-1">Arroz Premium {item}kg</div>
                <div className="text-sm text-gray-500 mb-2">Marca Premium</div>
                <div className="font-bold text-green-600 mb-3">${(3990 * item).toLocaleString()}</div>
                <Button
                  size="sm"
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation()
                    addToCart()
                  }}
                >
                  <Plus size={16} className="mr-1" />
                  Agregar
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const AccountScreen = () => (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8 p-6 bg-blue-50 rounded-lg">
        <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center text-2xl">👤</div>
        <div>
          <h1 className="text-2xl font-bold">Juan Pablo</h1>
          <p className="text-gray-600">juan.pablogmail.com</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Accesos Rápidos</h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShoppingBag size={24} className="text-blue-600" />
                </div>
                <div>
                  <div className="font-medium">Historial de compras</div>
                  <div className="text-sm text-gray-500">Ver compras anteriores</div>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Heart size={24} className="text-green-600" />
                </div>
                <div>
                  <div className="font-medium">Mis listas</div>
                  <div className="text-sm text-gray-500">Listas de compras guardadas</div>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Truck size={24} className="text-orange-600" />
                </div>
                <div>
                  <div className="font-medium">Estado del pedido</div>
                  <div className="text-sm text-gray-500">Seguir pedidos activos</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <ChevronRight size={20} className="text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Mi Cuenta</h2>

          <div className="space-y-3">
            {["Mi perfil", "Direcciones de entrega", "Métodos de pago", "Configuración", "Ayuda y soporte"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => item === "Ayuda y soporte" && setCurrentScreen("contact")}
                >
                  <span className="font-medium">{item}</span>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  )

  const ContactScreen = () => (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Ayuda y Contacto</h1>

      {/* Tabs */}
      <div className="flex border-b mb-6">
        <button
          className={`px-6 py-3 font-medium ${
            contactTab === "contacto" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
          }`}
          onClick={() => setContactTab("contacto")}
        >
          Contacto
        </button>
        <button
          className={`px-6 py-3 font-medium ${
            contactTab === "ayuda" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
          }`}
          onClick={() => setContactTab("ayuda")}
        >
          Centro de Ayuda
        </button>
      </div>

      {contactTab === "contacto" ? (
        <div className="grid grid-cols-2 gap-8">
          {/* Formulario */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Contáctanos</h2>
            <p className="text-gray-600 mb-6">
              Completa el formulario y nos pondremos en contacto contigo lo antes posible.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block font-medium mb-2">Nombre completo</label>
                <Input placeholder="Ingresa tu nombre completo" />
              </div>
              <div>
                <label className="block font-medium mb-2">Correo electrónico</label>
                <Input placeholder="ejemplo@correo.com" type="email" />
              </div>
              <div>
                <label className="block font-medium mb-2">Asunto</label>
                <select className="w-full p-3 border rounded-md">
                  <option>Selecciona un asunto</option>
                  <option>Problema con pedido</option>
                  <option>Consulta sobre producto</option>
                  <option>Sugerencia</option>
                  <option>Otro</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-2">Mensaje</label>
                <textarea
                  className="w-full p-3 border rounded-md h-32 resize-none"
                  placeholder="Escribe tu mensaje aquí..."
                />
              </div>
              <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700">
                <Send size={20} className="mr-2" />
                Enviar mensaje
              </Button>
            </div>
          </div>

          {/* Otros métodos */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Otros métodos de contacto</h2>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Phone size={24} className="text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">Teléfono</div>
                  <div className="text-sm text-gray-500">+56 9 1234 5678</div>
                  <div className="text-sm text-gray-500">Lun-Vie: 9:00 - 18:00</div>
                </div>
                <Button variant="outline">Llamar</Button>
              </div>

              <div className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="bg-green-100 p-3 rounded-full">
                  <MessageSquare size={24} className="text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">Chat en vivo</div>
                  <div className="text-sm text-gray-500">Disponible 24/7</div>
                </div>
                <Button variant="outline">Iniciar chat</Button>
              </div>

              <div className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="bg-purple-100 p-3 rounded-full">
                  <Mail size={24} className="text-purple-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">Email</div>
                  <div className="text-sm text-gray-500">ayuda@barrioconecta.com</div>
                </div>
                <Button variant="outline">Copiar</Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div>
          {/* Búsqueda */}
          <div className="relative mb-8">
            <HelpCircle size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input placeholder="Buscar en el centro de ayuda..." className="pl-10 text-lg h-12" />
          </div>

          <div className="grid grid-cols-2 gap-8">
            {/* Preguntas frecuentes */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Preguntas Frecuentes</h2>

              <div className="space-y-3">
                {[
                  "¿Cómo realizar un pedido?",
                  "¿Cuáles son los métodos de pago disponibles?",
                  "¿Cuánto tiempo tarda la entrega?",
                  "¿Cómo puedo cancelar mi pedido?",
                  "¿Tienen política de devoluciones?",
                  "¿Cómo contactar al repartidor?",
                ].map((question) => (
                  <div
                    key={question}
                    className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="font-medium">{question}</div>
                    <ChevronRight size={20} className="text-gray-400" />
                  </div>
                ))}
              </div>
            </div>

            {/* Categorías de ayuda */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Categorías de Ayuda</h2>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "Pedidos", icon: ShoppingCart, color: "blue" },
                  { name: "Entregas", icon: Truck, color: "green" },
                  { name: "Pagos", icon: User, color: "purple" },
                  { name: "Cuenta", icon: User, color: "orange" },
                ].map((category) => (
                  <div
                    key={category.name}
                    className="flex flex-col items-center justify-center p-6 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className={`bg-${category.color}-100 p-4 rounded-full mb-3`}>
                      <category.icon size={32} className={`text-${category.color}-600`} />
                    </div>
                    <div className="font-medium">{category.name}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold mb-2">¿No encuentras lo que buscas?</h3>
                <p className="text-gray-600 mb-4">
                  Nuestro equipo de soporte está listo para ayudarte con cualquier consulta.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Contactar soporte</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <div className="border-2 border-gray-300 rounded-xl w-full h-[800px] overflow-hidden bg-white shadow-lg">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 border-b border-gray-200 p-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-green-600">BarrioConecta</div>

          {/* Navegación principal */}
          <div className="flex gap-6">
            {[
              { icon: Home, label: "Inicio", screen: "home" },
              { icon: ShoppingBag, label: "Catálogo", screen: "catalog" },
              { icon: Tag, label: "Ofertas", screen: "offers" },
              { icon: User, label: "Mi Cuenta", screen: "account" },
            ].map(({ icon: Icon, label, screen }) => (
              <button
                key={screen}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                  currentScreen === screen ? "bg-green-100 text-green-700" : "text-gray-600 hover:text-green-600"
                }`}
                onClick={() => setCurrentScreen(screen as Screen)}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input placeholder="Buscar..." className="pl-10 w-64" onFocus={() => setCurrentScreen("search")} />
            </div>

            <Button variant="outline" size="icon" className="relative" onClick={() => setCurrentScreen("cart")}>
              <ShoppingCart size={20} />
              {cartItems > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs bg-red-500">{cartItems}</Badge>
              )}
            </Button>

            <Button variant="outline" size="icon">
              <Bell size={20} />
              <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs bg-red-500">3</Badge>
            </Button>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="overflow-y-auto h-[calc(100%-80px)]">{renderScreen()}</div>
    </div>
  )
}
