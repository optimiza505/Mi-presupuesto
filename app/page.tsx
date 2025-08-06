"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ControlPresupuesto() {
  const [ingresos, setIngresos] = useState(0)
  const [gastos, setGastos] = useState([])
  const [nuevoGasto, setNuevoGasto] = useState({ descripcion: '', monto: '' })

  const agregarGasto = () => {
    if (nuevoGasto.descripcion && nuevoGasto.monto) {
      setGastos([...gastos, { 
        id: Date.now(), 
        descripcion: nuevoGasto.descripcion, 
        monto: parseFloat(nuevoGasto.monto) 
      }])
      setNuevoGasto({ descripcion: '', monto: '' })
    }
  }

  const totalGastos = gastos.reduce((sum, gasto) => sum + gasto.monto, 0)
  const saldoRestante = ingresos - totalGastos

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center">Control de Presupuesto</h1>
        
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-green-600">Ingresos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">${ingresos.toFixed(2)}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Gastos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">${totalGastos.toFixed(2)}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className={saldoRestante >= 0 ? "text-blue-600" : "text-red-600"}>
                Saldo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">${saldoRestante.toFixed(2)}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Configurar Ingresos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="ingresos">Ingresos Mensuales</Label>
              <Input
                id="ingresos"
                type="number"
                value={ingresos}
                onChange={(e) => setIngresos(parseFloat(e.target.value) || 0)}
                placeholder="Ej: 3000"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Agregar Gasto</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="descripcion">Descripción</Label>
              <Input
                id="descripcion"
                value={nuevoGasto.descripcion}
                onChange={(e) => setNuevoGasto({...nuevoGasto, descripcion: e.target.value})}
                placeholder="Ej: Supermercado"
              />
            </div>
            <div>
              <Label htmlFor="monto">Monto</Label>
              <Input
                id="monto"
                type="number"
                value={nuevoGasto.monto}
                onChange={(e) => setNuevoGasto({...nuevoGasto, monto: e.target.value})}
                placeholder="Ej: 150"
              />
            </div>
            <Button onClick={agregarGasto} className="w-full">
              Agregar Gasto
            </Button>
          </CardContent>
        </Card>

        {gastos.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Lista de Gastos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {gastos.map((gasto) => (
                  <div key={gasto.id} className="flex justify-between items-center p-2 bg-gray-100 rounded">
                    <span>{gasto.descripcion}</span>
                    <span className="font-bold">${gasto.monto.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
