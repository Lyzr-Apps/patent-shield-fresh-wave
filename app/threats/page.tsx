'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { ThreatCard } from '@/components/threats/ThreatCard'
import { SeverityBadge } from '@/components/threats/SeverityBadge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PatentThreat, SeverityLevel, EntityType, ThreatStatus } from '@/lib/types'
import { FiFilter, FiSearch, FiDownload } from 'react-icons/fi'

export default function ThreatsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all')
  const [selectedEntityType, setSelectedEntityType] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9

  // Mock threats data
  const allThreats: PatentThreat[] = [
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
    {
      id: '4',
      patent_number: 'EP-2024-0456789',
      title: 'Machine Learning-Based Predictive Maintenance for Electric Motors',
      applicant: 'Industrial AI Systems',
      filing_date: '2023-12-05',
      jurisdiction: 'EP',
      severity: 'medium',
      overlap_score: 58,
      affected_products: ['Smart Motor Controller'],
      technology_class: ['G06N', 'H02P'],
      status: 'active',
      detection_date: '2024-01-20',
      npe_flag: false,
      entity_type: 'Competitor',
      priority_score: 62,
    },
    {
      id: '5',
      patent_number: 'US-2023-0567890',
      title: 'Advanced LIDAR Signal Processing for Obstacle Detection',
      applicant: 'SensorTech Ventures',
      filing_date: '2023-08-20',
      jurisdiction: 'US',
      severity: 'medium',
      overlap_score: 55,
      affected_products: ['LIDAR Sensor Array'],
      technology_class: ['G01S', 'G06T'],
      status: 'monitoring',
      detection_date: '2024-01-18',
      npe_flag: true,
      entity_type: 'NPE',
      priority_score: 58,
    },
    {
      id: '6',
      patent_number: 'US-2024-0678901',
      title: 'Energy-Efficient Power Distribution Network for Data Centers',
      applicant: 'GreenData Inc',
      filing_date: '2024-01-10',
      jurisdiction: 'US',
      severity: 'low',
      overlap_score: 42,
      affected_products: ['Power Manager'],
      technology_class: ['H02J', 'G06F'],
      status: 'active',
      detection_date: '2024-02-03',
      npe_flag: false,
      entity_type: 'Competitor',
      priority_score: 45,
    },
    {
      id: '7',
      patent_number: 'CN-2023-0789012',
      title: 'Integrated Solar Panel with Smart Grid Communication',
      applicant: 'Solar Innovations Ltd',
      filing_date: '2023-07-15',
      jurisdiction: 'CN',
      severity: 'low',
      overlap_score: 38,
      affected_products: ['Solar Controller'],
      technology_class: ['H02S', 'H04L'],
      status: 'monitoring',
      detection_date: '2024-01-15',
      npe_flag: false,
      entity_type: 'Competitor',
      priority_score: 40,
    },
    {
      id: '8',
      patent_number: 'US-2024-0890123',
      title: 'Real-Time Video Analytics for Traffic Management',
      applicant: 'SmartCity Patents LLC',
      filing_date: '2024-01-25',
      jurisdiction: 'US',
      severity: 'critical',
      overlap_score: 82,
      affected_products: ['Traffic AI System'],
      technology_class: ['G06V', 'G08G'],
      status: 'active',
      detection_date: '2024-02-04',
      npe_flag: true,
      entity_type: 'NPE',
      priority_score: 88,
    },
    {
      id: '9',
      patent_number: 'US-2023-0901234',
      title: 'Cybersecurity Framework for IoT Device Networks',
      applicant: 'CyberDefense Technologies',
      filing_date: '2023-11-30',
      jurisdiction: 'US',
      severity: 'high',
      overlap_score: 70,
      affected_products: ['IoT Security Suite'],
      technology_class: ['H04L', 'G06F'],
      status: 'active',
      detection_date: '2024-01-30',
      npe_flag: false,
      entity_type: 'Competitor',
      priority_score: 75,
    },
  ]

  // Filter threats
  const filteredThreats = allThreats.filter((threat) => {
    const matchesSearch =
      searchQuery === '' ||
      threat.patent_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      threat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      threat.applicant.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesSeverity = selectedSeverity === 'all' || threat.severity === selectedSeverity
    const matchesEntityType = selectedEntityType === 'all' || threat.entity_type === selectedEntityType
    const matchesStatus = selectedStatus === 'all' || threat.status === selectedStatus

    return matchesSearch && matchesSeverity && matchesEntityType && matchesStatus
  })

  // Pagination
  const totalPages = Math.ceil(filteredThreats.length / itemsPerPage)
  const paginatedThreats = filteredThreats.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleGenerateReport = (id: string) => {
    console.log('Generate report for threat:', id)
  }

  const handleSendAlert = (id: string) => {
    console.log('Send alert for threat:', id)
  }

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Threat Dashboard</h1>
            <p className="text-gray-400">
              Comprehensive view of all detected patent threats
            </p>
          </div>

          {/* Filters */}
          <Card className="bg-gray-800 border-gray-700 mb-6">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FiFilter className="w-5 h-5 mr-2" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Search */}
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search patents, applicants..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-gray-700 border-gray-600 text-white"
                  />
                </div>

                {/* Severity Filter */}
                <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="All Severities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severities</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                {/* Entity Type Filter */}
                <Select value={selectedEntityType} onValueChange={setSelectedEntityType}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="All Entity Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Entity Types</SelectItem>
                    <SelectItem value="NPE">NPE</SelectItem>
                    <SelectItem value="Competitor">Competitor</SelectItem>
                    <SelectItem value="University">University</SelectItem>
                    <SelectItem value="Individual">Individual</SelectItem>
                  </SelectContent>
                </Select>

                {/* Status Filter */}
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="monitoring">Monitoring</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="dismissed">Dismissed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-6">
            <div className="text-gray-400">
              Showing {paginatedThreats.length} of {filteredThreats.length} threats
            </div>
            <Button variant="outline" className="bg-gray-800 border-gray-700 hover:bg-gray-700">
              <FiDownload className="w-4 h-4 mr-2" />
              Export Results
            </Button>
          </div>

          {/* Threats Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
            {paginatedThreats.map((threat) => (
              <ThreatCard
                key={threat.id}
                threat={threat}
                onGenerateReport={handleGenerateReport}
                onSendAlert={handleSendAlert}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2">
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="bg-gray-800 border-gray-700 hover:bg-gray-700"
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={page === currentPage ? 'default' : 'outline'}
                  onClick={() => setCurrentPage(page)}
                  className={
                    page === currentPage
                      ? 'bg-blue-500 hover:bg-blue-600'
                      : 'bg-gray-800 border-gray-700 hover:bg-gray-700'
                  }
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="bg-gray-800 border-gray-700 hover:bg-gray-700"
              >
                Next
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
