'use client'

import { use, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { invoiceService, authService, emailService } from '@/lib/services'
import { ModernTemplate, ClassicTemplate, CreativeTemplate, MinimalTemplate, CorporateTemplate, ElegantTemplate } from '@/components/InvoiceTemplates'

export default function InvoiceDetailPage({ params }) {
  const { id } = use(params) // Unwrap the params Promise
  const router = useRouter()
  const [invoice, setInvoice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [sendDialogOpen, setSendDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [markPaidDialogOpen, setMarkPaidDialogOpen] = useState(false)

  useEffect(() => {
    // Check authentication
    if (!authService.isAuthenticated()) {
      router.push('/auth/login')
      return
    }

    loadInvoice()
  }, [id, router])

  const loadInvoice = async () => {
    try {
      setLoading(true)
      const data = await invoiceService.getById(id)
      setInvoice(data)
      setError(null)
    } catch (err) {
      console.error('Failed to load invoice:', err)
      if (err.response?.status === 401) {
        authService.logout()
        router.push('/auth/login')
        return
      }
      setError('Failed to load invoice')
    } finally {
      setLoading(false)
    }
  }

  function handleDownloadPDF() {
    // Show helpful instructions before printing
    const userAgent = navigator.userAgent.toLowerCase()
    const isChrome = userAgent.includes('chrome')
    const isSafari = userAgent.includes('safari') && !userAgent.includes('chrome')
    const isFirefox = userAgent.includes('firefox')
    
    let instructions = 'In the print dialog:\n\n'
    
    if (isChrome) {
      instructions += '1. Select "Save as PDF" as the destination\n'
      instructions += '2. Under "More settings":\n'
      instructions += '   - Disable "Headers and footers"\n'
      instructions += '   - Set margins to "Default" or "None"\n'
      instructions += '3. Click "Save" to download the PDF'
    } else if (isFirefox) {
      instructions += '1. Select "Save to PDF" as the printer\n'
      instructions += '2. Uncheck "Print headers and footers"\n'
      instructions += '3. Click "Save" to download the PDF'
    } else if (isSafari) {
      instructions += '1. Click "PDF" dropdown at bottom-left\n'
      instructions += '2. Select "Save as PDF"\n'
      instructions += '3. The PDF will be saved to your Downloads folder'
    } else {
      instructions += '1. Select "Save as PDF" or "Microsoft Print to PDF"\n'
      instructions += '2. Disable headers and footers if available\n'
      instructions += '3. Save the file'
    }
    
    if (confirm('Print/Save as PDF?\n\n' + instructions + '\n\nClick OK to open print dialog.')) {
      window.print()
    }
  }

  async function handleSend() {
    if (!invoice.client || !invoice.client.email) {
      toast.error('Client email is required to send invoice')
      return
    }

    setSendDialogOpen(true)
  }

  async function confirmSend() {
    setSendDialogOpen(false)

    try {
      // Check if token exists
      const token = localStorage.getItem('token')
      console.log('Token exists:', !!token)
      console.log('Token preview:', token ? token.substring(0, 20) + '...' : 'null')
      
      // Generate the HTML content for email
      const emailHtml = generateInvoiceEmailHTML(invoice)
      
      console.log('Sending email to:', invoice.client.email)
      
      // Send email
      await emailService.sendEmail(
        invoice.client.email,
        `Invoice ${invoice.invoiceNumber} from Your Company`,
        emailHtml
      )
      
      console.log('Email sent, updating invoice status...')
      
      // Update invoice status to pending
      await invoiceService.send(id)
      
      toast.success('Invoice sent successfully!')
      await loadInvoice() // Reload to update status
    } catch (err) {
      console.error('Failed to send invoice:', err)
      console.error('Error response:', err.response?.data)
      const errorMsg = err.response?.data?.message || err.message || 'Unknown error'
      toast.error('Failed to send invoice: ' + errorMsg)
    }
  }

  function generateInvoiceEmailHTML(invoice) {
    const items = invoice.items?.map(item => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.description}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">$${item.price.toFixed(2)}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; font-weight: 600;">$${(item.price * item.quantity).toFixed(2)}</td>
      </tr>
    `).join('') || ''

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice ${invoice.invoiceNumber}</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f3f4f6;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: bold;">INVOICE</h1>
              <p style="margin: 10px 0 0 0; color: #ffffff; font-size: 18px;">${invoice.invoiceNumber}</p>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">Dear ${invoice.client?.name || 'Valued Customer'},</p>
              <p style="margin: 0 0 30px 0; font-size: 14px; color: #6b7280;">Thank you for your business! Please find your invoice details below:</p>
              
              <!-- Invoice Details -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                <tr>
                  <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Invoice Number:</td>
                  <td style="padding: 8px 0; color: #111827; font-size: 14px; font-weight: 600; text-align: right;">${invoice.invoiceNumber}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Invoice Date:</td>
                  <td style="padding: 8px 0; color: #111827; font-size: 14px; text-align: right;">${invoice.date}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Due Date:</td>
                  <td style="padding: 8px 0; color: #111827; font-size: 14px; text-align: right;">${invoice.dueDate}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Status:</td>
                  <td style="padding: 8px 0; text-align: right;">
                    <span style="background-color: #fbbf24; color: #78350f; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; text-transform: uppercase;">${invoice.status}</span>
                  </td>
                </tr>
              </table>
              
              <!-- Items Table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 20px; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
                <thead>
                  <tr style="background-color: #f9fafb;">
                    <th style="padding: 12px; text-align: left; font-size: 12px; font-weight: 600; color: #6b7280; text-transform: uppercase;">Description</th>
                    <th style="padding: 12px; text-align: center; font-size: 12px; font-weight: 600; color: #6b7280; text-transform: uppercase;">Qty</th>
                    <th style="padding: 12px; text-align: right; font-size: 12px; font-weight: 600; color: #6b7280; text-transform: uppercase;">Price</th>
                    <th style="padding: 12px; text-align: right; font-size: 12px; font-weight: 600; color: #6b7280; text-transform: uppercase;">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  ${items}
                </tbody>
              </table>
              
              <!-- Totals -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                <tr>
                  <td style="padding: 8px 0; text-align: right; color: #6b7280; font-size: 14px;">Subtotal:</td>
                  <td style="padding: 8px 0 8px 40px; text-align: right; color: #111827; font-size: 14px; font-weight: 600; width: 120px;">$${invoice.subtotal?.toFixed(2) || '0.00'}</td>
                </tr>
                ${invoice.tax > 0 ? `
                <tr>
                  <td style="padding: 8px 0; text-align: right; color: #6b7280; font-size: 14px;">Tax (${invoice.taxPercent}%):</td>
                  <td style="padding: 8px 0 8px 40px; text-align: right; color: #111827; font-size: 14px; font-weight: 600;">$${invoice.tax.toFixed(2)}</td>
                </tr>
                ` : ''}
                ${invoice.discount > 0 ? `
                <tr>
                  <td style="padding: 8px 0; text-align: right; color: #6b7280; font-size: 14px;">Discount (${invoice.discountPercent}%):</td>
                  <td style="padding: 8px 0 8px 40px; text-align: right; color: #111827; font-size: 14px; font-weight: 600;">-$${invoice.discount.toFixed(2)}</td>
                </tr>
                ` : ''}
                <tr style="border-top: 2px solid #e5e7eb;">
                  <td style="padding: 12px 0 0 0; text-align: right; color: #111827; font-size: 16px; font-weight: bold;">Total:</td>
                  <td style="padding: 12px 0 0 40px; text-align: right; color: #667eea; font-size: 20px; font-weight: bold;">$${invoice.total?.toFixed(2) || '0.00'}</td>
                </tr>
              </table>
              
              ${invoice.notes ? `
              <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
                <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: 600; color: #6b7280; text-transform: uppercase;">Notes</p>
                <p style="margin: 0; font-size: 14px; color: #374151; line-height: 1.6;">${invoice.notes}</p>
              </div>
              ` : ''}
              
              <p style="margin: 0 0 10px 0; font-size: 14px; color: #374151;">Please make payment by the due date. If you have any questions, please don't hesitate to contact us.</p>
              <p style="margin: 0; font-size: 14px; color: #374151;">Best regards,<br><strong>Your Company</strong></p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0; font-size: 12px; color: #9ca3af;">This is an automated message. Please do not reply to this email.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `
  }

  async function handleMarkAsPaid() {
    setMarkPaidDialogOpen(true)
  }

  async function confirmMarkPaid() {
    setMarkPaidDialogOpen(false)
    try {
      // Update invoice status to paid
      const updatedInvoice = { ...invoice, status: 'paid', paidDate: new Date().toISOString().slice(0, 10) }
      await invoiceService.update(id, updatedInvoice)
      toast.success('Invoice marked as paid!')
      await loadInvoice() // Reload to update status
    } catch (err) {
      console.error('Failed to mark invoice as paid:', err)
      toast.error('Failed to mark invoice as paid')
    }
  }

  async function handleDuplicate() {
    try {
      const duplicated = await invoiceService.duplicate(id)
      toast.success('Invoice duplicated successfully!')
      router.push(`/invoice/${duplicated.id}`)
    } catch (err) {
      console.error('Failed to duplicate invoice:', err)
      toast.error('Failed to duplicate invoice')
    }
  }

  async function handleDelete() {
    setDeleteDialogOpen(true)
  }

  async function confirmDelete() {
    setDeleteDialogOpen(false)
    try {
      await invoiceService.delete(id)
      toast.success('Invoice deleted successfully!')
      router.push('/invoices')
    } catch (err) {
      console.error('Failed to delete invoice:', err)
      toast.error('Failed to delete invoice')
    }
  }

  const getStatusVariant = (status) => {
    const variants = {
      paid: 'default',
      pending: 'secondary',
      overdue: 'destructive',
      draft: 'outline',
      sent: 'secondary',
    }
    return variants[status] || 'secondary'
  }

  const renderTemplate = () => {
    const templateName = invoice.template || 'modern'
    
    const invoiceData = {
      number: invoice.invoiceNumber,
      date: invoice.date,
      dueDate: invoice.dueDate
    }
    
    const companyData = {
      name: 'Your Company',
      address: 'Invoice Generator Pro',
      email: 'contact@company.com',
      phone: '+1 234 567 8900'
    }
    
    const clientData = {
      name: invoice.client?.name || 'N/A',
      address: invoice.client?.address || '',
      email: invoice.client?.email || '',
      phone: invoice.client?.phone || ''
    }
    
    const items = invoice.items?.map(item => ({
      id: item.id,
      description: item.description,
      qty: item.quantity,
      price: item.price
    })) || []
    
    const templateProps = {
      invoice: invoiceData,
      company: companyData,
      client: clientData,
      items: items,
      subtotal: invoice.subtotal || 0,
      discount: invoice.discountPercent || 0,
      discountAmount: invoice.discount || 0,
      tax: invoice.tax || 0,
      taxPercent: invoice.taxPercent || 0,
      total: invoice.total || 0,
      notes: invoice.notes || ''
    }
    
    const templates = {
      modern: ModernTemplate,
      classic: ClassicTemplate,
      creative: CreativeTemplate,
      minimal: MinimalTemplate,
      corporate: CorporateTemplate,
      elegant: ElegantTemplate
    }
    
    const TemplateComponent = templates[templateName] || ModernTemplate
    return <TemplateComponent {...templateProps} />
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600">Loading invoice...</p>
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (error || !invoice) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <Card className="p-8 text-center border-red-200 bg-red-50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-lg text-red-900 font-medium mb-2">{error || 'Invoice not found'}</p>
            <Link href="/invoices">
              <Button variant="outline" className="mt-4">
                Back to Invoices
              </Button>
            </Link>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 0.5in;
          }
          
          /* Hide everything except printable content */
          body * {
            visibility: hidden !important;
          }
          
          /* Show only the invoice content */
          #invoice-content,
          #invoice-content * {
            visibility: visible !important;
          }
          
          /* Position properly for print */
          #invoice-content {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
            box-shadow: none !important;
            border: none !important;
            background: white !important;
          }
          
          /* Remove all rounded corners and shadows */
          #invoice-content * {
            border-radius: 0 !important;
            box-shadow: none !important;
          }
          
          /* Prevent page breaks */
          #invoice-content table {
            page-break-inside: avoid !important;
          }
          
          #invoice-content tr {
            page-break-inside: avoid !important;
          }
          
          /* Ensure good contrast */
          #invoice-content {
            color: black !important;
          }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <Link href="/invoices" className="text-blue-600 hover:text-blue-700 text-sm mb-2 inline-flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Invoices
            </Link>
            <h1 className="text-3xl font-bold text-slate-900">Invoice {invoice.invoiceNumber}</h1>
            <div className="flex items-center space-x-3 mt-2">
              <Badge variant={getStatusVariant(invoice.status)}>
                {invoice.status.toUpperCase()}
              </Badge>
              <span className="text-sm text-slate-600">Issued: {invoice.date}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <Button onClick={handleDownloadPDF}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </Button>
            {invoice.status === 'draft' && (
            <Button variant="outline" onClick={handleSend}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send
            </Button>
            )}
            {(invoice.status === 'pending' || invoice.status === 'overdue') && (
            <Button variant="outline" onClick={handleMarkAsPaid} className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Mark as Paid
            </Button>
            )}
            <Button variant="outline" onClick={() => router.push(`/invoice/edit/${id}`)}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </Button>
            <Button variant="outline" onClick={handleDuplicate}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Duplicate
            </Button>
            <Button variant="outline" onClick={handleDelete} className="text-red-600 hover:text-red-700 hover:bg-red-50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Invoice Display */}
          <div className="lg:col-span-2" id="invoice-content">
            {renderTemplate()}
          </div>

          {/* Sidebar - Activity & Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Invoice Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Amount:</span>
                  <span className="font-semibold text-slate-900">${invoice.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Status:</span>
                  <Badge variant={getStatusVariant(invoice.status)}>
                    {invoice.status.toUpperCase()}
                  </Badge>
                </div>
                {invoice.paymentMethod && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Payment:</span>
                    <span className="font-medium text-slate-900">{invoice.paymentMethod}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Activity Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-100 p-2 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Payment Received</div>
                    <div className="text-xs text-slate-500">Nov 10, 2024 at 2:30 PM</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Invoice Sent</div>
                    <div className="text-xs text-slate-500">Nov 1, 2024 at 9:00 AM</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-slate-100 p-2 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Invoice Created</div>
                    <div className="text-xs text-slate-500">Nov 1, 2024 at 8:45 AM</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {invoice.status === 'pending' && (
                <Button 
                  onClick={handleMarkAsPaid}
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                >
                  Mark as Paid
                </Button>
                )}
                <Button 
                  onClick={() => toast.info('Send reminder functionality will be implemented soon!')}
                  className="w-full bg-amber-600 hover:bg-amber-700"
                >
                  Send Reminder
                </Button>
                <Button 
                  onClick={() => toast.info('Add note functionality will be implemented soon!')}
                  variant="outline"
                  className="w-full"
                >
                  Add Note
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Send Email Confirmation Dialog */}
      <AlertDialog open={sendDialogOpen} onOpenChange={setSendDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Send Invoice via Email?</AlertDialogTitle>
            <AlertDialogDescription>
              This will send the invoice to the client's email address. Are you sure you want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmSend}>Send Invoice</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Mark as Paid Confirmation Dialog */}
      <AlertDialog open={markPaidDialogOpen} onOpenChange={setMarkPaidDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Mark Invoice as Paid?</AlertDialogTitle>
            <AlertDialogDescription>
              This will change the invoice status to "Paid". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmMarkPaid}>Mark as Paid</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Invoice?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this invoice? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete Invoice
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  )
}
