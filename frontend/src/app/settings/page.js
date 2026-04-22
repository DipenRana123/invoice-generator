'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { settingsService, authService } from '@/lib/services'

export default function SettingsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  // Settings state
  const [settings, setSettings] = useState({
    defaultTemplate: 'modern',
    invoicePrefix: 'INV-',
    nextInvoiceNumber: 1,
    defaultDueDays: 30,
    defaultTaxRate: 0,
    defaultCurrency: 'USD',
    defaultNotes: 'Thank you for your business!',
  })

  useEffect(() => {
    // Check authentication
    if (!authService.isAuthenticated()) {
      router.push('/auth/login')
      return
    }

    fetchSettings()
  }, [router])

  const fetchSettings = async () => {
    try {
      setLoading(true)
      const data = await settingsService.get()
      if (data) {
        setSettings({
          defaultTemplate: data.defaultTemplate || 'modern',
          invoicePrefix: data.invoicePrefix || 'INV-',
          nextInvoiceNumber: data.nextInvoiceNumber || 1,
          defaultDueDays: data.defaultDueDays || 30,
          defaultTaxRate: data.defaultTaxRate || 0,
          defaultCurrency: data.defaultCurrency || 'USD',
          defaultNotes: data.defaultNotes || 'Thank you for your business!',
        })
      }
      setError(null)
    } catch (err) {
      console.error('Failed to fetch settings:', err)
      if (err.response?.status === 401) {
        authService.logout()
        router.push('/auth/login')
        return
      }
      setError('Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  async function handleSaveSettings(e) {
    e.preventDefault()
    try {
      setSaving(true)
      await settingsService.update(settings)
      toast.success('Settings saved successfully!')
    } catch (err) {
      console.error('Failed to save settings:', err)
      toast.error('Failed to save settings. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
          <p className="text-slate-600 mt-1">Manage your account and invoice preferences</p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600">Loading settings...</p>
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
            <Button onClick={fetchSettings} variant="outline" className="mt-4">
              Try Again
            </Button>
          </Card>
        )}

        {/* Main Content */}
        {!loading && !error && (
        <Card>
          <CardContent className="pt-6">
            <Tabs defaultValue="invoice" className="w-full">
              <TabsList className="w-full grid grid-cols-2">
                <TabsTrigger value="invoice">Invoice Defaults</TabsTrigger>
                <TabsTrigger value="appearance">Appearance</TabsTrigger>
              </TabsList>

              {/* Invoice Defaults Tab */}
              <TabsContent value="invoice" className="space-y-6 mt-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Invoice Defaults</h3>
                  <p className="text-sm text-slate-600">Set default values for new invoices</p>
                </div>

                <form onSubmit={handleSaveSettings} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="prefix">Invoice Prefix</Label>
                      <Input
                        id="prefix"
                        type="text"
                        value={settings.invoicePrefix}
                        onChange={(e) => setSettings({ ...settings, invoicePrefix: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="next-number">Next Invoice Number</Label>
                      <Input
                        id="next-number"
                        type="number"
                        value={settings.nextInvoiceNumber}
                        onChange={(e) => setSettings({ ...settings, nextInvoiceNumber: parseInt(e.target.value) })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="currency">Currency</Label>
                      <Select
                        value={settings.defaultCurrency}
                        onValueChange={(value) => setSettings({ ...settings, defaultCurrency: value })}
                      >
                        <SelectTrigger id="currency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="USD">USD - US Dollar</SelectItem>
                          <SelectItem value="EUR">EUR - Euro</SelectItem>
                          <SelectItem value="GBP">GBP - British Pound</SelectItem>
                          <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                          <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="tax-rate">Default Tax Rate (%)</Label>
                      <Input
                        id="tax-rate"
                        type="number"
                        step="0.01"
                        value={settings.defaultTaxRate}
                        onChange={(e) => setSettings({ ...settings, defaultTaxRate: parseFloat(e.target.value) })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="payment-terms">Payment Terms (days)</Label>
                      <Input
                        id="payment-terms"
                        type="number"
                        value={settings.defaultDueDays}
                        onChange={(e) => setSettings({ ...settings, defaultDueDays: parseInt(e.target.value) })}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor="notes">Default Notes</Label>
                      <Textarea
                        id="notes"
                        rows={3}
                        value={settings.defaultNotes}
                        onChange={(e) => setSettings({ ...settings, defaultNotes: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-4 pt-6 border-t">
                    <Button type="button" variant="outline" onClick={fetchSettings}>Cancel</Button>
                    <Button type="submit" disabled={saving}>
                      {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </form>
              </TabsContent>

              {/* Appearance Tab */}
              <TabsContent value="appearance" className="space-y-6 mt-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Invoice Template</h3>
                  <p className="text-sm text-slate-600">Choose your default invoice template</p>
                </div>

                <form onSubmit={handleSaveSettings} className="space-y-6">
                  <div>
                    <Label className="mb-3 block">Template</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {['modern', 'classic', 'creative', 'minimal', 'corporate', 'elegant'].map((template) => (
                        <button
                          key={template}
                          type="button"
                          onClick={() => setSettings({ ...settings, defaultTemplate: template })}
                          className={`p-4 border-2 rounded-lg text-center transition-colors ${
                            settings.defaultTemplate === template
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-slate-300 hover:border-slate-400'
                          }`}
                        >
                          <div className="text-sm font-medium capitalize">{template}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-4 pt-6 border-t">
                    <Button type="button" variant="outline" onClick={fetchSettings}>Cancel</Button>
                    <Button type="submit" disabled={saving}>
                      {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        )}
      </div>
    </main>
  )
}
