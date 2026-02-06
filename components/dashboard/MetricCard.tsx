'use client'

import { Card, CardContent } from '@/components/ui/card'
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  trend?: {
    value: number
    direction: 'up' | 'down'
  }
  className?: string
}

export function MetricCard({ title, value, icon, trend, className }: MetricCardProps) {
  return (
    <Card className={cn('bg-gray-800 border-gray-700', className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="text-sm text-gray-400 mb-1">{title}</div>
            <div className="text-3xl font-bold text-white mb-2">{value}</div>
            {trend && (
              <div className="flex items-center space-x-1">
                {trend.direction === 'up' ? (
                  <FiTrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <FiTrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span
                  className={cn(
                    'text-sm font-medium',
                    trend.direction === 'up' ? 'text-green-500' : 'text-red-500'
                  )}
                >
                  {trend.value}%
                </span>
              </div>
            )}
          </div>
          <div className="text-blue-500 opacity-80">{icon}</div>
        </div>
      </CardContent>
    </Card>
  )
}
