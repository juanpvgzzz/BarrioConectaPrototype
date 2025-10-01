"use client"

import { useState } from "react"
import {
  Home,
  ShoppingBag,
  Tag,
  ShoppingCart,
  User,
  Bell,
  Search,
  ChevronRight,
  Clock,
  List,
  Package,
} from "lucide-react"

export default function NavigationWireframe() {
  const [activeTab, setActiveTab] = useState("inicio")

  return (
    <div className="font-sans flex justify-center">
      <div className="border-2 border-gray-300 rounded-xl w-[320px] h-[640px] overflow-hidden bg-white relative">
        {/* Header Fijo */}
        <div className="sticky top-0 bg-white z-10 border-b border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <div className="border-2 border-dashed border-gray-400 p-2 rounded-md w-40 h-10 flex items-center justify-center">
              [Logo: BarrioConecta]
            </div>
            <div className="flex gap-2">
              <div className="border-2 border-dashed border-gray-400 p-1 rounded-md w-8 h-8 flex items-center justify-center relative">
                <Bell size={16} />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                  3
                </div>
              </div>
              <div className="border-2 border-dashed border-gray-400 p-1 rounded-md w-8 h-8 flex items-center justify-center">
                <Search size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Área de Contenido Principal */}
        <div className="overflow-y-auto h-[496px] p-4">
          {/* Saludo y Estado del Usuario */}
          <div className="mb-6">
            <div className="border-2 border-dashed border-gray-400 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border-2 border-gray-300 rounded-full"></div>
                <div>
                  <div className="w-24 h-4 bg-gray-200 rounded mb-1"></div>
                  <div className="w-16 h-3 bg-gray-200 rounded"></div>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-2">[Saludo: Hola, Usuario]</div>
            </div>
          </div>

          {/* Accesos Rápidos Principales */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold mb-3 text-gray-700">Accesos Rápidos</h2>

            {/* Historial de Compras */}
            <div className="border-2 border-dashed border-gray-400 rounded-lg p-4 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="font-medium text-sm">[Botón: Historial de compras]</div>
                  <div className="text-xs text-gray-500">Ver compras anteriores</div>
                </div>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </div>

            {/* Mis Listas */}
            <div className="border-2 border-dashed border-gray-400 rounded-lg p-4 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center">
                  <List size={20} />
                </div>
                <div>
                  <div className="font-medium text-sm">[Botón: Mis listas]</div>
                  <div className="text-xs text-gray-500">Listas de compras guardadas</div>
                </div>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </div>

            {/* Estado del Pedido */}
            <div className="border-2 border-dashed border-gray-400 rounded-lg p-4 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center">
                  <Package size={20} />
                </div>
                <div>
                  <div className="font-medium text-sm">[Botón: Estado del pedido]</div>
                  <div className="text-xs text-gray-500">Seguir pedidos activos</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <ChevronRight size={16} className="text-gray-400" />
              </div>
            </div>
          </div>

          {/* Sección de Navegación Secundaria */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold mb-3 text-gray-700">Mi Cuenta</h2>

            <div className="space-y-2">
              <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                <span className="text-sm">[Enlace: Mi perfil]</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>

              <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                <span className="text-sm">[Enlace: Direcciones]</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>

              <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                <span className="text-sm">[Enlace: Métodos de pago]</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>

              <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                <span className="text-sm">[Enlace: Configuración]</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>
            </div>
          </div>

          {/* Sección de Ayuda */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold mb-3 text-gray-700">Ayuda y Soporte</h2>

            <div className="space-y-2">
              <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                <span className="text-sm">[Enlace: Centro de ayuda]</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>

              <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                <span className="text-sm">[Enlace: Contactar soporte]</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>
            </div>
          </div>

          {/* Información Adicional */}
          <div className="border-2 border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
            <div className="text-xs text-gray-600 text-center">[Información: Versión de la app, términos, etc.]</div>
          </div>
        </div>

        {/* Navegación Principal Inferior */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 flex justify-around py-3 px-2">
          <button
            className={`flex flex-col items-center min-w-0 flex-1 ${activeTab === "inicio" ? "text-blue-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("inicio")}
          >
            <Home size={20} className={activeTab === "inicio" ? "text-blue-600" : "text-gray-500"} />
            <span className="text-xs mt-1 font-medium">[Inicio]</span>
          </button>

          <button
            className={`flex flex-col items-center min-w-0 flex-1 ${activeTab === "catalogo" ? "text-blue-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("catalogo")}
          >
            <ShoppingBag size={20} className={activeTab === "catalogo" ? "text-blue-600" : "text-gray-500"} />
            <span className="text-xs mt-1 font-medium">[Catálogo]</span>
          </button>

          <button
            className={`flex flex-col items-center min-w-0 flex-1 ${activeTab === "ofertas" ? "text-blue-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("ofertas")}
          >
            <Tag size={20} className={activeTab === "ofertas" ? "text-blue-600" : "text-gray-500"} />
            <span className="text-xs mt-1 font-medium">[Ofertas]</span>
          </button>

          <button
            className={`flex flex-col items-center min-w-0 flex-1 relative ${activeTab === "carrito" ? "text-blue-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("carrito")}
          >
            <ShoppingCart size={20} className={activeTab === "carrito" ? "text-blue-600" : "text-gray-500"} />
            <span className="text-xs mt-1 font-medium">[Carrito]</span>
            <div className="absolute -top-1 right-3 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
              2
            </div>
          </button>

          <button
            className={`flex flex-col items-center min-w-0 flex-1 ${activeTab === "cuenta" ? "text-blue-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("cuenta")}
          >
            <User size={20} className={activeTab === "cuenta" ? "text-blue-600" : "text-gray-500"} />
            <span className="text-xs mt-1 font-medium">[Mi cuenta]</span>
          </button>
        </div>
      </div>
    </div>
  )
}
