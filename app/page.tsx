"use client"

import { useState } from 'react'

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

  const eliminarGasto = (id) => {
    setGastos(gastos.filter(gasto => gasto.id !== id))
  }

  const totalGastos = gastos.reduce((sum, gasto) => sum + gasto.monto, 0)
  const saldoRestante = ingresos - totalGastos

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          💰 Control de Presupuesto
        </h1>
        
        {/* Resumen */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-green-100 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-green-800 mb-2">Ingresos</h2>
            <p className="text-3xl font-bold text-green-600">${ingresos.toFixed(2)}</p>
          </div>
          
          <div className="bg-red-100 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-red-800 mb-2">Gastos</h2>
            <p className="text-3xl font-bold text-red-600">${totalGastos.toFixed(2)}</p>
          </div>
          
          <div className={`p-6 rounded-lg shadow-md ${saldoRestante >= 0 ? 'bg-blue-100' : 'bg-red-100'}`}>
            <h2 className={`text-xl font-semibold mb-2 ${saldoRestante >= 0 ? 'text-blue-800' : 'text-red-800'}`}>
              Saldo
            </h2>
            <p className={`text-3xl font-bold ${saldoRestante >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
              ${saldoRestante.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Configurar Ingresos */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">💵 Configurar Ingresos</h2>
          <div className="flex gap-4">
            <input
              type="number"
              value={ingresos}
              onChange={(e) => setIngresos(parseFloat(e.target.value) || 0)}
              placeholder="Ej: 3000"
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Agregar Gastos */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">🛒 Agregar Gasto</h2>
          <div className="space-y-4">
            <input
              type="text"
              value={nuevoGasto.descripcion}
              onChange={(e) => setNuevoGasto({...nuevoGasto, descripcion: e.target.value})}
              placeholder="Descripción (ej: Supermercado)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              value={nuevoGasto.monto}
              onChange={(e) => setNuevoGasto({...nuevoGasto, monto: e.target.value})}
              placeholder="Monto (ej: 150)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={agregarGasto}
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              ➕ Agregar Gasto
            </button>
          </div>
        </div>

        {/* Lista de Gastos */}
        {gastos.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">📋 Lista de Gastos</h2>
            <div className="space-y-3">
              {gastos.map((gasto) => (
                <div key={gasto.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <span className="font-medium text-gray-800">{gasto.descripcion}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-red-600">${gasto.monto.toFixed(2)}</span>
                    <button
                      onClick={() => eliminarGasto(gasto.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
                    >
                      ❌
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
