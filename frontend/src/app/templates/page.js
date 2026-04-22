'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function TemplatesPage() {
  const router = useRouter()
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean blue design with crisp lines and modern aesthetics. Perfect for tech companies.',
      color: 'blue',
      popular: true,
      features: ['Blue accent color', 'Clean table headers', 'Modern typography']
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional black and white design with elegant borders. Timeless and professional.',
      color: 'gray',
      popular: false,
      features: ['Black borders', 'Traditional layout', 'Bold typography']
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Vibrant gradient design with purple, pink, and orange. Stand out from the crowd.',
      color: 'purple',
      popular: true,
      features: ['Gradient header', 'Colorful accents', 'Eye-catching design']
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Ultra-simple light design with maximum whitespace. Less is more.',
      color: 'slate',
      popular: false,
      features: ['Light typography', 'Maximum whitespace', 'Clean lines']
    },
    {
      id: 'corporate',
      name: 'Corporate',
      description: 'Professional navy blue design for enterprise businesses. Serious and trustworthy.',
      color: 'indigo',
      popular: true,
      features: ['Navy header', 'Professional layout', 'Enterprise ready']
    },
    {
      id: 'elegant',
      name: 'Elegant',
      description: 'Rose gold with sophisticated serif fonts. Luxury and refinement in every detail.',
      color: 'rose',
      popular: false,
      features: ['Rose gold accents', 'Serif fonts', 'Sophisticated design']
    },
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600',
      gray: 'from-gray-500 to-gray-600',
      purple: 'from-purple-500 to-purple-600',
      slate: 'from-slate-500 to-slate-600',
      indigo: 'from-indigo-500 to-indigo-600',
      rose: 'from-rose-500 to-rose-600',
    }
    return colors[color] || 'from-gray-500 to-gray-600'
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Invoice Templates</h1>
          <p className="text-slate-600 mt-1">Choose from our professional invoice templates</p>
        </div>

        {/* Info Banner */}
        <Card className="mb-8 border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h2 className="text-lg font-semibold text-blue-900 mb-1">Customize Your Invoices</h2>
                <p className="text-sm text-blue-800">
                  Select a template that matches your brand identity. You can customize colors, fonts, and layout in the Settings page.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card
              key={template.id}
              className={`overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer ${
                selectedTemplate === template.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              {/* Template Preview */}
              <div className={`h-48 bg-gradient-to-br ${getColorClasses(template.color)} flex items-center justify-center relative`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-white opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {template.popular && (
                  <Badge className="absolute top-4 right-4 bg-amber-500 hover:bg-amber-600">
                    Popular
                  </Badge>
                )}
              </div>

              {/* Template Info */}
              <CardHeader>
                <CardTitle>{template.name}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>

              <CardContent>
                {/* Features */}
                <div className="mb-4 space-y-2">
                  {template.features.map((feature, idx) => (
                    <div key={idx} className="text-xs text-slate-600 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-2 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      router.push(`/invoice/new?template=${template.id}`)
                    }}
                    className="flex-1"
                  >
                    Use Template
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      router.push(`/invoice/new`)
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Template Section */}
        <Card className="mt-12">
          <CardContent className="pt-8 pb-8">
            <div className="text-center max-w-2xl mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-blue-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Need a Custom Template?</h2>
              <p className="text-slate-600 mb-6">
                Want something unique? You can create your own template or request a custom design that perfectly matches your brand.
              </p>
              <div className="flex justify-center space-x-4">
                <Button>Create Custom Template</Button>
                <Button variant="outline">Request Design Help</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h3 className="font-semibold text-slate-900 mb-2">Instant Setup</h3>
              <p className="text-sm text-slate-600">Apply templates instantly to your invoices with one click</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              <h3 className="font-semibold text-slate-900 mb-2">Fully Customizable</h3>
              <p className="text-sm text-slate-600">Adjust colors, fonts, and layouts to match your brand</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <h3 className="font-semibold text-slate-900 mb-2">Responsive Design</h3>
              <p className="text-sm text-slate-600">All templates look great on any device or when printed</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
