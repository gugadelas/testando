import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { QrCode, Copy, CheckCircle, Clock, ArrowLeft } from 'lucide-react'

const PixPayment = ({ cartItems, total, onBack, onPaymentComplete, orderData }) => {
  const [pixCode, setPixCode] = useState('')
  const [qrCodeData, setQrCodeData] = useState('')
  const [copied, setCopied] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15 * 60) // 15 minutos em segundos
  const [paymentStatus, setPaymentStatus] = useState('pending') // 'pending', 'completed'

  // Chave PIX do usuário
  const pixKey = 'gustavocardosovo@gmail.com'

  useEffect(() => {
    // Gerar código PIX simulado
    generatePixCode()
    
    // Timer para expiração
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    // Simular confirmação de pagamento após 30 segundos (para teste)
    const paymentTimer = setTimeout(() => {
      setPaymentStatus('completed')
      setTimeout(() => {
        onPaymentComplete()
      }, 3000)
    }, 30000)

    return () => {
      clearInterval(timer)
      clearTimeout(paymentTimer)
    }
  }, [])

  const generatePixCode = () => {
    // Gerar código PIX simulado baseado no total e timestamp
    const timestamp = Date.now()
    const code = `00020126580014br.gov.bcb.pix0136${pixKey}0208TechVibe52040000530398654${total.toFixed(2).replace('.', '')}5802BR5913TechVibe Store6009SAO PAULO62070503***6304${timestamp.toString().slice(-4)}`
    setPixCode(code)
    
    // Para QR Code, usaríamos uma biblioteca real, mas aqui vamos simular
    setQrCodeData(`data:image/svg+xml;base64,${btoa(generateQRCodeSVG(code))}`)
  }

  const generateQRCodeSVG = (data) => {
    // SVG QR Code simulado - em produção usaria uma biblioteca real
    return `<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="white"/>
      <rect x="20" y="20" width="160" height="160" fill="none" stroke="black" stroke-width="2"/>
      <text x="100" y="100" text-anchor="middle" font-family="Arial" font-size="12" fill="black">QR CODE PIX</text>
      <text x="100" y="120" text-anchor="middle" font-family="Arial" font-size="8" fill="black">R$ ${total.toFixed(2)}</text>
      <rect x="30" y="30" width="20" height="20" fill="black"/>
      <rect x="150" y="30" width="20" height="20" fill="black"/>
      <rect x="30" y="150" width="20" height="20" fill="black"/>
      <rect x="90" y="90" width="20" height="20" fill="black"/>
    </svg>`
  }

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  if (paymentStatus === 'completed') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card className="text-center">
          <CardContent className="pt-6">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">Pagamento Confirmado!</h2>
            <p className="text-gray-600 mb-4">
              Seu pagamento PIX foi processado com sucesso.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-600">
                Valor pago: <strong>R$ {total.toFixed(2)}</strong>
              </p>
              <p className="text-sm text-gray-600">
                Chave PIX: <strong>{pixKey}</strong>
              </p>
              <p className="text-sm text-gray-600">
                Data: <strong>{new Date().toLocaleString('pt-BR')}</strong>
              </p>
            </div>
            <p className="text-sm text-gray-500">
              Redirecionando em alguns segundos...
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center mb-6">
        <Button variant="ghost" onClick={onBack} className="mr-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <h1 className="text-2xl font-bold">Pagamento PIX</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* QR Code e Instruções */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <QrCode className="h-5 w-5 mr-2 text-green-600" />
                QR Code PIX
              </CardTitle>
              <CardDescription>
                Escaneie o código com seu app do banco
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              {/* QR Code */}
              <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300 mb-4">
                <img 
                  src={qrCodeData} 
                  alt="QR Code PIX" 
                  className="mx-auto w-48 h-48"
                />
              </div>

              {/* Timer */}
              <div className="flex items-center justify-center mb-4">
                <Clock className="h-4 w-4 mr-2 text-orange-500" />
                <span className="text-sm text-orange-600">
                  Expira em: <strong>{formatTime(timeLeft)}</strong>
                </span>
              </div>

              {/* Instruções */}
              <div className="text-left space-y-2 text-sm text-gray-600">
                <h4 className="font-semibold text-gray-800 mb-2">Como pagar:</h4>
                <p>1. Abra o app do seu banco</p>
                <p>2. Escolha a opção PIX</p>
                <p>3. Escaneie o QR Code acima</p>
                <p>4. Confirme o pagamento</p>
                <p>5. Aguarde a confirmação automática</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Código PIX e Resumo */}
        <div className="space-y-6">
          {/* Código PIX para Copiar */}
          <Card>
            <CardHeader>
              <CardTitle>Código PIX Copia e Cola</CardTitle>
              <CardDescription>
                Ou copie o código e cole no seu app
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 p-3 rounded-lg border mb-4">
                <p className="text-xs font-mono break-all text-gray-700">
                  {pixCode}
                </p>
              </div>
              <Button 
                onClick={copyPixCode} 
                className="w-full"
                variant={copied ? "secondary" : "default"}
              >
                {copied ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copiar Código PIX
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Resumo do Pedido */}
          <Card>
            <CardHeader>
              <CardTitle>Resumo do Pagamento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-gray-600">Qtd: {item.quantity}</p>
                  </div>
                  <p className="font-medium">
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
              
              <Separator />
              
              <div className="flex justify-between font-bold text-lg">
                <span>Total a Pagar</span>
                <span className="text-green-600">R$ {total.toFixed(2)}</span>
              </div>

              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-sm text-green-700">
                  <strong>Chave PIX:</strong> {pixKey}
                </p>
                <p className="text-sm text-green-700">
                  <strong>Favorecido:</strong> TechVibe Store
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Status do Pagamento */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600 mr-3"></div>
                <span className="text-sm text-gray-600">
                  Aguardando confirmação do pagamento...
                </span>
              </div>
              <p className="text-xs text-gray-500 text-center mt-2">
                A confirmação é automática e instantânea
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default PixPayment
