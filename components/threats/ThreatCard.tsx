'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SeverityBadge } from './SeverityBadge'
import { PatentThreat } from '@/lib/types'
import { FiExternalLink, FiFileText, FiBell } from 'react-icons/fi'

interface ThreatCardProps {
  threat: PatentThreat
  onViewDetail?: (id: string) => void
  onGenerateReport?: (id: string) => void
  onSendAlert?: (id: string) => void
}

export function ThreatCard({
  threat,
  onViewDetail,
  onGenerateReport,
  onSendAlert,
}: ThreatCardProps) {
  return (
    <Card className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <SeverityBadge severity={threat.severity} />
              {threat.npe_flag && (
                <span className="px-2 py-1 text-xs font-medium bg-red-500/10 text-red-400 rounded border border-red-500/20">
                  NPE
                </span>
              )}
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">
              {threat.patent_number}
            </h3>
            <p className="text-sm text-gray-400 line-clamp-2">
              {threat.title}
            </p>
          </div>
          <div className="text-right ml-4">
            <div className="text-2xl font-bold text-white">
              {threat.overlap_score}%
            </div>
            <div className="text-xs text-gray-400">Overlap</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Applicant & Filing Date */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-400">Applicant</div>
            <div className="text-white font-medium">{threat.applicant}</div>
          </div>
          <div>
            <div className="text-gray-400">Filing Date</div>
            <div className="text-white font-medium">
              {new Date(threat.filing_date).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Affected Products */}
        <div>
          <div className="text-xs text-gray-400 mb-1">Affected Products</div>
          <div className="flex flex-wrap gap-1">
            {threat.affected_products.map((product, idx) => (
              <span
                key={idx}
                className="px-2 py-1 text-xs bg-blue-500/10 text-blue-400 rounded"
              >
                {product}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 pt-2 border-t border-gray-700">
          <Link href={`/threats/${threat.id}`} className="flex-1">
            <Button
              variant="outline"
              size="sm"
              className="w-full bg-gray-700 border-gray-600 hover:bg-gray-600"
            >
              <FiExternalLink className="w-4 h-4 mr-2" />
              View Detail
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onGenerateReport?.(threat.id)}
            className="bg-gray-700 border-gray-600 hover:bg-gray-600"
          >
            <FiFileText className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSendAlert?.(threat.id)}
            className="bg-gray-700 border-gray-600 hover:bg-gray-600"
          >
            <FiBell className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
