'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { ThreatCard } from '@/components/threats/ThreatCard'
import { SeverityBadge } from '@/components/threats/SeverityBadge'
import { callAIAgent } from '@/lib/aiAgent'
import { AGENT_IDS, PatentThreat, DashboardMetrics, RecentActivity } from '@/lib/types'
import {
  FiSearch,
  FiAlertTriangle,
  FiShield,
  FiClock,
  FiActivity,
  FiCheckCircle,
  FiLoader,
} from 'react-icons/fi'

export default function Home() {
  const [scanning, setScanning] = useState(false)
  const [lastScan, setLastScan] = useState<string>(new Date().toISOString())

  // Mock data - in production, this would come from API/agent responses
  const metrics: DashboardMetrics = {
    monitoring_status: 'active',
    last_scan: lastScan,
    patents_scanned: 12847,
    threats_detected: {
      critical: 3,
      high: 8,
      medium: 15,
      low: 24,
      total: 50,
    },
    estimated_litigation_avoided: 2450000,
    average_detection_time: 48,
  }

  const recentThreats: PatentThreat[] = [
    {
      id: '1',
      patent_number: 'US-2024-0123456',
      title: 'Battery Management System with Predictive Thermal Control',
      applicant: 'TechPatent LLC',
      filing_date: '2024-01-15',
      jurisdiction: 'US',
      severity: 'critical',
      overlap_score: 87,
      affected_products: ['EV Battery Pack', 'Thermal Controller'],
      technology_class: ['H01M', 'B60L'],
      status: 'active',
      detection_date: '2024-02-01',
      npe_flag: true,
      entity_type: 'NPE',
      priority_score: 95,
    },
    {
      id: '2',
      patent_number: 'US-2024-0234567',
      title: 'Autonomous Vehicle Lane Detection Using Multi-Sensor Fusion',
      applicant: 'Automotive Innovations Corp',
      filing_date: '2023-11-20',
      jurisdiction: 'US',
      severity: 'high',
      overlap_score: 72,
      affected_products: ['AutoPilot System', 'Lane Assist'],
      technology_class: ['G05D', 'B60W'],
      status: 'active',
      detection_date: '2024-01-28',
      npe_flag: false,
      entity_type: 'Competitor',
      priority_score: 78,
    },
    {
      id: '3',
      patent_number: 'US-2023-0345678',
      title: 'Wireless Charging System with Dynamic Power Allocation',
      applicant: 'ChargeTech Holdings',
      filing_date: '2023-09-10',
      jurisdiction: 'US',
      severity: 'high',
      overlap_score: 68,
      affected_products: ['Wireless Charger Pro'],
      technology_class: ['H02J', 'H04B'],
      status: 'monitoring',
      detection_date: '2024-01-25',
      npe_flag: true,
      entity_type: 'NPE',
      priority_score: 74,
    },
  ]

  const recentActivity: RecentActivity[] = [
    {
      id: '1',
      type: 'threat_detected',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      description: 'Critical threat detected: US-2024-0123456',
      severity: 'critical',
    },
    {
      id: '2',
      type: 'report_generated',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      description: 'Prior art report generated for threat #1247',
    },
    {
      id: '3',
      type: 'scan',
      timestamp: new Date(Date.now() - 10800000).toISOString(),
      description: 'Weekly patent scan completed - 1,247 patents analyzed',
    },
    {
      id: '4',
      type: 'alert_sent',
      timestamp: new Date(Date.now() - 14400000).toISOString(),
      description: 'Alert sent to legal team for high-severity threat',
      severity: 'high',
    },
  ]

  const runThreatScan = async () => {
    setScanning(true)
    try {
      // Call Patent Monitoring Manager agent
      const result = await callAIAgent(
        'Run comprehensive patent threat scan for all configured products and technology areas',
        AGENT_IDS.PATENT_MONITORING_MANAGER
      )

      if (result.success) {
        console.log('Threat scan completed:', result.response)
        setLastScan(new Date().toISOString())
        // In production, update threats and metrics from result.response.result
      } else {
        console.error('Threat scan failed:', result.error)
      }
    } catch (error) {
      console.error('Error running threat scan:', error)
    } finally {
      setScanning(false)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value)
  }

  const formatTimeAgo = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000)
    if (seconds < 60) return `${seconds}s ago`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          {/* Status Banner */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Patent Threat Intelligence Dashboard
                </h1>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-500 font-semibold">
                      MONITORING ACTIVE
                    </span>
                  </div>
                  <span className="text-gray-400">
                    Last scan: {formatTimeAgo(metrics.last_scan)}
                  </span>
                </div>
              </div>
              <Button
                onClick={runThreatScan}
                disabled={scanning}
                className="bg-blue-500 hover:bg-blue-600 text-white"
                size="lg"
              >
                {scanning ? (
                  <>
                    <FiLoader className="w-5 h-5 mr-2 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <FiSearch className="w-5 h-5 mr-2" />
                    Run Threat Scan
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Patents Scanned"
              value={metrics.patents_scanned.toLocaleString()}
              icon={<FiSearch className="w-8 h-8" />}
              trend={{ value: 12, direction: 'up' }}
            />
            <MetricCard
              title="Active Threats"
              value={metrics.threats_detected.total}
              icon={<FiAlertTriangle className="w-8 h-8" />}
              trend={{ value: 8, direction: 'down' }}
            />
            <MetricCard
              title="Litigation Avoided"
              value={formatCurrency(metrics.estimated_litigation_avoided)}
              icon={<FiShield className="w-8 h-8" />}
              trend={{ value: 15, direction: 'up' }}
            />
            <MetricCard
              title="Detection Time"
              value={`${metrics.average_detection_time}h`}
              icon={<FiClock className="w-8 h-8" />}
              trend={{ value: 5, direction: 'down' }}
            />
          </div>

          {/* Threats by Severity */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="text-sm text-gray-400 mb-2">Critical</div>
                <div className="text-4xl font-bold text-red-500">
                  {metrics.threats_detected.critical}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="text-sm text-gray-400 mb-2">High</div>
                <div className="text-4xl font-bold text-amber-500">
                  {metrics.threats_detected.high}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="text-sm text-gray-400 mb-2">Medium</div>
                <div className="text-4xl font-bold text-orange-500">
                  {metrics.threats_detected.medium}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="text-sm text-gray-400 mb-2">Low</div>
                <div className="text-4xl font-bold text-green-500">
                  {metrics.threats_detected.low}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Threats */}
            <div className="lg:col-span-2">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Recent Threats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentThreats.map((threat) => (
                    <ThreatCard key={threat.id} threat={threat} />
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div>
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <FiActivity className="w-5 h-5 mr-2" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className="mt-1">
                          {activity.type === 'threat_detected' && (
                            <FiAlertTriangle className="w-4 h-4 text-red-500" />
                          )}
                          {activity.type === 'report_generated' && (
                            <FiCheckCircle className="w-4 h-4 text-blue-500" />
                          )}
                          {activity.type === 'scan' && (
                            <FiSearch className="w-4 h-4 text-gray-400" />
                          )}
                          {activity.type === 'alert_sent' && (
                            <FiActivity className="w-4 h-4 text-green-500" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white">{activity.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatTimeAgo(activity.timestamp)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
