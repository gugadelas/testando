import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowLeft, ShoppingCart, Star, Truck, Clock, Shield, Heart, ChevronLeft, ChevronRight } from 'lucide-react'

const ProductDetail = ({ product, onBack, onAddToCart, user }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [selectedDelivery, setSelectedDelivery] = useState('standard')

  // Múltiplas imagens para cada produto (simulando)
  const productImages = [
    product.image,
    product.image, // Duplicando para simular múltiplas fotos
    product.image,
    product.image
  ]

  // Opções de entrega
  const deliveryOptions = [
    {
      id: 'express',
      name: 'Entrega Expressa',
      description: 'Receba no mesmo dia ou no próximo dia útil',
      price: 29.99,
      time: 'Hoje ou amanhã'
    },
    {
      id: 'standard',
      name: 'Entrega Grátis',
      description: 'Entrega gratuita em até 7 dias úteis',
      price: 0,
      time: 'Até 7 dias úteis'
    }
  ]

  // Feedbacks simulados
  const feedbacks = [
    {
      id: 1,
      user: 'João Silva',
      rating: 5,
      date: '15/12/2024',
      comment: 'Produto excelente! Chegou rapidinho e exatamente como descrito. Recomendo muito!',
      verified: true
    },
    {
      id: 2,
      user: 'Maria Santos',
      rating: 4,
      date: '12/12/2024',
      comment: 'Muito bom produto, qualidade ótima. Só demorou um pouco mais que o esperado para chegar.',
      verified: true
    },
    {
      id: 3,
      user: 'Carlos Oliveira',
      rating: 5,
      date: '10/12/2024',
      comment: 'Superou minhas expectativas! Funcionamento perfeito e embalagem impecável.',
      verified: true
    },
    {
      id: 4,
      user: 'Ana Costa',
      rating: 4,
      date: '08/12/2024',
      comment: 'Produto de qualidade, vale o investimento. Atendimento da loja também foi excelente.',
      verified: false
    },
    {
      id: 5,
      user: 'Pedro Ferreira',
      rating: 5,
      date: '05/12/2024',
      comment: 'Melhor compra que fiz esse ano! Produto chegou antes do prazo e funcionando perfeitamente.',
      verified: true
    }
  ]

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % productImages.length)
  }

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length)
  }

  const handleAddToCart = () => {
    const selectedDeliveryOption = deliveryOptions.find(option => option.id === selectedDelivery)
    onAddToCart(product.id, selectedDeliveryOption)
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ))
  }

  const averageRating = feedbacks.reduce((acc, feedback) => acc + feedback.rating, 0) / feedbacks.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" onClick={onBack} className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">Detalhes do Produto</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Galeria de Imagens */}
          <div className="space-y-4">
            {/* Imagem Principal */}
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
              <img
                src={productImages[selectedImageIndex]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
              {product.discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-red-500 text-white">
                  -{product.discount}%
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 bg-white/80 hover:bg-white"
              >
                <Heart className="h-4 w-4" />
              </Button>
              
              {/* Navegação de Imagens */}
              <Button
                variant="ghost"
                size="sm"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                onClick={prevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                onClick={nextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Miniaturas */}
            <div className="flex space-x-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImageIndex === index ? 'border-blue-500' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Informações do Produto */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-600 text-lg">{product.description}</p>
            </div>

            {/* Avaliações */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {renderStars(averageRating)}
                <span className="ml-2 text-sm font-medium text-gray-900">
                  {averageRating.toFixed(1)}
                </span>
              </div>
              <span className="text-sm text-gray-500">
                ({feedbacks.length} avaliações)
              </span>
            </div>

            {/* Preço */}
            <div className="flex items-center space-x-4">
              <span className="text-4xl font-bold text-green-600">
                R$ {product.price.toFixed(2)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-gray-500 line-through">
                  R$ {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Opções de Entrega */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Truck className="h-5 w-5 mr-2" />
                  Opções de Entrega
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {deliveryOptions.map((option) => (
                  <div
                    key={option.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      selectedDelivery === option.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedDelivery(option.id)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-900">{option.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{option.description}</p>
                        <div className="flex items-center mt-2 text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {option.time}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-gray-900">
                          {option.price === 0 ? 'Grátis' : `R$ ${option.price.toFixed(2)}`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Garantias */}
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2 text-green-600" />
                Garantia de 1 ano
              </div>
              <div className="flex items-center">
                <Truck className="h-4 w-4 mr-2 text-blue-600" />
                Frete grátis acima de R$ 200
              </div>
            </div>

            {/* Botão de Compra */}
            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full text-lg py-4"
                onClick={handleAddToCart}
                disabled={!user}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {user ? 'Adicionar ao Carrinho' : 'Faça login para comprar'}
              </Button>
              {!user && (
                <p className="text-sm text-red-600 text-center">
                  Você precisa fazer login para adicionar produtos ao carrinho
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Seção de Feedbacks */}
        <div className="mt-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Avaliações dos Clientes</CardTitle>
              <CardDescription>
                Veja o que nossos clientes estão falando sobre este produto
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {feedbacks.map((feedback) => (
                  <div key={feedback.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-3">
                          <h4 className="font-semibold text-gray-900">{feedback.user}</h4>
                          {feedback.verified && (
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              Compra Verificada
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center mt-1">
                          {renderStars(feedback.rating)}
                          <span className="ml-2 text-sm text-gray-500">{feedback.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700">{feedback.comment}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
