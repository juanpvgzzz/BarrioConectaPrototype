"use client"

import { useState } from "react"
import {
  ArrowLeft,
  MessageSquare,
  Phone,
  HelpCircle,
  Send,
  Home,
  ShoppingBag,
  Tag,
  ShoppingCart,
  User,
  ChevronRight,
  Mail,
  Truck,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactHelpWireframe() {
  const [activeTab, setActiveTab] = useState("contacto")

  return (
    <div className="font-sans flex justify-center">
      <div className="border-2 border-gray-300 rounded-xl w-[320px] h-[640px] overflow-hidden bg-white relative">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 border-b border-gray-200 p-3">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
              <ArrowLeft size={20} />
            </Button>
            <div className="text-base font-medium">Ayuda y Contacto</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === "contacto" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("contacto")}
          >
            Contacto
          </button>
          <button
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === "ayuda" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("ayuda")}
          >
            Ayuda
          </button>
        </div>

        {/* Contenido Principal */}
        <div className="overflow-y-auto h-[calc(100%-132px)] p-4">
          {activeTab === "contacto" ? (
            <>
              {/* Formulario de Contacto */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-4">Contáctanos</h2>
                <p className="text-sm text-gray-600 mb-4">
                  Completa el formulario y nos pondremos en contacto contigo lo antes posible.
                </p>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">[Campo: Nombre]</label>
                    <div className="border-2 border-dashed border-gray-400 rounded-md h-12 flex items-center px-3">
                      <div className="text-sm text-gray-500">Ingresa tu nombre completo</div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">[Campo: Correo electrónico]</label>
                    <div className="border-2 border-dashed border-gray-400 rounded-md h-12 flex items-center px-3">
                      <div className="text-sm text-gray-500">ejemplo@correo.com</div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">[Campo: Asunto]</label>
                    <div className="border-2 border-dashed border-gray-400 rounded-md h-12 flex items-center px-3">
                      <div className="text-sm text-gray-500">Selecciona un asunto</div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">[Campo: Mensaje]</label>
                    <div className="border-2 border-dashed border-gray-400 rounded-md h-24 p-3">
                      <div className="text-sm text-gray-500">Escribe tu mensaje aquí...</div>
                    </div>
                  </div>

                  <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700">
                    <Send size={18} className="mr-2" />
                    [Botón: Enviar mensaje]
                  </Button>
                </form>
              </div>

              {/* Otros métodos de contacto */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold mb-3">Otros métodos de contacto</h3>

                <div className="space-y-3">
                  <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Phone size={20} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">[Opción: Llamar]</div>
                      <div className="text-xs text-gray-500">Lun-Vie: 9:00 - 18:00</div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-9 px-3">
                      Llamar
                    </Button>
                  </div>

                  <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <MessageSquare size={20} className="text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">[Opción: Chat]</div>
                      <div className="text-xs text-gray-500">Disponible 24/7</div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-9 px-3">
                      Iniciar
                    </Button>
                  </div>

                  <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center gap-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <Mail size={20} className="text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">[Opción: Email]</div>
                      <div className="text-xs text-gray-500">ayuda@barrioconecta.com</div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-9 px-3">
                      Copiar
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Sección de Ayuda */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-4">Centro de Ayuda</h2>

                {/* Búsqueda de ayuda */}
                <div className="border-2 border-dashed border-gray-400 rounded-md h-12 flex items-center px-3 mb-4">
                  <HelpCircle size={18} className="text-gray-400 mr-2" />
                  <div className="text-sm text-gray-500">[Campo: Buscar ayuda]</div>
                </div>

                {/* Preguntas frecuentes */}
                <div className="mb-4">
                  <h3 className="text-sm font-semibold mb-3">Preguntas Frecuentes</h3>

                  <div className="space-y-2">
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                      <div className="text-sm">[Opción: Preguntas frecuentes] ¿Cómo realizar un pedido?</div>
                      <ChevronRight size={18} className="text-gray-400" />
                    </div>

                    <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                      <div className="text-sm">[Opción: Preguntas frecuentes] Métodos de pago</div>
                      <ChevronRight size={18} className="text-gray-400" />
                    </div>

                    <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                      <div className="text-sm">[Opción: Preguntas frecuentes] Tiempos de entrega</div>
                      <ChevronRight size={18} className="text-gray-400" />
                    </div>

                    <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex items-center justify-between">
                      <div className="text-sm">[Opción: Preguntas frecuentes] Política de devoluciones</div>
                      <ChevronRight size={18} className="text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* Categorías de ayuda */}
                <div className="mb-4">
                  <h3 className="text-sm font-semibold mb-3">Categorías</h3>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex flex-col items-center justify-center h-24">
                      <div className="bg-blue-100 p-2 rounded-full mb-2">
                        <ShoppingCart size={20} className="text-blue-600" />
                      </div>
                      <div className="text-xs font-medium text-center">[Categoría: Pedidos]</div>
                    </div>

                    <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex flex-col items-center justify-center h-24">
                      <div className="bg-green-100 p-2 rounded-full mb-2">
                        <Truck size={20} className="text-green-600" />
                      </div>
                      <div className="text-xs font-medium text-center">[Categoría: Entregas]</div>
                    </div>

                    <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex flex-col items-center justify-center h-24">
                      <div className="bg-yellow-100 p-2 rounded-full mb-2">
                        <User size={20} className="text-yellow-600" />
                      </div>
                      <div className="text-xs font-medium text-center">[Categoría: Mi cuenta]</div>
                    </div>

                    <div className="border-2 border-dashed border-gray-400 rounded-md p-3 flex flex-col items-center justify-center h-24">
                      <div className="bg-purple-100 p-2 rounded-full mb-2">
                        <HelpCircle size={20} className="text-purple-600" />
                      </div>
                      <div className="text-xs font-medium text-center">[Categoría: Otros]</div>
                    </div>
                  </div>
                </div>

                {/* Soporte directo */}
                <div className="border-2 border-dashed border-gray-400 rounded-md p-4 bg-blue-50">
                  <h3 className="text-sm font-semibold mb-2">¿No encuentras lo que buscas?</h3>
                  <p className="text-xs text-gray-600 mb-3">
                    Nuestro equipo de soporte está listo para ayudarte con cualquier consulta.
                  </p>
                  <Button className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-sm">
                    [Botón: Contactar soporte]
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Navegación Inferior */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 px-4">
          <div className="flex flex-col items-center">
            <Home size={20} className="text-gray-500" />
            <span className="text-xs">Inicio</span>
          </div>
          <div className="flex flex-col items-center">
            <ShoppingBag size={20} className="text-gray-500" />
            <span className="text-xs">Catálogo</span>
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
            <User size={20} className="text-blue-600" />
            <span className="text-xs text-blue-600">Cuenta</span>
          </div>
        </div>
      </div>
    </div>
  )
}
