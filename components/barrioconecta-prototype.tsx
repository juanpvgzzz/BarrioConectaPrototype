"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import MobilePrototype from "./mobile-prototype"
import WebPrototype from "./web-prototype"

export default function BarrioConectaPrototype() {
  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">BarrioConecta</h1>
        <p className="text-gray-600">Prototipo Interactivo de Media Fidelidad</p>
      </div>

      <Tabs defaultValue="mobile" className="w-full">
        <div className="flex justify-center mb-6">
          <TabsList className="grid w-[400px] grid-cols-2">
            <TabsTrigger value="mobile">Versión Móvil</TabsTrigger>
            <TabsTrigger value="web">Versión Web</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="mobile" className="flex justify-center">
          <MobilePrototype />
        </TabsContent>

        <TabsContent value="web">
          <WebPrototype />
        </TabsContent>
      </Tabs>
    </div>
  )
}
