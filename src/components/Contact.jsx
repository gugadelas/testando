import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowLeft, MessageCircle, Mail, Phone, Clock, MapPin, Send } from 'lucide-react'

const Contact = ({ onBack }) => {
  const handleWhatsAppClick = () => {
    // Número do WhatsApp (substitua pelo número real)
    const phoneNumber = '5511999999999' // Formato: código do país + DDD + número
    const message = encodeURIComponent('Olá! Estou entrando em contato através do site da TechVibe. Gostaria de tirar uma dúvida.')
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`
    window.open(whatsappUrl, '_blank')
  }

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
            <h1 className="text-2xl font-bold text-gray-900">Fale Conosco</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Como podemos ajudar você?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nossa equipe está sempre pronta para esclarecer suas dúvidas e oferecer o melhor atendimento. 
            Escolha o canal que preferir para entrar em contato conosco.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* WhatsApp */}
          <Card className="hover:shadow-lg transition-all duration-300 border-green-200 hover:border-green-300">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-green-700">WhatsApp</CardTitle>
              <CardDescription>Atendimento rápido e personalizado</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  <strong>Horário:</strong> Segunda a Sexta, 8h às 18h
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Resposta:</strong> Imediata durante horário comercial
                </p>
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  Recomendado
                </Badge>
              </div>
              <Button 
                onClick={handleWhatsAppClick}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Abrir WhatsApp
              </Button>
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="hover:shadow-lg transition-all duration-300 border-blue-200 hover:border-blue-300">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-blue-700">Email</CardTitle>
              <CardDescription>Para dúvidas mais detalhadas</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  <strong>Email:</strong> contato@techvibe.com.br
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Resposta:</strong> Até 24 horas
                </p>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  Detalhado
                </Badge>
              </div>
              <Button 
                onClick={() => window.location.href = 'mailto:contato@techvibe.com.br'}
                variant="outline" 
                className="w-full border-blue-300 text-blue-700 hover:bg-blue-50"
              >
                <Mail className="h-4 w-4 mr-2" />
                Enviar Email
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Horário de Atendimento</h3>
              <p className="text-sm text-gray-600">
                Segunda a Sexta<br />
                8:00 às 18:00
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Send className="h-8 w-8 text-orange-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Tempo de Resposta</h3>
              <p className="text-sm text-gray-600">
                WhatsApp: Imediato<br />
                Email: Até 24h
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <MapPin className="h-8 w-8 text-red-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Cobertura</h3>
              <p className="text-sm text-gray-600">
                Atendemos todo<br />
                o Brasil
              </p>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Quick Links */}
        <Card>
          <CardHeader>
            <CardTitle>Dúvidas Frequentes</CardTitle>
            <CardDescription>
              Antes de entrar em contato, confira se sua dúvida já foi respondida
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Pedidos e Entregas</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Como rastrear meu pedido?</li>
                  <li>• Prazo de entrega</li>
                  <li>• Alterar endereço de entrega</li>
                  <li>• Cancelar pedido</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Pagamentos e Garantia</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Formas de pagamento</li>
                  <li>• Problemas com PIX</li>
                  <li>• Garantia dos produtos</li>
                  <li>• Trocas e devoluções</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t">
              <Button variant="outline" className="w-full">
                Ver Todas as Perguntas Frequentes
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Contact Tips */}
        <Card className="mt-6 bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-blue-900 mb-3">💡 Dicas para um atendimento mais rápido:</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Tenha em mãos o número do seu pedido</li>
              <li>• Descreva sua dúvida de forma clara e objetiva</li>
              <li>• Para problemas técnicos, informe o modelo do produto</li>
              <li>• Para trocas/devoluções, mencione o motivo</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Contact
