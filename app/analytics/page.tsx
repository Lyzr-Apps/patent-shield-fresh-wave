'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { MetricCard } from '@/components/dashboard/MetricCard'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  FiBarChart2,
  FiTrendingUp,
  FiAlertTriangle,
  FiFileText,
  FiDollarSign,
} from 'react-icons/fi'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

export default function AnalyticsPage() {
  // Monthly metrics data
  const monthlyData = [
    { month: 'Aug', scans: 1205, threats: 42, reports: 38, cost_avoided: 180000 },
    { month: 'Sep', scans: 1289, threats: 48, reports: 44, cost_avoided: 220000 },
    { month: 'Oct', scans: 1354, threats: 51, reports: 47, cost_avoided: 285000 },
    { month: 'Nov', scans: 1423, threats: 45, reports: 42, cost_avoided: 310000 },
    { month: 'Dec', scans: 1487, threats: 53, reports: 49, cost_avoided: 340000 },
    { month: 'Jan', scans: 1521, threats: 50, reports: 46, cost_avoided: 395000 },
  ]

  // Threat trends data
  const threatTrendsData = [
    { month: 'Aug', critical: 2, high: 6, medium: 14, low: 20 },
    { month: 'Sep', critical: 3, high: 7, medium: 16, low: 22 },
    { month: 'Oct', critical: 2, high: 9, medium: 18, low: 22 },
    { month: 'Nov', critical: 1, high: 8, medium: 15, low: 21 },
    { month: 'Dec', critical: 4, high: 9, medium: 17, low: 23 },
    { month: 'Jan', critical: 3, high: 8, medium: 15, low: 24 },
  ]

  // Severity distribution for pie chart
  const severityDistribution = [
    { name: 'Critical', value: 3, color: '#DC2626' },
    { name: 'High', value: 8, color: '#F59E0B' },
    { name: 'Medium', value: 15, color: '#FB923C' },
    { name: 'Low', value: 24, color: '#10B981' },
  ]

  // Technology class distribution
  const technologyDistribution = [
    { class: 'H01M', name: 'Battery Tech', count: 18 },
    { class: 'B60L', name: 'EV Systems', count: 15 },
    { class: 'G05D', name: 'Autonomous', count: 12 },
    { class: 'H02J', name: 'Power Dist', count: 9 },
    { class: 'G06N', name: 'ML/AI', count: 8 },
    { class: 'Other', name: 'Other', count: 7 },
  ]

  // ROI metrics
  const roiMetrics = {
    total_investment: 150000,
    litigation_avoided: 2450000,
    roi_percentage: 1533,
  }

  const currentMonthMetrics = {
    scans: 1521,
    threats: 50,
    reports: 46,
    cost_avoided: 395000,
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Analytics & Insights</h1>
              <p className="text-gray-400">
                Performance metrics, ROI tracking, and trend analysis
              </p>
            </div>
            <Select defaultValue="6months">
              <SelectTrigger className="w-48 bg-gray-800 border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Last Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Current Month Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Scans This Month"
              value={currentMonthMetrics.scans.toLocaleString()}
              icon={<FiBarChart2 className="w-8 h-8" />}
              trend={{ value: 7, direction: 'up' }}
            />
            <MetricCard
              title="Threats Detected"
              value={currentMonthMetrics.threats}
              icon={<FiAlertTriangle className="w-8 h-8" />}
              trend={{ value: 6, direction: 'down' }}
            />
            <MetricCard
              title="Reports Generated"
              value={currentMonthMetrics.reports}
              icon={<FiFileText className="w-8 h-8" />}
              trend={{ value: 10, direction: 'up' }}
            />
            <MetricCard
              title="Cost Avoided"
              value={formatCurrency(currentMonthMetrics.cost_avoided)}
              icon={<FiDollarSign className="w-8 h-8" />}
              trend={{ value: 27, direction: 'up' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Scans & Threats Over Time */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Scans & Threats Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#F3F4F6' }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="scans"
                      stroke="#0066FF"
                      strokeWidth={2}
                      dot={{ fill: '#0066FF' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="threats"
                      stroke="#DC2626"
                      strokeWidth={2}
                      dot={{ fill: '#DC2626' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Cost Avoided Trend */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Estimated Cost Avoided</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#F3F4F6' }}
                      formatter={(value: number) => formatCurrency(value)}
                    />
                    <Legend />
                    <Bar dataKey="cost_avoided" fill="#10B981" name="Cost Avoided" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Threat Severity Trends */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Threat Severity Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={threatTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#F3F4F6' }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="critical"
                      stroke="#DC2626"
                      strokeWidth={2}
                      name="Critical"
                    />
                    <Line
                      type="monotone"
                      dataKey="high"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      name="High"
                    />
                    <Line
                      type="monotone"
                      dataKey="medium"
                      stroke="#FB923C"
                      strokeWidth={2}
                      name="Medium"
                    />
                    <Line
                      type="monotone"
                      dataKey="low"
                      stroke="#10B981"
                      strokeWidth={2}
                      name="Low"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Severity Distribution */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Current Severity Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={severityDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {severityDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Technology Class Distribution */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Threats by Technology Class</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={technologyDistribution} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis type="number" stroke="#9CA3AF" />
                    <YAxis dataKey="class" type="category" stroke="#9CA3AF" width={80} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#F3F4F6' }}
                    />
                    <Bar dataKey="count" fill="#0066FF" name="Threats" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* ROI Metrics */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Return on Investment (ROI)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center p-6 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-lg border border-blue-500/30">
                    <div className="text-5xl font-bold text-white mb-2">
                      {roiMetrics.roi_percentage}%
                    </div>
                    <div className="text-sm text-gray-300">Total ROI</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <div className="text-sm text-gray-400 mb-1">Total Investment</div>
                      <div className="text-2xl font-bold text-white">
                        {formatCurrency(roiMetrics.total_investment)}
                      </div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg">
                      <div className="text-sm text-gray-400 mb-1">Litigation Avoided</div>
                      <div className="text-2xl font-bold text-green-500">
                        {formatCurrency(roiMetrics.litigation_avoided)}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">False Positive Rate</span>
                      <span className="text-lg font-bold text-green-500">3.2%</span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: '3.2%' }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      Low false positive rate indicates high accuracy
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
