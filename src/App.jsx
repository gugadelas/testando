import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Search, ShoppingCart, User, Menu, Star, Heart, Filter, LogOut } from 'lucide-react'
import Cart from './components/Cart.jsx'
import Checkout from './components/Checkout.jsx'
import Login from './components/Login.jsx'
import ProductDetail from './components/ProductDetail.jsx'
import HelpCenter from './components/HelpCenter.jsx'
import Contact from './components/Contact.jsx'
import Warranty from './components/Warranty.jsx'
import Returns from './components/Returns.jsx'
import './App.css'

// Importar as imagens
import smartphone1 from './assets/smartphone1.jpg'
import smartphone2 from './assets/smartphone2.jpg'
import smartphone3 from './assets/smartphone3.jpg'
import laptops from './assets/laptops.jpg'
import notebook from './assets/notebook.jpg'
import headphones1 from './assets/headphones1.jpg'
import headphones2 from './assets/headphones2.jpg'
// Importar as novas imagens
import geladeira1 from './assets/VEvNpDXx83yi.jpg'
import geladeira2 from './assets/8CawVwZr8rQc.jpg'
import geladeira3 from './assets/CT2lU5DVt9Qx.jpg'
import tv1 from './assets/O4AygHN8LBKg.jpg'
import tv2 from './assets/cdbl9ubEBH3m.jpg'
import tv3 from './assets/reCmZLucrWNV.jpg'
import tablet1 from './assets/unGSWlv6FwNe.jpg'
import tablet2 from './assets/eVF04VERWhoH.jpg'
import microondas from './assets/microondas-premium.jpg'
import cooktop from './assets/fogao-cooktop.jpg'
import lavadora from './assets/lavadora-roupas.jpg'
import arcondicionado from './assets/ar-condicionado.jpg'
import aspirador from './assets/aspirador-robo.jpg'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [currentView, setCurrentView] = useState('store') // 'store', 'cart', 'checkout', 'login', 'product', 'help', 'contact', 'warranty', 'returns'
  const [user, setUser] = useState(null) // Estado do usuário logado
  const [selectedProduct, setSelectedProduct] = useState(null) // Produto selecionado para detalhes

  // Dados dos produtos - CATÁLOGO EXTENSO
  const products = [
    // SMARTPHONES
    {
      id: 1,
      name: 'Smartphone Xiaomi 14 Ultra',
      price: 2899.99,
      originalPrice: 3299.99,
      image: smartphone1,
      category: 'Smartphones',
      rating: 4.8,
      reviews: 1247,
      discount: 12,
      description: 'Smartphone premium com câmera profissional de 50MP e processador Snapdragon 8 Gen 3'
    },
    {
      id: 2,
      name: 'Kit Eletrônicos Premium',
      price: 899.99,
      originalPrice: 1199.99,
      image: smartphone2,
      category: 'Smartphones',
      rating: 4.6,
      reviews: 892,
      discount: 25,
      description: 'Kit completo com smartphone, carregador wireless e acessórios premium'
    },
    {
      id: 3,
      name: 'Motorola Edge 50 Pro',
      price: 1599.99,
      originalPrice: 1899.99,
      image: smartphone3,
      category: 'Smartphones',
      rating: 4.7,
      reviews: 634,
      discount: 16,
      description: 'Smartphone com tela curva OLED de 6.7" e carregamento rápido de 125W'
    },
    {
      id: 4,
      name: 'iPhone 15 Pro Max 256GB',
      price: 8999.99,
      originalPrice: 9999.99,
      image: smartphone1,
      category: 'Smartphones',
      rating: 4.9,
      reviews: 2341,
      discount: 10,
      description: 'iPhone 15 Pro Max com chip A17 Pro, câmera de 48MP e tela Super Retina XDR'
    },
    {
      id: 5,
      name: 'Samsung Galaxy S24 Ultra',
      price: 6999.99,
      originalPrice: 7999.99,
      image: smartphone2,
      category: 'Smartphones',
      rating: 4.8,
      reviews: 1876,
      discount: 13,
      description: 'Galaxy S24 Ultra com S Pen integrada, câmera de 200MP e tela Dynamic AMOLED 2X'
    },

    // NOTEBOOKS E COMPUTADORES
    {
      id: 6,
      name: 'Notebooks Premium Collection',
      price: 4299.99,
      originalPrice: 4999.99,
      image: laptops,
      category: 'Notebooks',
      rating: 4.9,
      reviews: 456,
      discount: 14,
      description: 'Coleção de notebooks premium para trabalho e gaming'
    },
    {
      id: 7,
      name: 'Notebook Gamer RGB',
      price: 3599.99,
      originalPrice: 3999.99,
      image: notebook,
      category: 'Notebooks',
      rating: 4.8,
      reviews: 723,
      discount: 10,
      description: 'Notebook gamer com placa de vídeo dedicada e teclado RGB'
    },
    {
      id: 8,
      name: 'MacBook Pro M3 14"',
      price: 12999.99,
      originalPrice: 14999.99,
      image: laptops,
      category: 'Notebooks',
      rating: 4.9,
      reviews: 892,
      discount: 13,
      description: 'MacBook Pro com chip M3, 16GB RAM, 512GB SSD e tela Liquid Retina XDR'
    },
    {
      id: 9,
      name: 'Dell XPS 13 Plus',
      price: 7999.99,
      originalPrice: 8999.99,
      image: notebook,
      category: 'Notebooks',
      rating: 4.7,
      reviews: 634,
      discount: 11,
      description: 'Ultrabook Dell XPS 13 Plus com Intel Core i7, 16GB RAM e design premium'
    },

    // ÁUDIO E SOM
    {
      id: 10,
      name: 'Headphone Noise Cancelling',
      price: 299.99,
      originalPrice: 399.99,
      image: headphones1,
      category: 'Áudio',
      rating: 4.7,
      reviews: 1089,
      discount: 25,
      description: 'Fone de ouvido com cancelamento ativo de ruído e 30h de bateria'
    },
    {
      id: 11,
      name: 'Sony Headphones MDR',
      price: 199.99,
      originalPrice: 249.99,
      image: headphones2,
      category: 'Áudio',
      rating: 4.6,
      reviews: 567,
      discount: 20,
      description: 'Fone de ouvido Sony com qualidade de áudio profissional'
    },
    {
      id: 12,
      name: 'AirPods Pro 2ª Geração',
      price: 1899.99,
      originalPrice: 2199.99,
      image: headphones1,
      category: 'Áudio',
      rating: 4.8,
      reviews: 1456,
      discount: 14,
      description: 'AirPods Pro com cancelamento ativo de ruído e áudio espacial'
    },
    {
      id: 13,
      name: 'JBL Charge 5 Bluetooth',
      price: 599.99,
      originalPrice: 699.99,
      image: headphones2,
      category: 'Áudio',
      rating: 4.6,
      reviews: 892,
      discount: 14,
      description: 'Caixa de som JBL Charge 5 portátil com 20h de bateria e resistente à água'
    },

    // GELADEIRAS E REFRIGERAÇÃO
    {
      id: 14,
      name: 'Geladeira Brastemp Frost Free 479L',
      price: 3299.99,
      originalPrice: 3799.99,
      image: geladeira1,
      category: 'Geladeiras',
      rating: 4.7,
      reviews: 743,
      discount: 13,
      description: 'Geladeira Brastemp Frost Free Inverse A+++ 479 Litros Inox com tecnologia inverter'
    },
    {
      id: 15,
      name: 'Geladeira Brastemp French Door 554L',
      price: 4899.99,
      originalPrice: 5499.99,
      image: geladeira2,
      category: 'Geladeiras',
      rating: 4.8,
      reviews: 567,
      discount: 11,
      description: 'Geladeira French Door 554L Inverter Inox com dispenser de água'
    },
    {
      id: 16,
      name: 'Geladeira Electrolux Frost Free 581L',
      price: 3799.99,
      originalPrice: 4299.99,
      image: geladeira3,
      category: 'Geladeiras',
      rating: 4.6,
      reviews: 892,
      discount: 12,
      description: 'Geladeira Electrolux Frost Free Inverter 581L FlexiSpace com 4 portas'
    },
    {
      id: 17,
      name: 'Geladeira Samsung Side by Side 617L',
      price: 5299.99,
      originalPrice: 5999.99,
      image: geladeira1,
      category: 'Geladeiras',
      rating: 4.8,
      reviews: 456,
      discount: 12,
      description: 'Geladeira Samsung Side by Side 617L com dispenser de água e gelo'
    },

    // TELEVISÕES E SMART TVS
    {
      id: 18,
      name: 'Smart TV 32" HD Android',
      price: 1299.99,
      originalPrice: 1599.99,
      image: tv1,
      category: 'TVs',
      rating: 4.5,
      reviews: 1234,
      discount: 19,
      description: 'Smart TV 32 polegadas HD com Android TV, Wi-Fi e controle por voz'
    },
    {
      id: 19,
      name: 'Fire TV 32" 2-Series HD',
      price: 1199.99,
      originalPrice: 1399.99,
      image: tv2,
      category: 'TVs',
      rating: 4.4,
      reviews: 892,
      discount: 14,
      description: 'Fire TV 32" HD smart TV com Alexa integrada e acesso a streaming'
    },
    {
      id: 20,
      name: 'Samsung QLED 55" 4K',
      price: 4999.99,
      originalPrice: 5999.99,
      image: tv3,
      category: 'TVs',
      rating: 4.9,
      reviews: 567,
      discount: 17,
      description: 'Smart TV Samsung QLED 55" 4K com Quantum Dot e HDR10+'
    },
    {
      id: 21,
      name: 'LG OLED 65" 4K Smart TV',
      price: 8999.99,
      originalPrice: 10999.99,
      image: tv1,
      category: 'TVs',
      rating: 4.9,
      reviews: 743,
      discount: 18,
      description: 'Smart TV LG OLED 65" 4K com tecnologia OLED e webOS'
    },

    // TABLETS E IPADS
    {
      id: 22,
      name: 'Tablet Android 10" 128GB',
      price: 899.99,
      originalPrice: 1199.99,
      image: tablet1,
      category: 'Tablets',
      rating: 4.3,
      reviews: 456,
      discount: 25,
      description: 'Tablet Android 10 polegadas com 128GB de armazenamento e tela Full HD'
    },
    {
      id: 23,
      name: 'iPad Air 5ª Geração 256GB',
      price: 4999.99,
      originalPrice: 5699.99,
      image: tablet2,
      category: 'Tablets',
      rating: 4.8,
      reviews: 892,
      discount: 12,
      description: 'iPad Air com chip M1, tela Liquid Retina de 10.9" e 256GB de armazenamento'
    },
    {
      id: 24,
      name: 'Samsung Galaxy Tab S9 Ultra',
      price: 6999.99,
      originalPrice: 7999.99,
      image: tablet1,
      category: 'Tablets',
      rating: 4.7,
      reviews: 634,
      discount: 13,
      description: 'Galaxy Tab S9 Ultra com tela AMOLED de 14.6", S Pen incluída e 512GB'
    },

    // ELETRODOMÉSTICOS DE COZINHA
    {
      id: 25,
      name: 'Micro-ondas Premium Digital 32L',
      price: 899.99,
      originalPrice: 1099.99,
      image: microondas,
      category: 'Eletrodomésticos',
      rating: 4.6,
      reviews: 743,
      discount: 18,
      description: 'Micro-ondas de aço inoxidável com display digital, painel touch e 32 litros'
    },
    {
      id: 26,
      name: 'Cooktop Indução 4 Bocas Vitrocerâmico',
      price: 1599.99,
      originalPrice: 1899.99,
      image: cooktop,
      category: 'Eletrodomésticos',
      rating: 4.7,
      reviews: 567,
      discount: 16,
      description: 'Fogão cooktop de indução com 4 bocas, superfície vitrocerâmica e controles digitais'
    },
    {
      id: 27,
      name: 'Máquina de Lavar 11kg Front Load',
      price: 2299.99,
      originalPrice: 2699.99,
      image: lavadora,
      category: 'Eletrodomésticos',
      rating: 4.8,
      reviews: 892,
      discount: 15,
      description: 'Máquina de lavar roupas 11kg front-load com display LED e 15 programas'
    },
    {
      id: 28,
      name: 'Lava-louças Brastemp 14 Serviços',
      price: 3199.99,
      originalPrice: 3699.99,
      image: microondas,
      category: 'Eletrodomésticos',
      rating: 4.5,
      reviews: 456,
      discount: 14,
      description: 'Lava-louças Brastemp para 14 serviços com 6 programas de lavagem'
    },

    // AR CONDICIONADO E CLIMATIZAÇÃO
    {
      id: 29,
      name: 'Ar Condicionado Split 12000 BTUs',
      price: 1899.99,
      originalPrice: 2299.99,
      image: arcondicionado,
      category: 'Climatização',
      rating: 4.6,
      reviews: 1089,
      discount: 17,
      description: 'Ar condicionado split 12000 BTUs inverter com controle remoto e Wi-Fi'
    },
    {
      id: 30,
      name: 'Ar Condicionado Portátil 10000 BTUs',
      price: 1599.99,
      originalPrice: 1899.99,
      image: arcondicionado,
      category: 'Climatização',
      rating: 4.4,
      reviews: 743,
      discount: 16,
      description: 'Ar condicionado portátil 10000 BTUs com função desumidificador'
    },

    // ASPIRADORES E LIMPEZA
    {
      id: 31,
      name: 'Aspirador Robô Inteligente WiFi',
      price: 1299.99,
      originalPrice: 1599.99,
      image: aspirador,
      category: 'Limpeza',
      rating: 4.7,
      reviews: 892,
      discount: 19,
      description: 'Aspirador de pó robô inteligente com WiFi, mapeamento e controle por app'
    },
    {
      id: 32,
      name: 'Aspirador Vertical Sem Fio 2 em 1',
      price: 699.99,
      originalPrice: 899.99,
      image: aspirador,
      category: 'Limpeza',
      rating: 4.5,
      reviews: 567,
      discount: 22,
      description: 'Aspirador vertical sem fio 2 em 1 com bateria de lítio e múltiplos acessórios'
    },

    // MAIS PRODUTOS PARA COMPLETAR O CATÁLOGO
    {
      id: 33,
      name: 'Monitor Gamer 27" 144Hz Curvo',
      price: 1899.99,
      originalPrice: 2299.99,
      image: tv3,
      category: 'Monitores',
      rating: 4.8,
      reviews: 634,
      discount: 17,
      description: 'Monitor gamer curvo 27" Full HD 144Hz com FreeSync e 1ms de resposta'
    },
    {
      id: 34,
      name: 'Impressora Multifuncional Laser',
      price: 899.99,
      originalPrice: 1199.99,
      image: notebook,
      category: 'Impressoras',
      rating: 4.5,
      reviews: 456,
      discount: 25,
      description: 'Impressora multifuncional laser com Wi-Fi, scanner e copiadora'
    },
    {
      id: 35,
      name: 'Cafeteira Expresso Automática',
      price: 2499.99,
      originalPrice: 2999.99,
      image: microondas,
      category: 'Eletrodomésticos',
      rating: 4.7,
      reviews: 743,
      discount: 17,
      description: 'Cafeteira expresso automática com moedor integrado e espumador de leite'
    }
  ]

  const categories = ['Todos', 'Smartphones', 'Notebooks', 'Áudio', 'Geladeiras', 'TVs', 'Tablets', 'Eletrodomésticos', 'Climatização', 'Limpeza', 'Monitores', 'Impressoras']

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (productId) => {
    if (!user) {
      alert('Você precisa fazer login para adicionar produtos ao carrinho!');
      setCurrentView('login');
      return;
    }
    
    const product = products.find(p => p.id === productId)
    if (product) {
      setCartItems(prevItems => {
        const existingItem = prevItems.find(item => item.id === productId)
        if (existingItem) {
          return prevItems.map(item =>
            item.id === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        } else {
          return [...prevItems, { ...product, quantity: 1 }]
        }
      })
    }
  }

  const updateQuantity = (productId, newQuantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const handleOrderComplete = () => {
    setCartItems([])
    setCurrentView('store')
  }

  const handleLogin = (userData) => {
    setUser(userData)
    setCurrentView('store')
  }

  const handleLogout = () => {
    setUser(null)
    setCartItems([])
    setCurrentView('store')
  }

  const viewProduct = (productId) => {
    const product = products.find(p => p.id === productId)
    setSelectedProduct(product)
    setCurrentView('product')
  }

  // Renderizar view baseada no estado atual
  if (currentView === 'login') {
    return (
      <Login
        onBack={() => setCurrentView('store')}
        onLogin={handleLogin}
      />
    )
  }

  if (currentView === 'product' && selectedProduct) {
    return (
      <ProductDetail
        product={selectedProduct}
        onBack={() => setCurrentView('store')}
        onAddToCart={addToCart}
        user={user}
      />
    )
  }

  if (currentView === 'cart') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Cart
          cartItems={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onBack={() => setCurrentView('store')}
          onCheckout={() => setCurrentView('checkout')}
        />
      </div>
    )
  }

  if (currentView === 'checkout') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Checkout
          cartItems={cartItems}
          onBack={() => setCurrentView('cart')}
          onOrderComplete={handleOrderComplete}
          user={user}
        />
      </div>
    )
  }

  if (currentView === 'help') {
    return <HelpCenter onBack={() => setCurrentView('store')} />
  }

  if (currentView === 'contact') {
    return <Contact onBack={() => setCurrentView('store')} />
  }

  if (currentView === 'warranty') {
    return <Warranty onBack={() => setCurrentView('store')} />
  }

  if (currentView === 'returns') {
    return <Returns onBack={() => setCurrentView('store')} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">TechVibe</h1>
              <span className="ml-2 text-sm text-gray-500">Eletrônicos</span>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full"
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">
                    Olá, <strong>{user.name.split(' ')[0]}</strong>
                  </span>
                  <Button variant="ghost" size="sm" onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Sair
                  </Button>
                </div>
              ) : (
                <Button variant="ghost" size="sm" onClick={() => setCurrentView('login')}>
                  <User className="h-4 w-4 mr-2" />
                  Entrar
                </Button>
              )}
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative"
                onClick={() => setCurrentView('cart')}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Carrinho
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Bem-vindo à TechVibe</h2>
          <p className="text-xl mb-8">Os melhores eletrônicos com preços incríveis</p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            Explorar Produtos
          </Button>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center space-x-4 mb-8">
          <Filter className="h-5 w-5 text-gray-600" />
          <span className="font-medium text-gray-700">Categorias:</span>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="p-0">
                <div 
                  className="relative overflow-hidden rounded-t-lg cursor-pointer"
                  onClick={() => viewProduct(product.id)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.discount > 0 && (
                    <Badge className="absolute top-2 left-2 bg-red-500">
                      -{product.discount}%
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle 
                  className="text-lg mb-2 line-clamp-2 cursor-pointer hover:text-blue-600 transition-colors"
                  onClick={() => viewProduct(product.id)}
                >
                  {product.name}
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </CardDescription>
                
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-2xl font-bold text-green-600">
                    R$ {product.price.toFixed(2)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      R$ {product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button
                  className="w-full"
                  onClick={() => addToCart(product.id)}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Adicionar ao Carrinho
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">TechVibe</h3>
              <p className="text-gray-400">
                Sua loja de eletrônicos com os melhores preços e qualidade garantida.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categorias</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Smartphones</li>
                <li>Notebooks</li>
                <li>Áudio</li>
                <li>Acessórios</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Atendimento</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setCurrentView('help')} className="hover:text-white transition-colors">Central de Ajuda</button></li>
                <li><button onClick={() => setCurrentView('returns')} className="hover:text-white transition-colors">Trocas e Devoluções</button></li>
                <li><button onClick={() => setCurrentView('warranty')} className="hover:text-white transition-colors">Garantia</button></li>
                <li><button onClick={() => setCurrentView('contact')} className="hover:text-white transition-colors">Fale Conosco</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Pagamento</h4>
              <p className="text-gray-400 mb-2">
                Aceitamos Mercado Pago e principais cartões
              </p>
              <div className="flex space-x-2">
                <Badge variant="outline" className="text-green-400 border-green-400">
                  PIX
                </Badge>
                <Badge variant="outline" className="text-blue-400 border-blue-400">
                  Cartão
                </Badge>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 TechVibe. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
