import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Label } from '@/components/ui/label.jsx'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.jsx'
import { CreditCard, Smartphone, QrCode, ArrowLeft, CheckCircle } from 'lucide-react'
import PixPayment from './PixPayment.jsx'

const Checkout = ({ cartItems, onBack, onOrderComplete, user }) => {
  const [paymentMethod, setPaymentMethod] = useState('pix')
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderCompleted, setOrderCompleted] = useState(false)
  const [currentView, setCurrentView] = useState('checkout') // 'checkout', 'pix'
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    cpf: '',
    phone: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
    address: '',
    city: '',
    zipCode: ''
  })

  // Calcular totais
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 200 ? 0 : 15.99
  const total = subtotal + shipping

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Renderizar tela PIX se selecionada
  if (currentView === 'pix') {
    return (
      <PixPayment
        cartItems={cartItems}
        total={total}
        onBack={() => setCurrentView('checkout')}
        onPaymentComplete={onOrderComplete}
        orderData={formData}
      />
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (paymentMethod === 'pix') {
      // Redirecionar para tela de pagamento PIX
      setCurrentView('pix')
      return
    }

    setIsProcessing(true)

    // Simular processamento do pagamento (para outros métodos)
    await new Promise(resolve => setTimeout(resolve, 3000))

    setIsProcessing(false)
    setOrderCompleted(true)

    // Chamar callback após 2 segundos
    setTimeout(() => {
      onOrderComplete()
    }, 2000)
  }

  if (orderCompleted) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card className="text-center">
          <CardContent className="pt-6">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">Pedido Confirmado!</h2>
            <p className="text-gray-600 mb-4">
              Seu pagamento foi processado com sucesso via Mercado Pago.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                Número do pedido: <strong>MP-{Date.now()}</strong>
              </p>
              <p className="text-sm text-gray-600">
                Total pago: <strong>R$ {total.toFixed(2)}</strong>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center mb-6">
        <Button variant="ghost" onClick={onBack} className="mr-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <h1 className="text-2xl font-bold">Finalizar Compra</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulário de Checkout */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Dados Pessoais */}
            <Card>
              <CardHeader>
                <CardTitle>Dados Pessoais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cpf">CPF</Label>
                    <Input
                      id="cpf"
                      value={formData.cpf}
                      onChange={(e) => handleInputChange('cpf', e.target.value)}
                      placeholder="000.000.000-00"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="(11) 99999-9999"
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Endereço de Entrega */}
            <Card>
              <CardHeader>
                <CardTitle>Endereço de Entrega</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address">Endereço Completo</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Rua, número, complemento"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">CEP</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode}
                      onChange={(e) => handleInputChange('zipCode', e.target.value)}
                      placeholder="00000-000"
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Método de Pagamento */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <QrCode className="h-6 w-6 mr-2 text-green-600" />
                  Formas de Pagamento
                </CardTitle>
                <CardDescription>
                  Escolha sua forma de pagamento preferida
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  {/* PIX - FUNCIONANDO */}
                  <div className="flex items-center space-x-2 p-4 border-2 border-green-500 rounded-lg bg-green-50">
                    <RadioGroupItem value="pix" id="pix" />
                    <Label htmlFor="pix" className="flex items-center cursor-pointer flex-1">
                      <QrCode className="h-5 w-5 mr-3 text-green-600" />
                      <div>
                        <div className="font-semibold text-green-700">PIX - Aprovação Instantânea</div>
                        <div className="text-sm text-green-600">Pague com QR Code ou Chave PIX</div>
                      </div>
                    </Label>
                    <Badge className="bg-green-600">Disponível</Badge>
                  </div>
                  
                  {/* CARTÃO - EM MANUTENÇÃO */}
                  <div className="flex items-center space-x-2 p-4 border rounded-lg bg-gray-50 opacity-60">
                    <RadioGroupItem value="credit-card" id="credit-card" disabled />
                    <Label htmlFor="credit-card" className="flex items-center cursor-not-allowed flex-1">
                      <CreditCard className="h-5 w-5 mr-3 text-gray-400" />
                      <div>
                        <div className="font-semibold text-gray-500">Cartão de Crédito</div>
                        <div className="text-sm text-gray-400">Temporariamente indisponível</div>
                      </div>
                    </Label>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-600">Em Manutenção</Badge>
                  </div>
                  
                  {/* BOLETO - EM MANUTENÇÃO */}
                  <div className="flex items-center space-x-2 p-4 border rounded-lg bg-gray-50 opacity-60">
                    <RadioGroupItem value="boleto" id="boleto" disabled />
                    <Label htmlFor="boleto" className="flex items-center cursor-not-allowed flex-1">
                      <Smartphone className="h-5 w-5 mr-3 text-gray-400" />
                      <div>
                        <div className="font-semibold text-gray-500">Boleto Bancário</div>
                        <div className="text-sm text-gray-400">Temporariamente indisponível</div>
                      </div>
                    </Label>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-600">Em Manutenção</Badge>
                  </div>
                </RadioGroup>

                {/* Informações do PIX */}
                {paymentMethod === 'pix' && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center mb-3">
                      <QrCode className="h-5 w-5 mr-2 text-green-600" />
                      <h4 className="font-semibold text-green-700">Pagamento via PIX</h4>
                    </div>
                    <div className="space-y-2 text-sm text-green-600">
                      <p>• Aprovação instantânea após o pagamento</p>
                      <p>• Disponível 24h por dia, todos os dias</p>
                      <p>• QR Code gerado automaticamente após confirmar pedido</p>
                      <p>• Chave PIX: <strong>gustavocardosovo@gmail.com</strong></p>
                    </div>
                  </div>
                )}

                {/* Aviso de Manutenção */}
                <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center">
                    <div className="h-2 w-2 bg-orange-500 rounded-full mr-2"></div>
                    <span className="text-sm text-orange-700">
                      <strong>Aviso:</strong> Cartão e Boleto estão temporariamente em manutenção. Use PIX para pagamento instantâneo!
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              type="submit" 
              className="w-full h-12 text-lg"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processando Pagamento...
                </>
              ) : (
                `Finalizar Compra - R$ ${total.toFixed(2)}`
              )}
            </Button>
          </form>
        </div>

        {/* Resumo do Pedido */}
        <div>
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-sm text-gray-600">Qtd: {item.quantity}</p>
                  </div>
                  <p className="font-medium">
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Frete</span>
                  <span>{shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2)}`}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
              </div>

              {shipping === 0 && (
                <Badge variant="secondary" className="w-full justify-center">
                  Frete grátis para compras acima de R$ 200
                </Badge>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Checkout
