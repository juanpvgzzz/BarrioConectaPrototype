"use client"

import { useState } from "react"
import {
  Search,
  ArrowLeft,
  Filter,
  ChevronDown,
  ChevronUp,
  X,
  Plus,
  Home,
  ShoppingBag,
  Tag,
  ShoppingCart,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SearchWireframe() {
  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const [categoryExpanded, setCategoryExpanded] = useState(false)
  const [priceExpanded, setPriceExpanded] = useState(false)
  const [deliveryExpanded, setDeliveryExpanded] = useState(false)

  return (
    <div className="font-sans flex justify-center">
      <div className="border-2 border-gray-300 rounded-xl w-[320px] h-[640px] overflow-hidden bg-white relative">
        {/* Header con búsqueda */}
        <div className="sticky top-0 bg-white z-10 border-b border-gray-200 p-3">
          <div className="flex items-center gap-2 mb-3">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowLeft size={18} />
            </Button>
            <div className="text-base font-medium">Búsqueda</div>
          </div>

          <div className="relative">
            <div className="border-2 border-dashed border-gray-400 rounded-md h-10 flex items-center px-3">
              <Search size={16} className="text-gray-400 mr-2" />
              <div className="text-sm text-gray-500">[Campo: Búsqueda] [Placeholder: Buscar productos...]</div>
            </div>
          </div>
        </div>

        {/* Área de filtros */}
        <div className="bg-white border-b border-gray-200">
          <div className="flex justify-between items-center p-3" onClick={() => setFiltersExpanded(!filtersExpanded)}>
            <div className="flex items-center gap-2">
              <Filter size={16} />
              <span className="text-sm font-medium">Filtros</span>
            </div>
            {filtersExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>

          {filtersExpanded && (
            <div className="p-3 pt-0 border-t border-gray-100">
              {/* Filtro: Categoría */}
              <div className="mb-3">
                <div
                  className="flex justify-between items-center p-2 border border-gray-200 rounded-md"
                  onClick={() => setCategoryExpanded(!categoryExpanded)}
                >
                  <span className="text-sm">[Filtro: Categoría]</span>
                  {categoryExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>

                {categoryExpanded && (
                  <div className="mt-2 ml-2 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded"></div>
                      <span className="text-xs">Abarrotes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded"></div>
                      <span className="text-xs">Panadería</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded"></div>
                      <span className="text-xs">Limpieza</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded"></div>
                      <span className="text-xs">Bebidas</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Filtro: Precio */}
              <div className="mb-3">
                <div
                  className="flex justify-between items-center p-2 border border-gray-200 rounded-md"
                  onClick={() => setPriceExpanded(!priceExpanded)}
                >
                  <span className="text-sm">[Filtro: Precio]</span>
                  {priceExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>

                {priceExpanded && (
                  <div className="mt-2 ml-2 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
                      <span className="text-xs">Menos de $5.000</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
                      <span className="text-xs">$5.000 - $10.000</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
                      <span className="text-xs">$10.000 - $20.000</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
                      <span className="text-xs">Más de $20.000</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Filtro: Método de entrega */}
              <div className="mb-3">
                <div
                  className="flex justify-between items-center p-2 border border-gray-200 rounded-md"
                  onClick={() => setDeliveryExpanded(!deliveryExpanded)}
                >
                  <span className="text-sm">[Filtro: Método de entrega]</span>
                  {deliveryExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>

                {deliveryExpanded && (
                  <div className="mt-2 ml-2 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded"></div>
                      <span className="text-xs">Delivery</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border border-gray-300 rounded"></div>
                      <span className="text-xs">Retiro en tienda</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Botones de acción */}
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1 text-xs h-8">
                  <X size={14} className="mr-1" /> [Botón: Limpiar]
                </Button>
                <Button size="sm" className="flex-1 text-xs h-8 bg-blue-600 text-white">
                  [Botón: Aplicar filtros]
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Resultados de búsqueda */}
        <div className="overflow-y-auto h-[calc(100%-132px)] p-3">
          <div className="text-xs text-gray-500 mb-2">[Texto: 12 resultados encontrados]</div>

          {/* Producto 1 */}
          <div className="border-2 border-dashed border-gray-400 rounded-md p-3 mb-3 flex">
            <div className="w-16 h-16 border border-gray-300 rounded-md mr-3 flex-shrink-0">[Imagen]</div>
            <div className="flex-1">
              <div className="font-medium text-sm mb-1">[Producto: Arroz Premium 1kg]</div>
              <div className="text-xs text-gray-500 mb-1">[Marca: Marca del producto]</div>
              <div className="font-bold text-sm">$3.990</div>
            </div>
            <div className="ml-2 flex items-start">
              <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                <Plus size={16} />
              </Button>
            </div>
          </div>

          {/* Producto 2 */}
          <div className="border-2 border-dashed border-gray-400 rounded-md p-3 mb-3 flex">
            <div className="w-16 h-16 border border-gray-300 rounded-md mr-3 flex-shrink-0">[Imagen]</div>
            <div className="flex-1">
              <div className="font-medium text-sm mb-1">[Producto: Aceite de Oliva 500ml]</div>
              <div className="text-xs text-gray-500 mb-1">[Marca: Marca del producto]</div>
              <div className="font-bold text-sm">$6.790</div>
            </div>
            <div className="ml-2 flex items-start">
              <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                <Plus size={16} />
              </Button>
            </div>
          </div>

          {/* Producto 3 */}
          <div className="border-2 border-dashed border-gray-400 rounded-md p-3 mb-3 flex">
            <div className="w-16 h-16 border border-gray-300 rounded-md mr-3 flex-shrink-0">[Imagen]</div>
            <div className="flex-1">
              <div className="font-medium text-sm mb-1">[Producto: Leche Descremada 1L]</div>
              <div className="text-xs text-gray-500 mb-1">[Marca: Marca del producto]</div>
              <div className="font-bold text-sm">$1.290</div>
            </div>
            <div className="ml-2 flex items-start">
              <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                <Plus size={16} />
              </Button>
            </div>
          </div>

          {/* Producto 4 */}
          <div className="border-2 border-dashed border-gray-400 rounded-md p-3 mb-3 flex">
            <div className="w-16 h-16 border border-gray-300 rounded-md mr-3 flex-shrink-0">[Imagen]</div>
            <div className="flex-1">
              <div className="font-medium text-sm mb-1">[Producto: Detergente Líquido 1L]</div>
              <div className="text-xs text-gray-500 mb-1">[Marca: Marca del producto]</div>
              <div className="font-bold text-sm">$4.590</div>
            </div>
            <div className="ml-2 flex items-start">
              <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                <Plus size={16} />
              </Button>
            </div>
          </div>

          {/* Producto 5 */}
          <div className="border-2 border-dashed border-gray-400 rounded-md p-3 mb-3 flex">
            <div className="w-16 h-16 border border-gray-300 rounded-md mr-3 flex-shrink-0">[Imagen]</div>
            <div className="flex-1">
              <div className="font-medium text-sm mb-1">[Producto: Pan de Molde Integral]</div>
              <div className="text-xs text-gray-500 mb-1">[Marca: Marca del producto]</div>
              <div className="font-bold text-sm">$2.890</div>
            </div>
            <div className="ml-2 flex items-start">
              <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                <Plus size={16} />
              </Button>
            </div>
          </div>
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
          <div className="flex flex-col items-center">
            <ShoppingCart size={20} className="text-gray-500" />
            <span className="text-xs">Carrito</span>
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
