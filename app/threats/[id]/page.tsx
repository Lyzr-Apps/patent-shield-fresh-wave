'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { SeverityBadge } from '@/components/threats/SeverityBadge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { callAIAgent } from '@/lib/aiAgent'
import { AGENT_IDS, ThreatDetail, ClaimAnalysis, PriorArtCitation } from '@/lib/types'
import {
  FiArrowLeft,
  FiDownload,
  FiBell,
  FiAlertCircle,
  FiFileText,
  FiExternalLink,
  FiBookmark,
} from 'react-icons/fi'

export default function ThreatDetailPage() {
  const params = useParams()
  const threatId = params.id as string

  const [sendingAlert, setSendingAlert] = useState(false)
  const [generatingReport, setGeneratingReport] = useState(false)

  // Mock threat detail data
  const threatDetail: ThreatDetail = {
    id: threatId,
    patent_number: 'US-2024-0123456',
    title: 'Battery Management System with Predictive Thermal Control',
    applicant: 'TechPatent LLC',
    filing_date: '2024-01-15',
    publication_date: '2024-07-25',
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
    applicant_profile: {
      name: 'TechPatent LLC',
      entity_type: 'NPE',
      litigation_history: {
        total_cases: 47,
        cases_won: 28,
        cases_lost: 12,
        active_cases: 7,
      },
      patent_portfolio: {
        total_patents: 312,
        active_patents: 245,
        technology_areas: ['Battery Technology', 'Power Management', 'Thermal Control'],
      },
      npe_indicators: {
        is_npe: true,
        confidence_score: 0.92,
        risk_level: 'critical',
      },
    },
    claim_analysis: [
      {
        claim_number: 1,
        claim_text:
          'A battery management system comprising: a thermal sensor array; a predictive algorithm for determining battery temperature trends; and a cooling control module responsive to predicted thermal conditions.',
        overlap_score: 92,
        matched_product: 'EV Battery Pack',
        matched_features: [
          'Thermal Sensor Network',
          'Predictive Temperature Algorithm',
          'Active Cooling Controller',
        ],
        semantic_similarity: 0.89,
        risk_assessment: 'critical',
      },
      {
        claim_number: 2,
        claim_text:
          'The system of claim 1, wherein the predictive algorithm uses machine learning to forecast thermal events based on historical usage patterns.',
        overlap_score: 85,
        matched_product: 'EV Battery Pack',
        matched_features: ['ML-Based Temperature Prediction', 'Usage Pattern Analysis'],
        semantic_similarity: 0.83,
        risk_assessment: 'high',
      },
      {
        claim_number: 3,
        claim_text:
          'The system of claim 1, further comprising a communication interface for transmitting thermal status to a remote monitoring system.',
        overlap_score: 78,
        matched_product: 'Thermal Controller',
        matched_features: ['Wireless Communication Module', 'Remote Monitoring Interface'],
        semantic_similarity: 0.76,
        risk_assessment: 'high',
      },
    ],
    prior_art_citations: [
      {
        id: '1',
        reference_type: 'patent',
        reference_number: 'US-2020-0987654',
        title: 'Thermal Management for Lithium-Ion Battery Systems',
        publication_date: '2020-05-12',
        relevance_score: 0.88,
        invalidation_potential: 'high',
        key_excerpts: [
          'Discloses predictive thermal control using temperature sensors and cooling systems',
          'Describes machine learning algorithms for battery temperature forecasting',
        ],
      },
      {
        id: '2',
        reference_type: 'publication',
        reference_number: 'IEEE-2019-TPEL-45678',
        title: 'Predictive Thermal Control Strategies for Electric Vehicle Batteries',
        publication_date: '2019-08-20',
        relevance_score: 0.82,
        invalidation_potential: 'high',
        key_excerpts: [
          'Published thermal prediction algorithms similar to claimed invention',
          'Shows prior art for sensor-based temperature monitoring systems',
        ],
      },
      {
        id: '3',
        reference_type: 'patent',
        reference_number: 'EP-2018-1234567',
        title: 'Battery Cooling System with Remote Monitoring',
        publication_date: '2018-11-05',
        relevance_score: 0.75,
        invalidation_potential: 'medium',
        key_excerpts: [
          'Describes wireless communication for battery thermal status',
          'Discloses remote monitoring capabilities for battery systems',
        ],
      },
    ],
    semantic_analysis: {
      product_claim_mapping: [
        {
          product: 'EV Battery Pack',
          claims: [1, 2],
          similarity_score: 0.89,
        },
        {
          product: 'Thermal Controller',
          claims: [1, 3],
          similarity_score: 0.78,
        },
      ],
      key_terms: [
        'thermal sensor',
        'predictive algorithm',
        'battery management',
        'cooling control',
        'machine learning',
      ],
      technology_overlap: [
        'Predictive thermal control systems',
        'ML-based temperature forecasting',
        'Active cooling management',
      ],
    },
    prior_art_report: {
      url: '/reports/prior-art-us-2024-0123456.pdf',
      generated_date: '2024-02-05',
      summary:
        'Comprehensive prior art analysis identifying 3 high-relevance references with strong invalidation potential.',
    },
  }

  const handleSendAlert = async () => {
    setSendingAlert(true)
    try {
      const result = await callAIAgent(
        `Send high-priority alert for patent threat ${threatDetail.patent_number}. Severity: ${threatDetail.severity}. Overlap: ${threatDetail.overlap_score}%. Affected products: ${threatDetail.affected_products.join(', ')}.`,
        AGENT_IDS.NOTIFICATION
      )

      if (result.success) {
        console.log('Alert sent successfully:', result.response)
      }
    } catch (error) {
      console.error('Error sending alert:', error)
    } finally {
      setSendingAlert(false)
    }
  }

  const handleGenerateReport = async () => {
    setGeneratingReport(true)
    try {
      const result = await callAIAgent(
        `Generate comprehensive prior art report for patent ${threatDetail.patent_number}`,
        AGENT_IDS.DOCUMENT_GENERATOR
      )

      if (result.success) {
        console.log('Report generated:', result.response)
      }
    } catch (error) {
      console.error('Error generating report:', error)
    } finally {
      setGeneratingReport(false)
    }
  }

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          {/* Back Navigation */}
          <Link href="/threats" className="inline-flex items-center text-blue-500 hover:text-blue-400 mb-6">
            <FiArrowLeft className="w-4 h-4 mr-2" />
            Back to Threats
          </Link>

          {/* Patent Header */}
          <Card className="bg-gray-800 border-gray-700 mb-6">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <SeverityBadge severity={threatDetail.severity} />
                    {threatDetail.npe_flag && (
                      <span className="px-3 py-1 text-sm font-medium bg-red-500/10 text-red-400 rounded border border-red-500/20">
                        NPE
                      </span>
                    )}
                    <span className="px-3 py-1 text-sm font-medium bg-gray-700 text-gray-300 rounded">
                      {threatDetail.jurisdiction}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-white mb-2">
                    {threatDetail.patent_number}
                  </h1>
                  <p className="text-lg text-gray-300 mb-4">{threatDetail.title}</p>
                  <div className="grid grid-cols-3 gap-6 text-sm">
                    <div>
                      <div className="text-gray-400">Applicant</div>
                      <div className="text-white font-medium">{threatDetail.applicant}</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Filing Date</div>
                      <div className="text-white font-medium">
                        {new Date(threatDetail.filing_date).toLocaleDateString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-400">Publication Date</div>
                      <div className="text-white font-medium">
                        {threatDetail.publication_date
                          ? new Date(threatDetail.publication_date).toLocaleDateString()
                          : 'Pending'}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center ml-6">
                  <div className="text-5xl font-bold text-white mb-1">
                    {threatDetail.overlap_score}%
                  </div>
                  <div className="text-sm text-gray-400">Overlap Score</div>
                </div>
              </div>

              {/* Affected Products */}
              <div className="pt-4 border-t border-gray-700">
                <div className="text-sm text-gray-400 mb-2">Affected Products</div>
                <div className="flex flex-wrap gap-2">
                  {threatDetail.affected_products.map((product, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded text-sm"
                    >
                      {product}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 mt-6">
                <Button
                  onClick={handleSendAlert}
                  disabled={sendingAlert}
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                >
                  <FiBell className="w-4 h-4 mr-2" />
                  {sendingAlert ? 'Sending...' : 'Send Alert'}
                </Button>
                <Button
                  onClick={handleGenerateReport}
                  disabled={generatingReport}
                  variant="outline"
                  className="bg-gray-700 border-gray-600 hover:bg-gray-600"
                >
                  <FiFileText className="w-4 h-4 mr-2" />
                  {generatingReport ? 'Generating...' : 'Generate Report'}
                </Button>
                <Button variant="outline" className="bg-gray-700 border-gray-600 hover:bg-gray-600">
                  <FiBookmark className="w-4 h-4 mr-2" />
                  Add to Watchlist
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tabs */}
              <Tabs defaultValue="claims" className="w-full">
                <TabsList className="bg-gray-800 border-gray-700">
                  <TabsTrigger value="claims">Claim Analysis</TabsTrigger>
                  <TabsTrigger value="semantic">Semantic Analysis</TabsTrigger>
                  <TabsTrigger value="prior-art">Prior Art</TabsTrigger>
                </TabsList>

                {/* Claim Analysis Tab */}
                <TabsContent value="claims">
                  <Card className="bg-gray-800 border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white">Claim-by-Claim Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {threatDetail.claim_analysis.map((claim) => (
                          <Card key={claim.claim_number} className="bg-gray-700 border-gray-600">
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <span className="text-sm font-semibold text-white">
                                    Claim {claim.claim_number}
                                  </span>
                                  <SeverityBadge severity={claim.risk_assessment} />
                                </div>
                                <div className="text-right">
                                  <div className="text-xl font-bold text-white">
                                    {claim.overlap_score}%
                                  </div>
                                  <div className="text-xs text-gray-400">Overlap</div>
                                </div>
                              </div>
                              <p className="text-sm text-gray-300 mb-3 italic">
                                {claim.claim_text}
                              </p>
                              <div className="space-y-2">
                                <div>
                                  <span className="text-xs text-gray-400">Matched Product: </span>
                                  <span className="text-sm text-white">
                                    {claim.matched_product}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-xs text-gray-400">
                                    Matched Features:{' '}
                                  </span>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {claim.matched_features.map((feature, idx) => (
                                      <span
                                        key={idx}
                                        className="px-2 py-1 text-xs bg-blue-500/10 text-blue-400 rounded"
                                      >
                                        {feature}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Semantic Analysis Tab */}
                <TabsContent value="semantic">
                  <Card className="bg-gray-800 border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white">Semantic Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Product-Claim Mapping */}
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-3">
                          Product-to-Claim Mapping
                        </h3>
                        <div className="space-y-3">
                          {threatDetail.semantic_analysis.product_claim_mapping.map(
                            (mapping, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between p-3 bg-gray-700 rounded"
                              >
                                <div>
                                  <div className="text-white font-medium">{mapping.product}</div>
                                  <div className="text-sm text-gray-400">
                                    Claims: {mapping.claims.join(', ')}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-lg font-bold text-white">
                                    {Math.round(mapping.similarity_score * 100)}%
                                  </div>
                                  <div className="text-xs text-gray-400">Similarity</div>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>

                      {/* Key Terms */}
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-3">Key Terms</h3>
                        <div className="flex flex-wrap gap-2">
                          {threatDetail.semantic_analysis.key_terms.map((term, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded text-sm"
                            >
                              {term}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Technology Overlap */}
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-3">
                          Technology Overlap
                        </h3>
                        <ul className="space-y-2">
                          {threatDetail.semantic_analysis.technology_overlap.map((tech, idx) => (
                            <li key={idx} className="flex items-start text-sm text-gray-300">
                              <FiAlertCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Prior Art Tab */}
                <TabsContent value="prior-art">
                  <Card className="bg-gray-800 border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white">Prior Art Evidence</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {threatDetail.prior_art_citations.map((citation) => (
                        <Card key={citation.id} className="bg-gray-700 border-gray-600">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="px-2 py-0.5 text-xs bg-gray-600 text-gray-300 rounded">
                                    {citation.reference_type.toUpperCase()}
                                  </span>
                                  <span className="text-sm font-semibold text-white">
                                    {citation.reference_number}
                                  </span>
                                </div>
                                <h4 className="text-sm font-medium text-white mb-2">
                                  {citation.title}
                                </h4>
                                <div className="text-xs text-gray-400 mb-3">
                                  Published:{' '}
                                  {new Date(citation.publication_date).toLocaleDateString()}
                                </div>
                              </div>
                              <div className="text-right ml-4">
                                <div className="text-lg font-bold text-white">
                                  {Math.round(citation.relevance_score * 100)}%
                                </div>
                                <div className="text-xs text-gray-400">Relevance</div>
                              </div>
                            </div>
                            <div className="mb-3">
                              <span
                                className={`px-2 py-1 text-xs font-medium rounded ${
                                  citation.invalidation_potential === 'high'
                                    ? 'bg-green-500/10 text-green-400'
                                    : citation.invalidation_potential === 'medium'
                                    ? 'bg-amber-500/10 text-amber-400'
                                    : 'bg-gray-600 text-gray-300'
                                }`}
                              >
                                {citation.invalidation_potential.toUpperCase()} Invalidation
                                Potential
                              </span>
                            </div>
                            <div className="space-y-2">
                              {citation.key_excerpts.map((excerpt, idx) => (
                                <div
                                  key={idx}
                                  className="text-xs text-gray-300 pl-3 border-l-2 border-blue-500"
                                >
                                  {excerpt}
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}

                      {/* Prior Art Report */}
                      {threatDetail.prior_art_report && (
                        <Card className="bg-blue-500/10 border-blue-500/20">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-semibold text-white mb-1">
                                  Auto-Generated Prior Art Report
                                </h4>
                                <p className="text-xs text-gray-300 mb-2">
                                  {threatDetail.prior_art_report.summary}
                                </p>
                                <div className="text-xs text-gray-400">
                                  Generated:{' '}
                                  {new Date(
                                    threatDetail.prior_art_report.generated_date
                                  ).toLocaleDateString()}
                                </div>
                              </div>
                              <Button
                                size="sm"
                                className="bg-blue-500 hover:bg-blue-600 text-white ml-4"
                              >
                                <FiDownload className="w-4 h-4 mr-2" />
                                Download PDF
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Applicant Profile */}
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Applicant Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Entity Type</div>
                    <div className="text-white font-medium">
                      {threatDetail.applicant_profile.entity_type}
                    </div>
                  </div>

                  {/* NPE Risk */}
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-red-400">NPE Risk</span>
                      <SeverityBadge
                        severity={threatDetail.applicant_profile.npe_indicators.risk_level}
                      />
                    </div>
                    <div className="text-2xl font-bold text-white">
                      {Math.round(
                        threatDetail.applicant_profile.npe_indicators.confidence_score * 100
                      )}
                      %
                    </div>
                    <div className="text-xs text-gray-400">Confidence Score</div>
                  </div>

                  {/* Litigation History */}
                  <div>
                    <div className="text-sm font-semibold text-white mb-2">
                      Litigation History
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Total Cases</span>
                        <span className="text-white font-medium">
                          {threatDetail.applicant_profile.litigation_history.total_cases}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Cases Won</span>
                        <span className="text-green-400 font-medium">
                          {threatDetail.applicant_profile.litigation_history.cases_won}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Cases Lost</span>
                        <span className="text-red-400 font-medium">
                          {threatDetail.applicant_profile.litigation_history.cases_lost}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Active Cases</span>
                        <span className="text-amber-400 font-medium">
                          {threatDetail.applicant_profile.litigation_history.active_cases}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Patent Portfolio */}
                  <div>
                    <div className="text-sm font-semibold text-white mb-2">
                      Patent Portfolio
                    </div>
                    <div className="space-y-2 text-sm mb-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Total Patents</span>
                        <span className="text-white font-medium">
                          {threatDetail.applicant_profile.patent_portfolio.total_patents}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Active Patents</span>
                        <span className="text-white font-medium">
                          {threatDetail.applicant_profile.patent_portfolio.active_patents}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Technology Areas</div>
                      <div className="flex flex-wrap gap-1">
                        {threatDetail.applicant_profile.patent_portfolio.technology_areas.map(
                          (area, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 text-xs bg-gray-700 text-gray-300 rounded"
                            >
                              {area}
                            </span>
                          )
                        )}
                      </div>
                    </div>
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
