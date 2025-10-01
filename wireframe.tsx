"use client"

import { useState } from "react"
import { Home, ShoppingBag, Tag, ShoppingCart, User, Search, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function BarrioConectaWireframe() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="font-sans">
      <Tabs defaultValue="mobile" className="w-full max-w-6xl mx-auto">
        <div className="flex justify-center mb-4">
          <TabsList>
            <TabsTrigger value="mobile">Versión Móvil</TabsTrigger>
            <TabsTrigger value="desktop">Versión Desktop</TabsTrigger>
          </TabsList>
        </div>

        {/* Versión Móvil */}
        <TabsContent value="mobile" className="flex justify-center">
          <div className="border-2 border-gray-300 rounded-xl w-[320px] h-[640px] overflow-hidden bg-white relative">
            {/* Header Fijo */}
            <div className="sticky top-0 bg-white z-10 border-b border-gray-200 p-4">
              <div className="flex justify-between items-center">
                <div className="border-2 border-dashed border-gray-400 p-2 rounded-md w-40 h-10 flex items-center justify-center">
                  [Logo: BarrioConecta]
                </div>
                <div className="flex gap-2">
                  <div className="border-2 border-dashed border-gray-400 p-1 rounded-md w-8 h-8 flex items-center justify-center">
                    <Search size={16} />
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-2 border-dashed border-gray-400 w-8 h-8 p-0"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  >
                    {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
                  </Button>
                </div>
              </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
              <div className="absolute top-[72px] left-0 right-0 bottom-0 bg-white z-50 h-full overflow-y-auto">
                <div className="flex flex-col p-4">
                  <h3 className="font-bold text-sm mb-3 text-gray-500">MENÚ PRINCIPAL</h3>
                  <div className="flex items-center gap-3 p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md">
                    <Home size={20} /> <span className="font-medium">Inicio</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md">
                    <ShoppingBag size={20} /> <span className="font-medium">Catálogo</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md">
                    <Tag size={20} /> <span className="font-medium">Ofertas</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md">
                    <ShoppingCart size={20} /> <span className="font-medium">Carrito</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md">
                    <User size={20} /> <span className="font-medium">Mi Cuenta</span>
                  </div>

                  <h3 className="font-bold text-sm mt-6 mb-3 text-gray-500">CATEGORÍAS</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 h-20 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border border-gray-300 rounded-full mb-1"></div>
                      [Abarrotes]
                    </div>
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 h-20 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border border-gray-300 rounded-full mb-1"></div>
                      [Panadería]
                    </div>
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 h-20 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border border-gray-300 rounded-full mb-1"></div>
                      [Limpieza]
                    </div>
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 h-20 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border border-gray-300 rounded-full mb-1"></div>
                      [Bebidas]
                    </div>
                  </div>

                  <h3 className="font-bold text-sm mt-6 mb-3 text-gray-500">AYUDA Y SOPORTE</h3>
                  <div className="flex flex-col gap-2">
                    <div className="p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md">[Contacto]</div>
                    <div className="p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md">
                      [Preguntas Frecuentes]
                    </div>
                    <div className="p-3 border-b border-gray-100 hover:bg-gray-50 rounded-md">
                      [Términos y Condiciones]
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Contenido Principal (solo visible cuando el menú está cerrado) */}
            {!mobileMenuOpen && (
              <div className="overflow-y-auto h-[568px] p-4">
                {/* Banner */}
                <div className="border-2 border-dashed border-gray-400 rounded-lg h-32 mb-4 flex items-center justify-center">
                  [Banner: Promociones Destacadas]
                </div>

                {/* Categorías */}
                <div className="mb-4">
                  <h2 className="text-sm font-semibold mb-2">Categorías</h2>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 h-20 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border border-gray-300 rounded-full mb-1"></div>
                      [Abarrotes]
                    </div>
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 h-20 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border border-gray-300 rounded-full mb-1"></div>
                      [Panadería]
                    </div>
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 h-20 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border border-gray-300 rounded-full mb-1"></div>
                      [Limpieza]
                    </div>
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 h-20 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border border-gray-300 rounded-full mb-1"></div>
                      [Bebidas]
                    </div>
                  </div>
                </div>

                {/* Productos Populares */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-sm font-semibold">Productos Populares</h2>
                    <span className="text-xs text-gray-500">[Botón: Ver todos]</span>
                  </div>
                  <div className="flex overflow-x-auto gap-3 pb-2">
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 min-w-[120px] h-36 flex flex-col items-center justify-center">
                      <div className="w-16 h-16 border border-gray-300 mb-2"></div>
                      <div className="w-full h-3 bg-gray-200 mb-1"></div>
                      <div className="w-2/3 h-3 bg-gray-200 mb-1"></div>
                      <div className="w-1/2 h-3 bg-gray-200"></div>
                    </div>
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 min-w-[120px] h-36 flex flex-col items-center justify-center">
                      <div className="w-16 h-16 border border-gray-300 mb-2"></div>
                      <div className="w-full h-3 bg-gray-200 mb-1"></div>
                      <div className="w-2/3 h-3 bg-gray-200 mb-1"></div>
                      <div className="w-1/2 h-3 bg-gray-200"></div>
                    </div>
                    <div className="border-2 border-dashed border-gray-400 rounded-md p-2 min-w-[120px] h-36 flex flex-col items-center justify-center">
                      <div className="w-16 h-16 border border-gray-300 mb-2"></div>
                      <div className="w-full h-3 bg-gray-200 mb-1"></div>
                      <div className="w-2/3 h-3 bg-gray-200 mb-1"></div>
                      <div className="w-1/2 h-3 bg-gray-200"></div>
                    </div>
                  </div>
                </div>

                {/* Ofertas */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-sm font-semibold">Ofertas del Día</h2>
                    <span className="text-xs text-gray-500">[Botón: Ver todas]</span>
                  </div>
                  <div className="border-2 border-dashed border-gray-400 rounded-lg h-24 flex items-center justify-center">
                    [Carrusel: Ofertas del Día]
                  </div>
                </div>
              </div>
            )}

            {/* Navegación Inferior (siempre visible) */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 px-4">
              <div className="flex flex-col items-center">
                <Home size={20} />
                <span className="text-xs">Inicio</span>
              </div>
              <div className="flex flex-col items-center">
                <ShoppingBag size={20} />
                <span className="text-xs">Catálogo</span>
              </div>
              <div className="flex flex-col items-center">
                <Tag size={20} />
                <span className="text-xs">Ofertas</span>
              </div>
              <div className="flex flex-col items-center">
                <ShoppingCart size={20} />
                <span className="text-xs">Carrito</span>
              </div>
              <div className="flex flex-col items-center">
                <User size={20} />
                <span className="text-xs">Cuenta</span>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Versión Desktop */}
        <TabsContent value="desktop">
          <div className="border-2 border-gray-300 rounded-xl w-full max-w-4xl h-[640px] overflow-y-auto bg-white p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <div className="border-2 border-dashed border-gray-400 p-2 rounded-md w-48 h-12 flex items-center justify-center">
                [Logo: BarrioConecta]
              </div>

              <div className="flex-1 max-w-md mx-8">
                <div className="border-2 border-dashed border-gray-400 rounded-md h-10 flex items-center justify-center">
                  [Barra de Búsqueda]
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center gap-1">
                  <ShoppingCart size={20} />
                  <span>[Carrito]</span>
                </div>
                <div className="flex items-center gap-1">
                  <User size={20} />
                  <span>[Mi Cuenta]</span>
                </div>
              </div>
            </div>

            {/* Navegación */}
            <div className="flex justify-center mb-6">
              <div className="flex gap-8">
                <div className="flex items-center gap-1 font-medium">
                  <Home size={18} /> Inicio
                </div>
                <div className="flex items-center gap-1">
                  <ShoppingBag size={18} /> Catálogo
                </div>
                <div className="flex items-center gap-1">
                  <Tag size={18} /> Ofertas
                </div>
              </div>
            </div>

            {/* Banner */}
            <div className="border-2 border-dashed border-gray-400 rounded-lg h-48 mb-6 flex items-center justify-center">
              [Banner: Promociones Destacadas]
            </div>

            {/* Categorías */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Categorías Populares</h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="border-2 border-dashed border-gray-400 rounded-md p-3 h-28 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 border border-gray-300 rounded-full mb-2"></div>
                  [Abarrotes]
                </div>
                <div className="border-2 border-dashed border-gray-400 rounded-md p-3 h-28 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 border border-gray-300 rounded-full mb-2"></div>
                  [Panadería]
                </div>
                <div className="border-2 border-dashed border-gray-400 rounded-md p-3 h-28 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 border border-gray-300 rounded-full mb-2"></div>
                  [Limpieza]
                </div>
                <div className="border-2 border-dashed border-gray-400 rounded-md p-3 h-28 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 border border-gray-300 rounded-full mb-2"></div>
                  [Bebidas]
                </div>
              </div>
            </div>

            {/* Productos Populares */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">Productos Populares</h2>
                <span className="text-sm text-gray-500">[Botón: Ver todos]</span>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <div className="border-2 border-dashed border-gray-400 rounded-md p-3 h-48 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 border border-gray-300 mb-3"></div>
                  <div className="w-full h-3 bg-gray-200 mb-1"></div>
                  <div className="w-2/3 h-3 bg-gray-200 mb-1"></div>
                  <div className="w-1/2 h-3 bg-gray-200"></div>
                </div>
                <div className="border-2 border-dashed border-gray-400 rounded-md p-3 h-48 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 border border-gray-300 mb-3"></div>
                  <div className="w-full h-3 bg-gray-200 mb-1"></div>
                  <div className="w-2/3 h-3 bg-gray-200 mb-1"></div>
                  <div className="w-1/2 h-3 bg-gray-200"></div>
                </div>
                <div className="border-2 border-dashed border-gray-400 rounded-md p-3 h-48 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 border border-gray-300 mb-3"></div>
                  <div className="w-full h-3 bg-gray-200 mb-1"></div>
                  <div className="w-2/3 h-3 bg-gray-200 mb-1"></div>
                  <div className="w-1/2 h-3 bg-gray-200"></div>
                </div>
                <div className="border-2 border-dashed border-gray-400 rounded-md p-3 h-48 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 border border-gray-300 mb-3"></div>
                  <div className="w-full h-3 bg-gray-200 mb-1"></div>
                  <div className="w-2/3 h-3 bg-gray-200 mb-1"></div>
                  <div className="w-1/2 h-3 bg-gray-200"></div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 pt-4 mt-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col">
                  <h3 className="text-sm font-semibold mb-2">[Información]</h3>
                  <div className="w-3/4 h-2 bg-gray-200 mb-1"></div>
                  <div className="w-2/3 h-2 bg-gray-200 mb-1"></div>
                  <div className="w-1/2 h-2 bg-gray-200"></div>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-sm font-semibold mb-2">[Ayuda]</h3>
                  <div className="w-3/4 h-2 bg-gray-200 mb-1"></div>
                  <div className="w-2/3 h-2 bg-gray-200 mb-1"></div>
                  <div className="w-1/2 h-2 bg-gray-200"></div>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-sm font-semibold mb-2">[Contacto]</h3>
                  <div className="w-3/4 h-2 bg-gray-200 mb-1"></div>
                  <div className="w-2/3 h-2 bg-gray-200 mb-1"></div>
                  <div className="w-1/2 h-2 bg-gray-200"></div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
