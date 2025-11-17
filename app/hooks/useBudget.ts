'use client'

import { useState, useEffect } from 'react'

export interface BudgetCalculation {
  total: number
  breakdown: {
    flights: number
    hotels: number
    food: number
    activities: number
    transportation: number
    insurance: number
  }
  currency: string
  days: number
  travelers: number
}

export interface BudgetParams {
  flightPrice: number
  hotelPrice: number
  currency: string
  days: number
  travelers: number
  destination: string
  travelerType: string
}

export function useBudget() {
  const [calculation, setCalculation] = useState<BudgetCalculation | null>(null)
  const [loading, setLoading] = useState(false)

  const calculateBudget = async (params: BudgetParams) => {
    setLoading(true)
    try {
      // Simular cálculo asíncrono
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const { flightPrice, hotelPrice, currency, days, travelers, destination, travelerType } = params
      
      // Factores según tipo de viajero
      const budgetFactors = {
        'Económico': { food: 30, activities: 40, transportation: 20, insurance: 10 },
        'Normal': { food: 50, activities: 60, transportation: 30, insurance: 15 },
        'Lujo': { food: 100, activities: 120, transportation: 50, insurance: 25 },
        'Familiar': { food: 70, activities: 80, transportation: 40, insurance: 20 },
        'Pareja': { food: 80, activities: 90, transportation: 35, insurance: 18 }
      }
      
      const factor = budgetFactors[travelerType as keyof typeof budgetFactors] || budgetFactors.Normal
      
      const breakdown = {
        flights: flightPrice * travelers,
        hotels: hotelPrice * days,
        food: factor.food * days * travelers,
        activities: factor.activities * days * travelers,
        transportation: factor.transportation * days * travelers,
        insurance: factor.insurance * days * travelers
      }
      
      const total = Object.values(breakdown).reduce((sum, cost) => sum + cost, 0)
      
      const result: BudgetCalculation = {
        total,
        breakdown,
        currency,
        days,
        travelers
      }
      
      setCalculation(result)
      return result
    } catch (error) {
      console.error('Error calculating budget:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  return { calculation, loading, calculateBudget }
}