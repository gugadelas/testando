import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowLeft, Search, ChevronDown, ChevronUp, MessageCircle, Phone, Mail, Clock } from 'lucide-react'

const HelpCenter = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedFaq, setExpandedFaq] = useState(null)

  const faqCategories = [
    {
      title: 'Pedidos e Compras',
      questions: [
        {
          id: 1,
          question: 'Como faço um pedido?',
          answer: 'Para fazer um pedido, navegue pelos produtos, adicione ao carrinho e finalize a compra. É necessário estar logado para completar a compra.'
        },
        {
          id: 2,
          question: 'Posso alterar ou cancelar meu pedido?',
          answer: 'Você pode cancelar seu pedido em até 1 hora após a confirmação. Para alterações, entre em contato conosco imediatamente.'
        },
        {
          id: 3,
          question: 'Como acompanho meu pedido?',
          answer: 'Após a confirmação do pagamento, você receberá um código de rastreamento por email para acompanhar sua entrega.'
        },
        {
          id: 4,
          question: 'Qual o prazo de entrega?',
          answer: 'Oferecemos entrega expressa (mesmo dia ou próximo dia útil) por R$ 29,99 ou entrega grátis em até 7 dias úteis.'
        }
      ]
    },
    {
      title: 'Pagamentos',
      questions: [
        {
          id: 5,
          question: 'Quais formas de pagamento vocês aceitam?',
          answer: 'Atualmente aceitamos apenas PIX. Cartão de crédito e boleto estão temporariamente em manutenção.'
        },
        {
          id: 6,
          question: 'Como funciona o pagamento via PIX?',
          answer: 'Após finalizar o pedido, você receberá um QR Code e a chave PIX para realizar o pagamento. O prazo é de 15 minutos.'
        },
        {
          id: 7,
          question: 'Quando meu pagamento será confirmado?',
          answer: 'Pagamentos via PIX são confirmados instantaneamente. Você receberá uma confirmação por email.'
        },
        {
          id: 8,
          question: 'Posso parcelar minha compra?',
          answer: 'No momento, não oferecemos parcelamento. Apenas pagamento à vista via PIX.'
        }
      ]
    },
    {
      title: 'Entrega e Frete',
      questions: [
        {
          id: 9,
          question: 'Para quais regiões vocês entregam?',
          answer: 'Entregamos para todo o Brasil. O prazo pode variar conforme a localização.'
        },
        {
          id: 10,
          question: 'Como funciona a entrega expressa?',
          answer: 'A entrega expressa custa R$ 29,99 e garante a entrega no mesmo dia ou próximo dia útil para regiões metropolitanas.'
        },
        {
          id: 11,
          question: 'A entrega grátis tem prazo mínimo?',
          answer: 'Sim, a entrega grátis tem prazo de até 7 dias úteis e está disponível para todos os produtos.'
        },
        {
          id: 12,
          question: 'Preciso estar em casa para receber?',
          answer: 'Sim, é necessário que alguém esteja presente para receber o produto e assinar o comprovante de entrega.'
        }
      ]
    },
    {
      title: 'Produtos e Garantia',
      questions: [
        {
          id: 13,
          question: 'Todos os produtos têm garantia?',
          answer: 'Sim, todos os produtos têm garantia de 1 a 3 anos, dependendo da categoria e fabricante.'
        },
        {
          id: 14,
          question: 'Como acionar a garantia?',
          answer: 'Entre em contato conosco com o número do pedido e descrição do problema. Avaliaremos e daremos as instruções.'
        },
        {
          id: 15,
          question: 'Os produtos são originais?',
          answer: 'Sim, trabalhamos apenas com produtos originais e fornecedores autorizados.'
        },
        {
          id: 16,
          question: 'Posso ver o produto antes de comprar?',
          answer: 'Não temos loja física, mas oferecemos fotos detalhadas e descrições completas de todos os produtos.'
        }
      ]
    },
    {
      title: 'Conta e Login',
      questions: [
        {
          id: 17,
          question: 'Como criar uma conta?',
          answer: 'Clique em "Entrar" e depois em "Criar conta grátis". Preencha seus dados e confirme o email.'
        },
        {
          id: 18,
          question: 'Esqueci minha senha, o que fazer?',
          answer: 'Na tela de login, clique em "Esqueceu sua senha?" e siga as instruções enviadas por email.'
        },
        {
          id: 19,
          question: 'Posso alterar meus dados cadastrais?',
          answer: 'Sim, após fazer login, você pode atualizar seus dados pessoais e endereço de entrega.'
        },
        {
          id: 20,
          question: 'É obrigatório ter conta para comprar?',
          answer: 'Sim, é necessário estar logado para adicionar produtos ao carrinho e finalizar compras.'
        }
      ]
    }
  ]

  const allQuestions = faqCategories.flatMap(category => category.questions)
  const filteredQuestions = searchTerm 
    ? allQuestions.filter(q => 
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allQuestions

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id)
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
            <h1 className="text-2xl font-bold text-gray-900">Central de Ajuda</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Busque por dúvidas, produtos, pagamentos..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Contact Options */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <MessageCircle className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">WhatsApp</h3>
              <p className="text-sm text-gray-600 mb-3">Fale conosco pelo WhatsApp</p>
              <Badge variant="secondary">Online</Badge>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Mail className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-gray-600 mb-3">contato@techvibe.com.br</p>
              <Badge variant="secondary">24h</Badge>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Horário</h3>
              <p className="text-sm text-gray-600 mb-3">Seg-Sex: 8h às 18h</p>
              <Badge variant="secondary">Úteis</Badge>
            </CardContent>
          </Card>
        </div>

        {/* FAQ */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Perguntas Frequentes
            </CardTitle>
            <CardDescription>
              {searchTerm ? `${filteredQuestions.length} resultado(s) encontrado(s)` : 'Encontre respostas para as dúvidas mais comuns'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {searchTerm ? (
              // Resultados da busca
              <div className="space-y-4">
                {filteredQuestions.map((question) => (
                  <div key={question.id} className="border rounded-lg">
                    <button
                      onClick={() => toggleFaq(question.id)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium">{question.question}</span>
                      {expandedFaq === question.id ? (
                        <ChevronUp className="h-5 w-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                      )}
                    </button>
                    {expandedFaq === question.id && (
                      <div className="px-4 pb-3 text-gray-600 border-t bg-gray-50">
                        <p className="pt-3">{question.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              // Categorias
              <div className="space-y-6">
                {faqCategories.map((category) => (
                  <div key={category.title}>
                    <h3 className="text-lg font-semibold mb-4 text-gray-900">{category.title}</h3>
                    <div className="space-y-2">
                      {category.questions.map((question) => (
                        <div key={question.id} className="border rounded-lg">
                          <button
                            onClick={() => toggleFaq(question.id)}
                            className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                          >
                            <span className="font-medium">{question.question}</span>
                            {expandedFaq === question.id ? (
                              <ChevronUp className="h-5 w-5 text-gray-400" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-gray-400" />
                            )}
                          </button>
                          {expandedFaq === question.id && (
                            <div className="px-4 pb-3 text-gray-600 border-t bg-gray-50">
                              <p className="pt-3">{question.answer}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default HelpCenter
