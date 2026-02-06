'use client'

import { Badge } from '@/components/ui/badge'
import { SeverityLevel, SEVERITY_COLORS } from '@/lib/types'
import { cn } from '@/lib/utils'

interface SeverityBadgeProps {
  severity: SeverityLevel
  className?: string
}

const severityConfig = {
  critical: {
    label: 'CRITICAL',
    className: 'bg-red-500/10 text-red-500 border-red-500/20',
  },
  high: {
    label: 'HIGH',
    className: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  },
  medium: {
    label: 'MEDIUM',
    className: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
  },
  low: {
    label: 'LOW',
    className: 'bg-green-500/10 text-green-500 border-green-500/20',
  },
}

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  const config = severityConfig[severity]

  return (
    <Badge
      variant="outline"
      className={cn(config.className, 'font-semibold', className)}
    >
      {config.label}
    </Badge>
  )
}
