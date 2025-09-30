import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowLeft, RotateCcw, Calendar, Package, CheckCircle, AlertCircle, Clock, RefreshCw } from 'lucide-react'

const Returns = ({ onBack }) => {
  const returnReasons = [
    {
      reason: 'Arrependimento',
      period: '7 dias',
      description: 'Mudou de ideia? Sem problemas! Você pode devolver em até 7 dias.',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      reason: 'Produto com Defeito',
      period: '30 dias',
      description: 'Produto chegou com defeito ou não funciona corretamente.',
      color: 'bg-red-100 text-red-700'
    },
    {
      reason: 'Produto Diferente',
      period: '30 dias',
      description: 'Recebeu produto diferente do pedido ou descrição incorreta.',
      color: 'bg-orange-100 text-orange-700'
    },
    {
      reason: 'Dano no Transporte',
      period: '30 dias',
      description: 'Produto chegou danificado devido ao transporte.',
      color: 'bg-purple-100 text-purple-700'
    }
  ]

  const returnProcess = [
    {
      step: 1,
      title: 'Solicite a Devolução',
      description: 'Entre em contato conosco em até 7 dias após o recebimento.',
      icon: RotateCcw,
      time: 'Até 7 dias'
    },
    {
      step: 2,
      title: 'Autorização',
      description: 'Analisamos sua solicitação e enviamos o código de autorização.',
      icon: CheckCircle,
      time: '24 horas'
    },
    {
      step: 3,
      title: 'Envio do Produto',
      description: 'Embale o produto e envie usando o código fornecido.',
      icon: Package,
      time: '7 dias'
    },
    {
      step: 4,
      title: 'Reembolso/Troca',
      description: 'Após análise, processamos o reembolso ou enviamos a troca.',
      icon: RefreshCw,
      time: '5-10 dias'
    }
  ]

  const returnConditions = [
    'Produto em perfeitas condições',
    'Embalagem original preservada',
    'Todos os acessórios inclusos',
    'Nota fiscal ou comprovante',
    'Produto sem sinais de uso (salvo para teste)',
    'Lacres e etiquetas intactos'
  ]

  const nonReturnableItems = [
    'Produtos personalizados',
    'Itens de higiene pessoal',
    'Software com lacre violado',
    'Produtos com mais de 30 dias',
    'Itens danificados por mau uso',
    'Acessórios sem embalagem original'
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
            <h1 className="text-2xl font-bold text-gray-900">Trocas e Devoluções</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <RotateCcw className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Trocas e Devoluções</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Não ficou satisfeito com sua compra? Oferecemos processo simples e rápido 
            para trocas e devoluções com total tranquilidade.
          </p>
        </div>

        {/* Return Reasons */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Motivos e Prazos para Devolução
            </CardTitle>
            <CardDescription>
              Diferentes situações têm prazos específicos para solicitação
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {returnReasons.map((item, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{item.reason}</h3>
                    <Badge className={item.color}>{item.period}</Badge>
                  </div>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Return Process */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Como Solicitar Troca ou Devolução</CardTitle>
            <CardDescription>
              Processo simples em 4 etapas para sua comodidade
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {returnProcess.map((process) => (
                <div key={process.step} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <process.icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-600 text-white text-xs font-bold rounded-full">
                        {process.step}
                      </span>
                      <h3 className="font-semibold text-gray-900">{process.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        {process.time}
                      </Badge>
                    </div>
                    <p className="text-gray-600">{process.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Conditions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Return Conditions */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-700 flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Condições para Devolução
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {returnConditions.map((condition, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Non-Returnable Items */}
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-700 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Itens Não Retornáveis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {nonReturnableItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Refund Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Informações sobre Reembolso</CardTitle>
            <CardDescription>
              Como e quando você receberá seu dinheiro de volta
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                  <RefreshCw className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">PIX</h3>
                <p className="text-sm text-gray-600">
                  Reembolso em até<br />
                  <strong>2 dias úteis</strong>
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Valor Integral</h3>
                <p className="text-sm text-gray-600">
                  100% do valor pago<br />
                  <strong>sem taxas</strong>
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                  <Package className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Frete Grátis</h3>
                <p className="text-sm text-gray-600">
                  Envio de volta<br />
                  <strong>por nossa conta</strong>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact for Returns */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Solicitar Troca ou Devolução</CardTitle>
            <CardDescription className="text-blue-700">
              Entre em contato conosco para iniciar o processo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <RotateCcw className="h-4 w-4 mr-2" />
                WhatsApp: (11) 99999-9999
              </Button>
              <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                <Package className="h-4 w-4 mr-2" />
                trocas@techvibe.com.br
              </Button>
            </div>
            <div className="p-4 bg-white rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">📋 Informações necessárias:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Número do pedido</li>
                <li>• Motivo da devolução/troca</li>
                <li>• Fotos do produto (se aplicável)</li>
                <li>• Preferência: reembolso ou troca</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card className="mt-6 bg-yellow-50 border-yellow-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-yellow-900 mb-3">💡 Dicas Importantes:</h3>
            <ul className="space-y-2 text-sm text-yellow-800">
              <li>• Guarde sempre a embalagem original até ter certeza do produto</li>
              <li>• Teste o produto assim que receber para identificar possíveis defeitos</li>
              <li>• Para arrependimento, o prazo é de apenas 7 dias corridos</li>
              <li>• Produtos com defeito têm prazo estendido de 30 dias</li>
              <li>• O frete de devolução é sempre gratuito quando a culpa não é do cliente</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Returns
