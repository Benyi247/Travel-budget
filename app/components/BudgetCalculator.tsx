'use client'

import { useState, useEffect } from 'react'

interface BudgetCalculatorProps {
  flightPrice: number
  hotelPrice: number
  currency: string
  days: number
  travelers: number
  destination: string
  onBudgetUpdate: (budget: number) => void
}

export default function BudgetCalculator({ 
  flightPrice, 
  hotelPrice, 
  currency, 
  days, 
  travelers, 
  destination,
  onBudgetUpdate 
}: BudgetCalculatorProps) {
  const [dailyExpenses, setDailyExpenses] = useState(50)

  // Cálculos del presupuesto
  const flightCost = flightPrice * travelers
  const hotelCost = hotelPrice * days * travelers
  const expensesCost = dailyExpenses * days * travelers
  const totalBudget = flightCost + hotelCost + expensesCost

  // Notificar cambios en el presupuesto
  useEffect(() => {
    onBudgetUpdate(totalBudget)
  }, [totalBudget, onBudgetUpdate])

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-6">💰 Calculadora de Presupuesto</h3>
        
        {/* Desglose detallado */}
        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <div>
              <span className="font-medium">✈️ Vuelos</span>
              <p className="text-sm text-gray-500">{travelers} persona(s)</p>
            </div>
            <span className="font-semibold">${flightCost.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <div>
              <span className="font-medium">🏨 Alojamiento</span>
              <p className="text-sm text-gray-500">{days} noches × {travelers} persona(s)</p>
            </div>
            <span className="font-semibold">${hotelCost.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <div>
              <span className="font-medium">🍽️ Gastos diarios</span>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={dailyExpenses}
                  onChange={(e) => setDailyExpenses(Number(e.target.value) || 0)}
                  className="w-20 p-1 border border-gray-300 rounded text-sm"
                  min="0"
                />
                <span className="text-sm text-gray-500">$/día</span>
              </div>
            </div>
            <span className="font-semibold">${expensesCost.toLocaleString()}</span>
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>💰 Presupuesto Total:</span>
              <span className="text-green-600 text-xl">
                ${totalBudget.toLocaleString()} {currency}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-2 text-right">
              Para {destination} • {days} días • {travelers} viajero(s)
            </p>
          </div>
        </div>
      </div>

      {/* Información adicional */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">💡 Información útil</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Los gastos diarios incluyen comida, transporte y actividades básicas</li>
          <li>• Considera un 10-15% adicional para imprevistos</li>
          <li>• Los precios pueden variar según la temporada</li>
        </ul>
      </div>
    </div>
  )
}