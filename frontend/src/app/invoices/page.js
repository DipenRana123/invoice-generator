'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { invoiceService, authService } from '@/lib/services'

export default function InvoicesPage() {
  const router = useRouter()
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [allInvoices, setAllInvoices] = useState([])
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [invoiceToDelete, setInvoiceToDelete] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Check authentication
    if (!authService.isAuthenticated()) {
      router.push('/auth/login')
      return
    }

    fetchInvoices()
  }, [router])

  const fetchInvoices = async () => {
    try {
      setLoading(true)
      const data = await invoiceService.getAll()
      setAllInvoices(Array.isArray(data) ? data : [])
      setError(null)
    } catch (err) {
      console.error('Failed to fetch invoices:', err)
      if (err.response?.status === 401) {
        authService.logout()
        return
      }
      setError('Failed to load invoices')
      setAllInvoices([])
    } finally {
      setLoading(false)
    }
  }

  // Function handlers
  async function handleEdit(invoiceId) {
    router.push(`/invoice/${invoiceId}`)
  }

  function confirmDelete(invoice) {
    setInvoiceToDelete(invoice)
    setDeleteDialogOpen(true)
  }

  async function handleDelete() {
    if (!invoiceToDelete) return
    
    try {
      await invoiceService.delete(invoiceToDelete.id)
      setAllInvoices(allInvoices.filter(inv => inv.id !== invoiceToDelete.id))
      toast.success('Invoice deleted successfully!')
      setDeleteDialogOpen(false)
      setInvoiceToDelete(null)
    } catch (err) {
      console.error('Failed to delete invoice:', err)
      toast.error('Failed to delete invoice. Please try again.')
    }
  }

  async function handleDownloadPDF(invoiceId) {
    try {
      // This would call the PDF generation endpoint
      toast.info(`PDF download functionality coming soon!\nInvoice: ${invoiceId}`)
    } catch (err) {
      console.error('Failed to download PDF:', err)
      toast.error('Failed to download PDF. Please try again.')
    }
  }

  async function handleSend(invoiceId) {
    try {
      await invoiceService.send(invoiceId)
      toast.success('Invoice sent successfully!')
    } catch (err) {
      console.error('Failed to send invoice:', err)
      toast.error('Failed to send invoice. Please try again.')
    }
  }

  async function handleDuplicate(invoiceId) {
    try {
      const duplicated = await invoiceService.duplicate(invoiceId)
      setAllInvoices([...allInvoices, duplicated])
      toast.success('Invoice duplicated successfully!')
    } catch (err) {
      console.error('Failed to duplicate invoice:', err)
      toast.error('Failed to duplicate invoice. Please try again.')
    }
  }

  

  const getStatusColor = (status) => {
    const colors = {
      paid: 'bg-green-100 text-green-800 border-green-200',
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      overdue: 'bg-red-100 text-red-800 border-red-200',
      draft: 'bg-gray-100 text-gray-800 border-gray-200',
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const filteredInvoices = allInvoices.filter((inv) => {
    const matchesFilter = filter === 'all' || inv.status === filter
    const matchesSearch = (inv.invoiceNumber?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                         (inv.client?.name?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const stats = {
    all: allInvoices.length,
    paid: allInvoices.filter(i => i.status === 'paid').length,
    pending: allInvoices.filter(i => i.status === 'pending').length,
    overdue: allInvoices.filter(i => i.status === 'overdue').length,
    draft: allInvoices.filter(i => i.status === 'draft').length,
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading invoices...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <Card className="p-8 text-center border-red-200 bg-red-50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-lg text-red-900 font-medium mb-2">{error}</p>
            <Button onClick={fetchInvoices} variant="outline" className="mt-4">
              Try Again
            </Button>
          </Card>
        )}

        {/* Main Content */}
        {!loading && !error && (
          <>
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
            <p className="text-gray-600 mt-1">Manage all your invoices in one place</p>
          </div>
          <Link href="/invoice/new">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Invoice
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Status Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: 'All', count: stats.all },
                  { key: 'paid', label: 'Paid', count: stats.paid },
                  { key: 'pending', label: 'Pending', count: stats.pending },
                  { key: 'overdue', label: 'Overdue', count: stats.overdue },
                  { key: 'draft', label: 'Draft', count: stats.draft },
                ].map((tab) => (
                  <Button
                    key={tab.key}
                    onClick={() => setFilter(tab.key)}
                    variant={filter === tab.key ? 'default' : 'outline'}
                    size="sm"
                  >
                    {tab.label} ({tab.count})
                  </Button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full md:w-64">
                <Input
                  placeholder="Search invoices..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Invoices Table */}
        <Card>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12 text-slate-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <p className="text-lg font-medium">No invoices found</p>
                      <p className="text-sm mt-1">Try adjusting your filters or create a new invoice</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell>
                        <Link href={`/invoice/${invoice.id}`} className="text-blue-600 hover:text-blue-700 font-medium">
                          {invoice.invoiceNumber}
                        </Link>
                      </TableCell>
                      <TableCell>{invoice.client?.name || 'N/A'}</TableCell>
                      <TableCell className="font-semibold">${(invoice.total || 0).toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(invoice.status)}>
                          {invoice.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-600 text-sm">{invoice.date}</TableCell>
                      <TableCell className="text-gray-600 text-sm">{invoice.dueDate}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Link href={`/invoice/${invoice.id}`}>
                            <Button variant="link" size="sm" className="h-auto p-0">View</Button>
                          </Link>
                          <Button 
                            onClick={() => handleDownloadPDF(invoice.id)}
                            variant="link" 
                            size="sm" 
                            className="h-auto p-0 text-green-600 hover:text-green-700"
                          >
                            PDF
                          </Button>
                          <Button 
                            onClick={() => handleEdit(invoice.id)}
                            variant="link" 
                            size="sm" 
                            className="h-auto p-0"
                          >
                            Edit
                          </Button>
                          <Button 
                            onClick={() => confirmDelete(invoice)}
                            variant="link" 
                            size="sm" 
                            className="h-auto p-0 text-red-600 hover:text-red-700"
                          >
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Pagination (placeholder) */}
        {filteredInvoices.length > 0 && (
          <div className="mt-6 flex justify-center">
            <div className="flex space-x-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                Previous
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">1</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">2</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">3</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                Next
              </button>
            </div>
          </div>
        )}
        </>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Invoice?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete invoice <strong>#{invoiceToDelete?.invoiceNumber}</strong>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete Invoice
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  )
}
