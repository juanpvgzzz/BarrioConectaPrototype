"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Heart,
  Share2,
  Plus,
  Minus,
  ShoppingCart,
  Star,
  Truck,
  MapPin,
  ChevronRight,
  Home,
  ShoppingBag,
  Tag,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProductViewWireframe() {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="font-sans flex justify-center">
      <div className="border-2 border-gray-300 rounded-xl w-[320px] h-[640px] overflow-hidden bg-white relative">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 border-b border-gray-200 p-3">
          <div className="flex justify-between items-center">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
              <ArrowLeft size={20} />
            </Button>
            <div className="text-base font-medium">Producto</div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : ""} />
              </Button>
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
                <Share2 size={20} />
              </Button>
            </div>
          </div>
        </div>

        {/* Contenido Principal */}
        <div className="overflow-y-auto h-[calc(100%-132px)] p-4">
          {/* Imagen del Producto */}
          <div className="border-2 border-dashed border-gray-400 rounded-lg h-48 mb-4 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 border border-gray-300 rounded-lg mx-auto mb-2"></div>
              <div className="text-xs text-gray-500">[Imagen producto]</div>
            </div>
          </div>

          {/* Información Básica del Producto */}
          <div className="mb-4">
            <div className="border-2 border-dashed border-gray-400 rounded-md p-3 mb-2">
              <div className="text-xs text-gray-500 mb-1">[Texto: Nombre del producto]</div>
              <div className="font-bold text-lg">Arroz Premium Grano Largo 1kg</div>
            </div>

            <div className="border-2 border-dashed border-gray-400 rounded-md p-3 mb-2">
              <div className="text-xs text-gray-500 mb-1">[Texto: Precio]</div>
              <div className="font-bold text-xl text-green-600">$3.990</div>
              <div className="text-sm text-gray-500 line-through">$4.590</div>
            </div>

            <div className="border-2 border-dashed border-gray-400 rounded-md p-3">
              <div className="text-xs text-gray-500 mb-1">[Texto: Descripción]</div>
              <div className="text-sm text-gray-700">
                Arroz de grano largo premium, ideal para acompañar cualquier comida. Producto de alta calidad con
                excelente textura y sabor.
              </div>
            </div>
          </div>

          {/* Disponibilidad y Entrega */}
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-2">Disponibilidad y Entrega</h3>

            <div className="border-2 border-dashed border-gray-400 rounded-md p-3 mb-2">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">[Estado: Disponible]</span>
              </div>
              <div className="text-xs text-gray-500">15 unidades en stock</div>
            </div>

            <div className="space-y-2">
              <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center gap-2">
                <Truck size={18} />
                <div className="flex-1">
                  <div className="text-sm font-medium">[Método: Delivery]</div>
                  <div className="text-xs text-gray-500">Entrega en 30-45 min</div>
                </div>
                <div className="text-xs text-green-600">Gratis</div>
              </div>

              <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center gap-2">
                <MapPin size={18} />
                <div className="flex-1">
                  <div className="text-sm font-medium">[Método: Retiro en tienda]</div>
                  <div className="text-xs text-gray-500">Disponible en 15 min</div>
                </div>
                <div className="text-xs text-green-600">Gratis</div>
              </div>
            </div>
          </div>

          {/* Selector de Cantidad */}
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-2">Cantidad</h3>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 rounded-md"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={20} />
              </Button>
              <div className="border-2 border-dashed border-gray-400 rounded-md px-4 py-2 min-w-[60px] text-center h-11 flex items-center justify-center">
                <span className="font-medium">{quantity}</span>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 rounded-md"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus size={20} />
              </Button>
            </div>
          </div>

          {/* Reseñas */}
          <div className="mb-4">
            <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex">
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  <Star size={16} className="text-gray-300" />
                </div>
                <span className="text-sm">4.2 (24 reseñas)</span>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
            <div className="text-xs text-gray-500 mt-1">[Botón: Ver reseñas]</div>
          </div>

          {/* Productos Relacionados */}
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-2">Productos Relacionados</h3>
            <div className="border-2 border-dashed border-gray-400 rounded-md h-24 flex items-center justify-center">
              <div className="text-xs text-gray-500">[Carrusel: Productos relacionados]</div>
            </div>
          </div>
        </div>

        {/* Botones de Acción Fijos */}
        <div className="absolute bottom-[60px] left-0 right-0 bg-white border-t border-gray-200 p-3">
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 h-12 text-sm">
              <Heart size={18} className="mr-2" />
              [Botón: Guardar]
            </Button>
            <Button className="flex-1 h-12 bg-green-600 hover:bg-green-700 text-sm">
              <ShoppingCart size={18} className="mr-2" />
              [Botón: Agregar al carrito]
            </Button>
          </div>
          <div className="text-xs text-center text-gray-500 mt-2">Total: ${(3990 * quantity).toLocaleString()}</div>
        </div>

        {/* Navegación Inferior */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 px-4">
          <div className="flex flex-col items-center">
            <Home size={20} className="text-gray-500" />
            <span className="text-xs">Inicio</span>
          </div>
          <div className="flex flex-col items-center">
            <ShoppingBag size={20} className="text-blue-600" />
            <span className="text-xs text-blue-600">Catálogo</span>
          </div>
          <div className="flex flex-col items-center">
            <Tag size={20} className="text-gray-500" />
            <span className="text-xs">Ofertas</span>
          </div>
          <div className="flex flex-col items-center relative">
            <ShoppingCart size={20} className="text-gray-500" />
            <span className="text-xs">Carrito</span>
            <div className="absolute -top-1 right-2 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
              2
            </div>
          </div>
          <div className="flex flex-col items-center">
            <User size={20} className="text-gray-500" />
            <span className="text-xs">Cuenta</span>
          </div>
        </div>
      </div>
    </div>
  )
}
