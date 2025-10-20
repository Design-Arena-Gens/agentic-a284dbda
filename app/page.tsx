'use client'

import { useState } from 'react'
import { format, subDays } from 'date-fns'
import { TrendingUp, TrendingDown, Users, DollarSign, Target, Calendar, Printer } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, FunnelChart, Funnel, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'

type UserRole = 'admin' | 'manager' | 'sales_rep'

interface SalesRep {
  id: number
  name: string
  totalSales: number
  deals: number
  conversionRate: number
  avgDealSize: number
  trend: 'up' | 'down'
  trendPercent: number
}

export default function Dashboard() {
  const [userRole] = useState<UserRole>('admin')
  const [dateRange, setDateRange] = useState({ start: subDays(new Date(), 30), end: new Date() })
  const [sortField, setSortField] = useState<keyof SalesRep>('totalSales')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

  // Mock data
  const kpiData = {
    totalSales: 2847500,
    totalSalesChange: 12.5,
    conversionRate: 34.8,
    conversionRateChange: -2.3,
    avgDealSize: 18950,
    avgDealSizeChange: 8.7,
    totalDeals: 150
  }

  const monthlySalesData = [
    { month: 'Jan', sales: 185000, target: 200000 },
    { month: 'Feb', sales: 225000, target: 220000 },
    { month: 'Mar', sales: 298000, target: 250000 },
    { month: 'Apr', sales: 267000, target: 260000 },
    { month: 'May', sales: 312000, target: 280000 },
    { month: 'Jun', sales: 289000, target: 290000 },
  ]

  const funnelData = [
    { name: 'Leads', value: 1250, fill: '#86efac' },
    { name: 'Qualified', value: 620, fill: '#4ade80' },
    { name: 'Proposal', value: 310, fill: '#22c55e' },
    { name: 'Negotiation', value: 195, fill: '#16a34a' },
    { name: 'Closed Won', value: 150, fill: '#15803d' },
  ]

  const geographicalData = [
    { region: 'North America', sales: 1250000, percentage: 43.9 },
    { region: 'Europe', sales: 850000, percentage: 29.9 },
    { region: 'Asia Pacific', sales: 520000, percentage: 18.3 },
    { region: 'Latin America', sales: 227500, percentage: 7.9 },
  ]

  const salesRepsData: SalesRep[] = [
    { id: 1, name: 'Sarah Johnson', totalSales: 485000, deals: 26, conversionRate: 38.2, avgDealSize: 18650, trend: 'up', trendPercent: 15.2 },
    { id: 2, name: 'Michael Chen', totalSales: 412000, deals: 22, conversionRate: 35.8, avgDealSize: 18727, trend: 'up', trendPercent: 8.5 },
    { id: 3, name: 'Emily Rodriguez', totalSales: 398000, deals: 21, conversionRate: 36.5, avgDealSize: 18952, trend: 'down', trendPercent: -3.2 },
    { id: 4, name: 'David Thompson', totalSales: 375000, deals: 19, conversionRate: 32.1, avgDealSize: 19737, trend: 'up', trendPercent: 12.8 },
    { id: 5, name: 'Jessica Martinez', totalSales: 356000, deals: 18, conversionRate: 33.9, avgDealSize: 19778, trend: 'up', trendPercent: 6.4 },
    { id: 6, name: 'Robert Kim', totalSales: 325000, deals: 17, conversionRate: 31.5, avgDealSize: 19118, trend: 'down', trendPercent: -5.1 },
    { id: 7, name: 'Amanda Foster', totalSales: 298000, deals: 16, conversionRate: 34.2, avgDealSize: 18625, trend: 'up', trendPercent: 9.7 },
    { id: 8, name: 'James Wilson', totalSales: 198500, deals: 11, conversionRate: 29.8, avgDealSize: 18045, trend: 'down', trendPercent: -8.3 },
  ]

  const sortedSalesReps = [...salesRepsData].sort((a, b) => {
    const multiplier = sortDirection === 'asc' ? 1 : -1
    return multiplier * (a[sortField] > b[sortField] ? 1 : -1)
  })

  const handleSort = (field: keyof SalesRep) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="bg-white rounded-lg shadow-sm p-4 md:p-6 mb-6 print-section">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Sales Performance Dashboard</h1>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">User role:</span>
              <span className="capitalize font-medium">{userRole.replace('_', ' ')}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
              <Calendar className="w-4 h-4 text-gray-500" aria-hidden="true" />
              <label htmlFor="date-range" className="sr-only">Date range</label>
              <select
                id="date-range"
                className="bg-transparent border-none text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
                aria-label="Select date range"
              >
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>This year</option>
              </select>
            </div>

            <button
              onClick={handlePrint}
              className="no-print flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label="Print report"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span className="font-medium">Print Report</span>
            </button>
          </div>
        </div>
      </header>

      {/* KPI Cards */}
      <section aria-label="Key Performance Indicators" className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-6 print-section">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Sales</p>
              <p className="text-3xl font-bold text-gray-900">
                ${(kpiData.totalSales / 1000000).toFixed(2)}M
              </p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary-600" aria-hidden="true" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4">
            {kpiData.totalSalesChange > 0 ? (
              <TrendingUp className="w-4 h-4 text-primary-600" aria-hidden="true" />
            ) : (
              <TrendingDown className="w-4 h-4 text-danger-600" aria-hidden="true" />
            )}
            <span className={`text-sm font-medium ${kpiData.totalSalesChange > 0 ? 'text-primary-600' : 'text-danger-600'}`}>
              {Math.abs(kpiData.totalSalesChange)}%
            </span>
            <span className="text-sm text-gray-600">vs last period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 print-section">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Conversion Rate</p>
              <p className="text-3xl font-bold text-gray-900">{kpiData.conversionRate}%</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Target className="w-6 h-6 text-blue-600" aria-hidden="true" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4">
            {kpiData.conversionRateChange > 0 ? (
              <TrendingUp className="w-4 h-4 text-primary-600" aria-hidden="true" />
            ) : (
              <TrendingDown className="w-4 h-4 text-danger-600" aria-hidden="true" />
            )}
            <span className={`text-sm font-medium ${kpiData.conversionRateChange > 0 ? 'text-primary-600' : 'text-danger-600'}`}>
              {Math.abs(kpiData.conversionRateChange)}%
            </span>
            <span className="text-sm text-gray-600">vs last period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 print-section">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Avg Deal Size</p>
              <p className="text-3xl font-bold text-gray-900">
                ${(kpiData.avgDealSize / 1000).toFixed(1)}K
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-600" aria-hidden="true" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4">
            {kpiData.avgDealSizeChange > 0 ? (
              <TrendingUp className="w-4 h-4 text-primary-600" aria-hidden="true" />
            ) : (
              <TrendingDown className="w-4 h-4 text-danger-600" aria-hidden="true" />
            )}
            <span className={`text-sm font-medium ${kpiData.avgDealSizeChange > 0 ? 'text-primary-600' : 'text-danger-600'}`}>
              {Math.abs(kpiData.avgDealSizeChange)}%
            </span>
            <span className="text-sm text-gray-600">vs last period</span>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Sales Trend */}
        <section aria-label="Monthly sales trend" className="bg-white rounded-lg shadow-sm p-6 print-section">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Monthly Sales Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlySalesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="month"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `$${(value / 1000)}K`}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value: number) => `$${(value / 1000).toFixed(0)}K`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#22c55e"
                strokeWidth={3}
                dot={{ fill: '#22c55e', r: 4 }}
                activeDot={{ r: 6 }}
                name="Sales"
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#94a3b8"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#94a3b8', r: 3 }}
                name="Target"
              />
            </LineChart>
          </ResponsiveContainer>
        </section>

        {/* Sales Funnel */}
        <section aria-label="Sales funnel" className="bg-white rounded-lg shadow-sm p-6 print-section">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Sales Funnel</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={funnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                width={100}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>

        {/* Geographical Sales */}
        <section aria-label="Geographical sales distribution" className="bg-white rounded-lg shadow-sm p-6 print-section">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Geographical Sales Distribution</h2>
          <div className="space-y-4">
            {geographicalData.map((region, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{region.region}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-900">
                      ${(region.sales / 1000000).toFixed(2)}M
                    </span>
                    <span className="text-sm text-gray-600">
                      ({region.percentage}%)
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3" role="progressbar" aria-valuenow={region.percentage} aria-valuemin={0} aria-valuemax={100}>
                  <div
                    className="bg-primary-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${region.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section aria-label="Quick statistics" className="bg-white rounded-lg shadow-sm p-6 print-section">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Total Deals Closed</span>
              <span className="text-2xl font-bold text-gray-900">{kpiData.totalDeals}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Active Sales Reps</span>
              <span className="text-2xl font-bold text-gray-900">{salesRepsData.length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Pipeline Value</span>
              <span className="text-2xl font-bold text-gray-900">$4.2M</span>
            </div>
          </div>
        </section>
      </div>

      {/* Sales Leaderboard */}
      <section aria-label="Sales leaderboard" className="bg-white rounded-lg shadow-sm p-6 print-section">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Sales Leaderboard</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-max" role="table">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center gap-1 hover:text-primary-600 focus:outline-none focus:text-primary-600"
                    aria-label={`Sort by name ${sortField === 'name' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                  >
                    Sales Rep
                    {sortField === 'name' && (
                      <span aria-hidden="true">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </button>
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                  <button
                    onClick={() => handleSort('totalSales')}
                    className="flex items-center gap-1 ml-auto hover:text-primary-600 focus:outline-none focus:text-primary-600"
                    aria-label={`Sort by total sales ${sortField === 'totalSales' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                  >
                    Total Sales
                    {sortField === 'totalSales' && (
                      <span aria-hidden="true">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </button>
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                  <button
                    onClick={() => handleSort('deals')}
                    className="flex items-center gap-1 ml-auto hover:text-primary-600 focus:outline-none focus:text-primary-600"
                    aria-label={`Sort by deals ${sortField === 'deals' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                  >
                    Deals
                    {sortField === 'deals' && (
                      <span aria-hidden="true">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </button>
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                  <button
                    onClick={() => handleSort('conversionRate')}
                    className="flex items-center gap-1 ml-auto hover:text-primary-600 focus:outline-none focus:text-primary-600"
                    aria-label={`Sort by conversion rate ${sortField === 'conversionRate' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                  >
                    Conv. Rate
                    {sortField === 'conversionRate' && (
                      <span aria-hidden="true">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </button>
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                  <button
                    onClick={() => handleSort('avgDealSize')}
                    className="flex items-center gap-1 ml-auto hover:text-primary-600 focus:outline-none focus:text-primary-600"
                    aria-label={`Sort by average deal size ${sortField === 'avgDealSize' ? (sortDirection === 'asc' ? 'descending' : 'ascending') : ''}`}
                  >
                    Avg Deal
                    {sortField === 'avgDealSize' && (
                      <span aria-hidden="true">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </button>
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Trend</th>
              </tr>
            </thead>
            <tbody>
              {sortedSalesReps.map((rep, index) => (
                <tr
                  key={rep.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  tabIndex={0}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-bold text-sm">
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-900">{rep.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-gray-900">
                    ${(rep.totalSales / 1000).toFixed(0)}K
                  </td>
                  <td className="py-4 px-4 text-right text-gray-700">{rep.deals}</td>
                  <td className="py-4 px-4 text-right text-gray-700">{rep.conversionRate}%</td>
                  <td className="py-4 px-4 text-right text-gray-700">
                    ${(rep.avgDealSize / 1000).toFixed(1)}K
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {rep.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-primary-600" aria-hidden="true" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-danger-600" aria-hidden="true" />
                      )}
                      <span className={`text-sm font-medium ${rep.trend === 'up' ? 'text-primary-600' : 'text-danger-600'}`}>
                        {rep.trend === 'up' ? '+' : ''}{rep.trendPercent}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-8 text-center text-sm text-gray-600 print-section">
        <p>Generated on {format(new Date(), 'MMMM dd, yyyy HH:mm')}</p>
      </footer>
    </div>
  )
}
