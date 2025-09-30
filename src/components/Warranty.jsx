import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowLeft, Shield, Clock, CheckCircle, AlertCircle, Phone, Mail, FileText } from 'lucide-react'

const Warranty = ({ onBack }) => {
  const warrantyCategories = [
    {
      category: 'Smartphones e Tablets',
      period: '2 anos',
      color: 'bg-blue-100 text-blue-700',
      items: ['Smartphones', 'Tablets', 'Smartwatches', 'Acessórios móveis']
    },
    {
      category: 'Notebooks e Computadores',
      period: '3 anos',
      color: 'bg-green-100 text-green-700',
      items: ['Notebooks', 'Desktops', 'Monitores', 'Periféricos']
    },
    {
      category: 'Eletrodomésticos',
      period: '3 anos',
      color: 'bg-purple-100 text-purple-700',
      items: ['Geladeiras', 'Micro-ondas', 'Lavadoras', 'Ar Condicionado']
    },
    {
      category: 'Áudio e TV',
      period: '2 anos',
      color: 'bg-orange-100 text-orange-700',
      items: ['Smart TVs', 'Fones de Ouvido', 'Caixas de Som', 'Soundbars']
    },
    {
      category: 'Acessórios',
      period: '1 ano',
      color: 'bg-gray-100 text-gray-700',
      items: ['Cabos', 'Carregadores', 'Capas', 'Películas']
    }
  ]

  const warrantyProcess = [
    {
      step: 1,
      title: 'Identifique o Problema',
      description: 'Verifique se o defeito está coberto pela garantia e se está dentro do prazo.',
      icon: AlertCircle
    },
    {
      step: 2,
      title: 'Entre em Contato',
      description: 'Fale conosco via WhatsApp ou email com o número do pedido e descrição do problema.',
      icon: Phone
    },
    {
      step: 3,
      title: 'Avaliação Técnica',
      description: 'Nossa equipe avaliará o caso e fornecerá as instruções para envio ou reparo.',
      icon: FileText
    },
    {
      step: 4,
      title: 'Resolução',
      description: 'Reparo, troca ou reembolso conforme a política de garantia aplicável.',
      icon: CheckCircle
    }
  ]

  const coveredIssues = [
    'Defeitos de fabricação',
    'Problemas de funcionamento sem causa externa',
    'Componentes com defeito',
    'Falhas no sistema operacional (produtos eletrônicos)',
    'Problemas na bateria (primeiros 6 meses)',
    'Defeitos na tela ou display',
    'Problemas de conectividade',
    'Falhas no carregamento'
  ]

  const notCoveredIssues = [
    'Danos causados por queda ou impacto',
    'Contato com líquidos',
    'Uso inadequado ou negligência',
    'Modificações não autorizadas',
    'Desgaste natural pelo uso',
    'Danos estéticos que não afetam o funcionamento',
    'Problemas causados por vírus ou software de terceiros',
    'Acessórios danificados por mau uso'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Garantia</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Garantia TechVibe</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Todos os nossos produtos possuem garantia estendida de 1 a 3 anos, 
            oferecendo tranquilidade e segurança na sua compra.
          </p>
        </div>

        {/* Warranty Periods */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Prazos de Garantia por Categoria
            </CardTitle>
            <CardDescription>
              Confira o período de garantia para cada tipo de produto
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {warrantyCategories.map((category, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{category.category}</h3>
                    <Badge className={category.color}>{category.period}</Badge>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Warranty Process */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Como Acionar a Garantia</CardTitle>
            <CardDescription>
              Processo simples e rápido para resolver problemas com seu produto
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {warrantyProcess.map((process) => (
                <div key={process.step} className="text-center">
                  <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                    <process.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="mb-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-600 text-white text-xs font-bold rounded-full">
                      {process.step}
                    </span>
                  </div>
                  <h3 className="font-semibold mb-2">{process.title}</h3>
                  <p className="text-sm text-gray-600">{process.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Coverage Details */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* What's Covered */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-700 flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                O que está coberto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {coveredIssues.map((issue, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* What's Not Covered */}
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-700 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                O que não está coberto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {notCoveredIssues.map((issue, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Contact for Warranty */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Precisa Acionar a Garantia?</CardTitle>
            <CardDescription className="text-blue-700">
              Nossa equipe está pronta para ajudar você
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Phone className="h-4 w-4 mr-2" />
                WhatsApp: (11) 99999-9999
              </Button>
              <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                <Mail className="h-4 w-4 mr-2" />
                garantia@techvibe.com.br
              </Button>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">📋 Informações necessárias:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Número do pedido</li>
                <li>• Descrição detalhada do problema</li>
                <li>• Fotos do produto (se aplicável)</li>
                <li>• Data da compra</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card className="mt-6 bg-yellow-50 border-yellow-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-yellow-900 mb-3">⚠️ Informações Importantes:</h3>
            <ul className="space-y-2 text-sm text-yellow-800">
              <li>• A garantia é válida a partir da data de entrega do produto</li>
              <li>• Mantenha sempre a nota fiscal e comprovante de compra</li>
              <li>• Produtos em garantia podem ser reparados ou substituídos</li>
              <li>• O prazo para avaliação é de até 30 dias corridos</li>
              <li>• Custos de envio para garantia são por nossa conta</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Warranty
