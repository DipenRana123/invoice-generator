'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { dashboardService, authService } from '@/lib/services'

export default function Home() {
  const router = useRouter()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is authenticated
    if (!authService.isAuthenticated()) {
      router.push('/auth/login')
      return
    }

    // Get user info from localStorage
    const currentUser = authService.getCurrentUser()
    setUser(currentUser)

    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        const data = await dashboardService.getStats()
        console.log('Dashboard data received:', data)
        setStats(data)
        setError(null)
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err)
        // If 401 error, redirect to login
        if (err.response?.status === 401) {
          authService.logout()
          return
        }
        setError('Failed to load dashboard data')
        // Fallback to empty data
        setStats({
          totalInvoices: 0,
          pending: 0,
          paid: 0,
          overdue: 0,
          totalRevenue: 0,
          thisMonth: 0,
          totalClients: 0,
          activeClients: 0
        })
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [router])

  const recentInvoices = stats?.recentInvoices || []
  const topClients = stats?.topClients || []
  const monthlyRevenue = stats?.monthlyRevenue || []

  // Get revenue chart data from backend
  const getRevenueChartData = () => {
    if (monthlyRevenue.length === 0) {
      return []
    }
    
    // Find max revenue to scale the chart
    const maxRevenue = Math.max(...monthlyRevenue.map(m => m.revenue), 1)
    
    return monthlyRevenue.map((data) => {
      if (data.revenue === 0) {
        return {
          month: data.month,
          value: 0,
          amount: data.revenue,
          hasData: false
        }
      }
      
      // Calculate percentage relative to max
      const percentage = (data.revenue / maxRevenue) * 100
      
      // Set minimum threshold based on the percentage
      // If it's very small compared to max, boost it to at least 15%
      let displayValue = percentage
      if (percentage > 0 && percentage < 15) {
        displayValue = 15 + (percentage / 15) * 10 // Scale between 15-25%
      }
      
      return {
        month: data.month,
        value: displayValue,
        amount: data.revenue,
        hasData: true
      }
    })
  }

  const getStatusVariant = (status) => {
    const variants = {
      paid: 'default',
      pending: 'secondary',
      overdue: 'destructive',
    }
    return variants[status] || 'secondary'
  }

  const getStatusLabel = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with User Info */}
        <div className="mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-600 mt-1">
              Welcome back, {user?.name || 'User'}! Here's your business overview.
            </p>
          </div>
          
          {user && user.companyName && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {user.companyName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-blue-900">{user.companyName}</p>
                    <p className="text-xs text-blue-700">{user.companyEmail || user.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-slate-600">Loading dashboard...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Dashboard Content */}
        {!loading && stats && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs">Total Invoices</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-slate-900">{stats.totalInvoices || 0}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs">Pending</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-amber-600">{stats.pending || 0}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs">Paid</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-emerald-600">{stats.paid || 0}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs">Overdue</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-red-600">{stats.overdue || 0}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs">Total Clients</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-blue-600">{stats.totalClients || 0}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs">Active Clients</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-purple-600">{stats.activeClients || 0}</p>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardDescription>Total Revenue</CardDescription>
                  <CardTitle className="text-4xl">${(stats.totalRevenue || 0).toLocaleString()}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-600">All paid invoices</p>
                    <div className="flex items-center text-emerald-600 text-sm font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Paid
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardDescription>Pending Revenue</CardDescription>
                  <CardTitle className="text-4xl text-amber-600">${(stats.pendingRevenue || 0).toLocaleString()}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-600">Awaiting payment</p>
                    <div className="flex items-center text-amber-600 text-sm font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Pending
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardDescription>Overdue Revenue</CardDescription>
                  <CardTitle className="text-4xl text-red-600">${(stats.overdueRevenue || 0).toLocaleString()}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-600">Past due date</p>
                    <div className="flex items-center text-red-600 text-sm font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Overdue
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Revenue Overview</CardTitle>
                  <CardDescription>Monthly revenue for last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  {getRevenueChartData().length > 0 ? (
                    <div className="h-64 flex items-end justify-between gap-2 px-2">
                      {getRevenueChartData().map((data, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center min-w-0">
                          <div 
                            className={`w-full rounded-t transition-all cursor-pointer relative group ${
                              data.hasData 
                                ? 'bg-gradient-to-t from-blue-500 to-blue-300 hover:from-blue-600 hover:to-blue-400' 
                                : 'bg-slate-200'
                            }`}
                            style={{ 
                              height: data.hasData ? `${data.value}%` : '4px',
                              minHeight: data.hasData ? '30px' : '4px'
                            }}
                          >
                            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                              ${data.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                          </div>
                          <p className="text-xs text-slate-600 mt-2 font-medium truncate w-full text-center">{data.month}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-64 flex items-center justify-center text-slate-500">
                      <div className="text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p className="text-sm">No revenue data available</p>
                        <p className="text-xs text-slate-400 mt-1">Create and mark invoices as paid to see data</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Top Clients */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-lg">Top Clients</CardTitle>
                      <CardDescription>By total revenue generated</CardDescription>
                    </div>
                    <Link href="/clients">
                      <Button variant="link" className="p-0 h-auto text-blue-600 text-sm">View all →</Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topClients.length > 0 ? topClients.map((client, index) => {
                      const totalRevenue = topClients.reduce((sum, c) => sum + c.amount, 0)
                      const percentage = totalRevenue > 0 ? (client.amount / totalRevenue) * 100 : 0
                      return (
                        <div key={index}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                                index === 0 ? 'bg-blue-600' : 
                                index === 1 ? 'bg-emerald-500' : 
                                index === 2 ? 'bg-purple-500' : 
                                index === 3 ? 'bg-amber-500' : 'bg-slate-400'
                              }`}>
                                {index + 1}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-900">{client.name}</p>
                                <p className="text-xs text-slate-500">{client.invoices} invoices</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-slate-900">${client.amount.toLocaleString()}</p>
                              <p className="text-xs text-slate-500">{percentage.toFixed(1)}%</p>
                            </div>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                index === 0 ? 'bg-blue-600' : 
                                index === 1 ? 'bg-emerald-500' : 
                                index === 2 ? 'bg-purple-500' : 
                                index === 3 ? 'bg-amber-500' : 'bg-slate-400'
                              }`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      )
                    }) : (
                      <p className="text-sm text-slate-500 text-center py-4">No client data available</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Invoices */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Recent Invoices</CardTitle>
                    <Link href="/invoices">
                      <Button variant="link" className="p-0 h-auto text-blue-600">View all →</Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-sm text-slate-600 border-b">
                          <th className="pb-3 font-medium">Invoice</th>
                          <th className="pb-3 font-medium">Client</th>
                          <th className="pb-3 font-medium">Amount</th>
                          <th className="pb-3 font-medium">Status</th>
                          <th className="pb-3 font-medium">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentInvoices.length > 0 ? recentInvoices.map((invoice) => (
                          <tr key={invoice.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                            <td className="py-4">
                              <Link href={`/invoice/${invoice.id}`} className="text-blue-600 hover:text-blue-700 font-medium">
                                {invoice.invoiceNumber}
                              </Link>
                            </td>
                            <td className="py-4 text-slate-900">{invoice.clientName}</td>
                            <td className="py-4 text-slate-900 font-medium">${invoice.total.toLocaleString()}</td>
                            <td className="py-4">
                              <Badge variant={getStatusVariant(invoice.status)}>
                                {getStatusLabel(invoice.status)}
                              </Badge>
                            </td>
                            <td className="py-4 text-slate-600 text-sm">{invoice.date}</td>
                          </tr>
                        )) : (
                          <tr>
                            <td colSpan="5" className="py-8 text-center text-slate-500">
                              No recent invoices
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Frequently used features</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Button
                      onClick={() => router.push('/invoice/new')}
                      className="w-full justify-start"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Create Invoice
                    </Button>
                    <Button
                      onClick={() => router.push('/clients')}
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Manage Clients
                    </Button>
                    <Button
                      onClick={() => router.push('/products')}
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      Manage Products
                    </Button>
                    <Button
                      onClick={() => router.push('/templates')}
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                      Browse Templates
                    </Button>
                    <Button
                      onClick={() => router.push('/settings')}
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Settings
                    </Button>
                  </div>

                  {/* Tips Section */}
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                    <div className="flex">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <h3 className="font-semibold text-blue-900 text-sm mb-1">Quick Tip</h3>
                        <p className="text-blue-800 text-xs">
                          Set up your company details in Settings to streamline invoice creation.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </main>
  )
}