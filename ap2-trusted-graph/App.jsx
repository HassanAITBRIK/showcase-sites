import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Network, Shield, Zap, TrendingUp, Lock, Users, ArrowRight, Play, Sparkles, Store, Search, BarChart3, CheckCircle, BookOpen, CheckSquare, FileText, CreditCard } from 'lucide-react'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (currentPage === 'simulation') {
    return <SimulationPage onBack={() => setCurrentPage('home')} onShowHowItWorks={() => setCurrentPage('how-it-works')} />
  }

  if (currentPage === 'how-it-works') {
    return <HowItWorksPage onBack={() => setCurrentPage('simulation')} />
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-semibold text-white">Trust Graph</div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#vision" className="text-sm text-gray-300 hover:text-white transition-colors">Vision</a>
              <a href="#merchant" className="text-sm text-gray-300 hover:text-white transition-colors">For Merchants</a>
              <a href="#discovery" className="text-sm text-gray-300 hover:text-white transition-colors">Discovery</a>
              <a href="#architecture" className="text-sm text-gray-300 hover:text-white transition-colors">Architecture</a>
              <Button 
                size="sm" 
                onClick={() => setCurrentPage('simulation')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Live Demo
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-5xl mx-auto">
            <Badge className="mb-8 text-base px-6 py-2 bg-gray-800 text-gray-200 border-0 font-medium">
              Powered by AP2 Protocol
            </Badge>
            
            <h1 className="text-7xl md:text-8xl font-semibold mb-8 text-white tracking-tight leading-none">
              Trust Graph
              <br />
              <span className="text-gray-400">Commerce</span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 mb-16 font-light max-w-3xl mx-auto">
              Reputation as currency in the autonomous agent economy
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
              <Button 
                size="lg" 
                onClick={() => setCurrentPage('simulation')}
                className="text-lg px-10 py-7 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Play className="mr-2 h-5 w-5" />
                Try Live Simulation
              </Button>
              <Button 
                size="lg" 
                variant="ghost" 
                className="text-lg px-10 py-7 text-blue-400 hover:bg-gray-800 rounded-full transition-all duration-300"
              >
                Learn More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { value: '10K+', label: 'Active Agents' },
                { value: '99.9%', label: 'Trust Score' },
                { value: '$50M+', label: 'Transactions' },
                { value: '150+', label: 'Countries' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-32 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-6xl font-semibold mb-8 text-white tracking-tight">
              Reputation as Currency
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed font-light">
              Every payment becomes proof of trust. Reputation becomes a true medium of exchange 
              in the agent economy, where autonomous AI agents transact securely based on 
              verifiable economic relationships.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {[
              {
                icon: Users,
                title: "Verified Identity",
                description: "Each agent has a cryptographic key, digital signature, and verifiable AP2 transaction history."
              },
              {
                icon: TrendingUp,
                title: "Dynamic Scoring",
                description: "Reputation evolves in real-time based on interaction quality, feedback, and successful transactions."
              },
              {
                icon: Network,
                title: "Trust Network",
                description: "A decentralized graph connecting commercial partners with weights reflecting intensity and reliability."
              }
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-white">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed font-light">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Create Merchant Agent Section */}
      <section id="merchant" className="py-32 bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-6xl font-semibold mb-8 text-white tracking-tight">
                Create Your Merchant Agent
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
                Launch your autonomous merchant agent in minutes and start receiving orders from buyer agents worldwide.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                {[
                  {
                    icon: Store,
                    title: "Register Your Agent",
                    description: "Create your merchant agent profile with services, pricing, and capabilities. Get a unique cryptographic identity."
                  },
                  {
                    icon: Shield,
                    title: "Build Trust Score",
                    description: "Complete transactions successfully to build your reputation score. Higher scores unlock better payment terms."
                  },
                  {
                    icon: BarChart3,
                    title: "Get Ranked",
                    description: "Our PageRank-inspired algorithm ranks merchants based on reputation, transaction history, and network trust."
                  },
                  {
                    icon: TrendingUp,
                    title: "Grow Your Business",
                    description: "Higher rankings mean more visibility to buyer agents, leading to increased transaction volume and revenue."
                  }
                ].map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-white">{step.title}</h3>
                      <p className="text-gray-300 font-light">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Card className="border border-gray-700 bg-gray-800 p-8">
                <CardContent className="p-0">
                  <h3 className="text-2xl font-semibold mb-6 text-white">Quick Start</h3>
                  <div className="space-y-4">
                    {[
                      "Connect your AP2 wallet",
                      "Define your services & pricing",
                      "Set payment preferences",
                      "Deploy your agent to the network",
                      "Start receiving orders automatically"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-300">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-6">
                    Create Merchant Agent
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery & Ranking Section */}
      <section id="discovery" className="py-32 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-6xl font-semibold mb-8 text-white tracking-tight">
                Intelligent Merchant Discovery
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
                Our PageRank-inspired algorithm helps buyer agents discover the most trustworthy merchants, facilitating seamless transactions.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: Search,
                  title: "Smart Search",
                  description: "Buyer agents query the network for merchants matching their requirements and budget."
                },
                {
                  icon: BarChart3,
                  title: "Trust-Based Ranking",
                  description: "Merchants are ranked by reputation score, transaction history, and network trust relationships."
                },
                {
                  icon: Network,
                  title: "Network Effects",
                  description: "Merchants endorsed by highly-trusted agents receive higher rankings, creating a virtuous cycle."
                }
              ].map((feature, index) => (
                <Card key={index} className="border border-gray-700 bg-gray-900 hover:border-blue-600 transition-all duration-300 group">
                  <CardContent className="p-8 text-center">
                    <div className="w-14 h-14 bg-gray-800 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6 transition-all duration-300">
                      <feature.icon className="h-7 w-7 text-gray-300 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                    <p className="text-gray-300 font-light">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Ranking Formula */}
            <Card className="border border-gray-700 bg-gray-900">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-white text-center">How Merchants Are Ranked</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-blue-400">Ranking Factors</h4>
                    <div className="space-y-3">
                      {[
                        { label: "Reputation Score", weight: "40%" },
                        { label: "Transaction Volume", weight: "25%" },
                        { label: "Network Trust", weight: "20%" },
                        { label: "Response Time", weight: "10%" },
                        { label: "Service Quality", weight: "5%" }
                      ].map((factor, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-gray-300">{factor.label}</span>
                          <Badge className="bg-blue-900 text-blue-200 border-0">{factor.weight}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-green-400">Benefits for Buyers</h4>
                    <div className="space-y-3">
                      {[
                        "Discover trusted merchants instantly",
                        "Reduce transaction risk",
                        "Get better payment terms",
                        "Access verified service history",
                        "Automated contract negotiation"
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-32 bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-6xl font-semibold mb-8 text-white tracking-tight">
              Five-Layer Architecture
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
              An interoperable ecosystem structured around interdependent layers, 
              each playing a crucial role in establishing economic trust.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: Network,
                title: "Trust Graph Layer",
                description: "Decentralized graph recording trust relationships between agents based on verified transactions."
              },
              {
                icon: Shield,
                title: "Commerce Discovery",
                description: "PageRank-inspired registry enabling buyers to discover and compare merchants by reputation."
              },
              {
                icon: Zap,
                title: "Negotiation & Contracts",
                description: "Automatic negotiation of payment terms adjusted dynamically based on mutual trust levels."
              },
              {
                icon: TrendingUp,
                title: "Reputation Wallet",
                description: "Enhanced AP2 wallet containing economic tokens, Trust Credits, and verified transaction history."
              },
              {
                icon: Lock,
                title: "RaaS API",
                description: "Reputation-as-a-Service API allowing any third-party agent to query the Trust Graph."
              }
            ].map((feature, index) => (
              <Card 
                key={index}
                className="border border-gray-700 bg-gray-800 hover:border-blue-600 hover:shadow-xl transition-all duration-300 group"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-gray-700 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-6 transition-all duration-300">
                    <feature.icon className="h-7 w-7 text-gray-300 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed font-light">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-blue-700 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '48px 48px'
          }} />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-6xl font-semibold mb-8 text-white tracking-tight">
              Experience the Future
            </h2>
            <p className="text-2xl text-blue-100 mb-12 font-light leading-relaxed">
              See how autonomous agents transact with dynamic trust-based payment adjustments 
              in our interactive simulation.
            </p>
            
            <Button 
              size="lg" 
              onClick={() => setCurrentPage('simulation')}
              className="text-lg px-12 py-8 bg-white text-blue-600 hover:bg-gray-100 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
            >
              <Sparkles className="mr-2 h-6 w-6" />
              Launch Interactive Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-gray-950 border-t border-gray-700">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-white mb-4">Trust Graph Commerce</h3>
            <p className="text-gray-400 mb-8 font-light">Powered by AP2 Protocol and A2A-X402 Extension</p>
            <div className="flex justify-center gap-8 text-sm text-gray-400 font-light">
              <a href="#" className="hover:text-white transition-colors">Documentation</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">API Reference</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="mt-12 text-sm text-gray-500 font-light">© 2025 Trust Graph Commerce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function SimulationPage({ onBack, onShowHowItWorks }) {
  const [agents, setAgents] = useState([
    { id: 'buyer_adem', name: 'Adem', type: 'buyer', reputation: 0.72, credits: 2400, transactions: 0, accent: 'from-cyan-400 via-blue-500 to-indigo-500' },
    { id: 'buyer_hassan', name: 'Hassan', type: 'buyer', reputation: 0.64, credits: 2100, transactions: 0, accent: 'from-rose-400 via-fuchsia-500 to-purple-500' },
    { id: 'buyer_maxence', name: 'Maxence', type: 'buyer', reputation: 0.69, credits: 2600, transactions: 0, accent: 'from-amber-400 via-orange-500 to-red-500' },
    { id: 'buyer_rostan', name: 'Rostan', type: 'buyer', reputation: 0.58, credits: 1800, transactions: 0, accent: 'from-emerald-400 via-teal-500 to-cyan-500' },
    { id: 'vendor_nike', name: 'Nike', type: 'merchant', reputation: 0.82, credits: 3200, transactions: 0, rank: 1, logo: 'https://logo.clearbit.com/nike.com', logoText: '✓' },
    { id: 'vendor_airbnb', name: 'Airbnb', type: 'merchant', reputation: 0.76, credits: 2800, transactions: 0, rank: 2, logo: 'https://logo.clearbit.com/airbnb.com', logoText: '⌂' },
    { id: 'vendor_airfrance', name: 'Air France', type: 'merchant', reputation: 0.68, credits: 2600, transactions: 0, rank: 3, logo: 'https://logo.clearbit.com/airfrance.com', logoText: '✈' }
  ])
  
  const [transactions, setTransactions] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [selectedBuyer, setSelectedBuyer] = useState(null)
  const [selectedMerchant, setSelectedMerchant] = useState(null)

  const executeTransaction = (buyerId, merchantId, amount, quality) => {
    const buyer = agents.find(a => a.id === buyerId)
    const merchant = agents.find(a => a.id === merchantId)
    
    if (!buyer || !merchant || buyer.credits < amount) return

    const trustScore = merchant.reputation
    const paymentSplit = trustScore > 0.6 ? { upfront: 0.7, onDelivery: 0.3 } : { upfront: 0.5, onDelivery: 0.5 }
    
    const reputationChange = quality === 'good' ? 0.02 : quality === 'excellent' ? 0.03 : -0.05
    
    const newTransaction = {
      id: Date.now(),
      buyer: buyer.name,
      buyerAccent: buyer.accent,
      merchant: merchant.name,
      merchantLogo: merchant.logo,
      merchantLogoText: merchant.logoText,
      amount,
      quality,
      trustScore,
      paymentSplit,
      reputationChange,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      timestampMs: Date.now()
    }
    
    setTransactions(prev => [newTransaction, ...prev].slice(0, 10))
    
    setAgents(prev => {
      const updated = prev.map(agent => {
        if (agent.id === buyerId) {
          return {
            ...agent,
            credits: agent.credits - amount,
            reputation: Math.min(0.99, Math.max(0.01, agent.reputation + reputationChange * 0.5)),
            transactions: agent.transactions + 1
          }
        }
        if (agent.id === merchantId) {
          return {
            ...agent,
            credits: agent.credits + amount,
            reputation: Math.min(0.99, Math.max(0.01, agent.reputation + reputationChange)),
            transactions: agent.transactions + 1
          }
        }
        return agent
      })
      
      // Recalculate ranks
      const merchants = updated.filter(a => a.type === 'merchant')
        .sort((a, b) => b.reputation - a.reputation)
      
      return updated.map(agent => {
        if (agent.type === 'merchant') {
          const rank = merchants.findIndex(m => m.id === agent.id) + 1
          return { ...agent, rank }
        }
        return agent
      })
    })
  }

  const runRandomTransaction = () => {
    const buyers = agents.filter(a => a.type === 'buyer' && a.credits >= 100)
    const merchants = agents.filter(a => a.type === 'merchant')
    
    if (buyers.length === 0 || merchants.length === 0) return
    
    const buyer = buyers[Math.floor(Math.random() * buyers.length)]
    const merchant = merchants[Math.floor(Math.random() * merchants.length)]
    const amount = Math.floor(Math.random() * 200) + 100
    const qualities = ['good', 'good', 'good', 'excellent', 'poor']
    const quality = qualities[Math.floor(Math.random() * qualities.length)]
    
    executeTransaction(buyer.id, merchant.id, amount, quality)
  }

  const handleManualTransaction = () => {
    if (selectedBuyer && selectedMerchant) {
      executeTransaction(selectedBuyer, selectedMerchant, 150, 'good')
      setSelectedBuyer(null)
      setSelectedMerchant(null)
    }
  }

  useEffect(() => {
    let interval
    if (isRunning) {
      interval = setInterval(() => {
        runRandomTransaction()
      }, 2000)
    }
    return () => clearInterval(interval)
  }, [isRunning, agents])

  const buyers = agents.filter(a => a.type === 'buyer')
  const merchants = agents.filter(a => a.type === 'merchant').sort((a, b) => a.rank - b.rank)

  const totalVolume = transactions.reduce((sum, tx) => sum + tx.amount, 0)
  const avgTrust = merchants.length ? merchants.reduce((sum, m) => sum + m.reputation, 0) / merchants.length : 0
  const goodTransactions = transactions.filter(tx => tx.quality !== 'poor').length
  const highQualityRate = transactions.length ? Math.round((goodTransactions / transactions.length) * 100) : 100
  const recentWindowMs = 5 * 60 * 1000
  const now = Date.now()
  const recentTransactions = transactions.filter(tx => tx.timestampMs ? now - tx.timestampMs <= recentWindowMs : true)
  const liveThroughput = recentTransactions.length ? Math.max(1, Math.round((recentTransactions.length / 5) * 60)) : transactions.length ? transactions.length : 0
  const lastTransaction = transactions[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
              <span className="text-sm tracking-wide uppercase text-green-400">Live</span>
              <Button variant="ghost" onClick={onBack} className="text-gray-300 hover:bg-gray-800">
                ← Back
              </Button>
              <div className="text-2xl font-semibold text-white">Trust Graph Live Simulation</div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                onClick={onShowHowItWorks}
                className="border-blue-600 text-blue-400 hover:bg-blue-950"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                How it Works
              </Button>
              <Button 
                onClick={() => setIsRunning(!isRunning)}
                className={isRunning ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}
              >
                {isRunning ? 'Stop Auto-Run' : 'Start Auto-Run'}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Agents Panel */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border border-gray-700 bg-gray-800">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-white">Buyer Agents</h3>
                <div className="space-y-3">
                  {buyers.map(agent => (
                    <div 
                      key={agent.id}
                      onClick={() => setSelectedBuyer(agent.id)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedBuyer === agent.id 
                          ? 'border-blue-600 bg-blue-900' 
                          : 'border-gray-700 bg-gray-900 hover:border-blue-600'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${agent.accent} flex items-center justify-center text-white font-semibold`}>{agent.name.charAt(0)}</div>
                          <div>
                            <div className="font-semibold text-white text-lg">{agent.name}</div>
                            <div className="text-xs text-gray-400">AI Buyer</div>
                          </div>
                        </div>
                        <Badge className="bg-blue-800 text-blue-200 border-0">{agent.reputation.toFixed(2)}</Badge>
                      </div>
                      <div className="text-sm text-gray-400">
                        <div>Credits: {agent.credits}</div>
                        <div>Transactions: {agent.transactions}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-700 bg-gray-800">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-white">Merchant Agents (Ranked)</h3>
                <div className="space-y-3">
                  {merchants.map(agent => (
                    <div 
                      key={agent.id}
                      onClick={() => setSelectedMerchant(agent.id)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedMerchant === agent.id 
                          ? 'border-green-600 bg-green-900' 
                          : 'border-gray-700 bg-gray-900 hover:border-green-600'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-xl bg-white flex items-center justify-center overflow-hidden">
                            <img 
                              src={agent.logo} 
                              alt={`${agent.name} logo`} 
                              className="h-8 w-8 object-contain" 
                              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                            />
                            <div className="hidden text-2xl">{agent.logoText}</div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <Badge className="bg-yellow-800 text-yellow-200 border-0">#{agent.rank}</Badge>
                              <span className="font-semibold text-white text-lg">{agent.name}</span>
                            </div>
                            <div className="text-xs text-gray-400">Enterprise Merchant</div>
                          </div>
                        </div>
                        <Badge className={`border-0 ${
                          agent.reputation > 0.75 ? 'bg-green-800 text-green-200' : 
                          agent.reputation > 0.6 ? 'bg-emerald-700 text-emerald-200' : 
                          agent.reputation > 0.5 ? 'bg-yellow-800 text-yellow-200' : 
                          'bg-red-800 text-red-200'
                        }`}>
                          {agent.reputation.toFixed(2)}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-400">
                        <div>Credits: {agent.credits}</div>
                        <div>Transactions: {agent.transactions}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {selectedBuyer && selectedMerchant && (
              <Button 
                onClick={handleManualTransaction}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Execute Transaction
              </Button>
            )}
          </div>

          {/* Transactions Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-blue-600/20 bg-blue-950/40 p-5 backdrop-blur-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-blue-300 uppercase">Network Volume</span>
                  <Sparkles className="h-4 w-4 text-blue-200" />
                </div>
                <div className="mt-3 text-3xl font-semibold text-white">{totalVolume.toLocaleString()} credits</div>
                <div className="mt-2 text-xs text-blue-200/80">Rolling 24h settlement</div>
              </div>
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/30 p-5 backdrop-blur-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-emerald-200 uppercase">Trust Index</span>
                  <TrendingUp className="h-4 w-4 text-emerald-200" />
                </div>
                <div className="mt-3 text-3xl font-semibold text-white">{(avgTrust * 100).toFixed(0)}%</div>
                <div className="mt-2 text-xs text-emerald-200/80">Merchant network confidence</div>
              </div>
              <div className="rounded-2xl border border-orange-400/20 bg-orange-900/30 p-5 backdrop-blur-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-orange-200 uppercase">Live Throughput</span>
                  <Zap className="h-4 w-4 text-orange-200" />
                </div>
                <div className="mt-3 text-3xl font-semibold text-white">{liveThroughput} tx/min</div>
                <div className="mt-2 text-xs text-orange-200/80">{highQualityRate}% high-quality executions</div>
              </div>
            </div>
            <Card className="border border-gray-700 bg-gray-800/90 backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white">Recent Transactions</h3>
                    <p className="text-xs text-gray-400 mt-1">Live settlement feed from connected autonomous agents</p>
                  </div>
                  {lastTransaction && (
                    <div className="text-right text-xs text-gray-400">
                      <div>Last update</div>
                      <div className="text-sm text-white font-semibold">{lastTransaction.timestamp}</div>
                    </div>
                  )}
                </div>
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                  {transactions.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      No transactions yet. Start the simulation or select agents to execute a transaction.
                    </div>
                  ) : (
                    transactions.map(tx => (
                      <div key={tx.id} className="relative overflow-hidden rounded-2xl border border-gray-700/80 bg-gray-900/80 p-5 shadow-lg shadow-blue-500/5 transition-all duration-300 hover:border-blue-500/80 hover:shadow-blue-500/20">
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
                        <div className="flex flex-col gap-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${tx.buyerAccent ?? 'from-blue-500 to-purple-500'} flex items-center justify-center text-white font-semibold`}>{tx.buyer.charAt(0)}</div>
                              <div>
                                <div className="font-semibold text-white text-lg">{tx.buyer}</div>
                                <div className="text-xs text-gray-400">initiated → {tx.merchant}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                                <img 
                                  src={tx.merchantLogo} 
                                  alt={`${tx.merchant} logo`} 
                                  className="h-6 w-6 object-contain" 
                                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                                />
                                <div className="hidden text-xl">{tx.merchantLogoText}</div>
                              </div>
                              <Badge className={`${
                                tx.quality === 'excellent' ? 'bg-green-800 text-green-200' :
                                tx.quality === 'good' ? 'bg-blue-800 text-blue-200' :
                                'bg-red-800 text-red-200'
                              } border-0 capitalize`}>
                                {tx.quality}
                              </Badge>
                            </div>
                          </div>
                          <div className="grid sm:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-400">Amount</span>
                              <div className="mt-1 text-white font-semibold">{tx.amount.toLocaleString()} credits</div>
                            </div>
                            <div>
                              <span className="text-gray-400">Trust Score</span>
                              <div className="mt-1 text-white font-semibold">{tx.trustScore.toFixed(2)}</div>
                            </div>
                            <div>
                              <span className="text-gray-400">Payment Split</span>
                              <div className="mt-1 text-white font-semibold">{(tx.paymentSplit.upfront * 100).toFixed(0)}% / {(tx.paymentSplit.onDelivery * 100).toFixed(0)}%</div>
                              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-800">
                                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500" style={{ width: `${tx.paymentSplit.upfront * 100}%` }} />
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-400">Reputation Δ</span>
                              <div className={`mt-1 font-semibold ${tx.reputationChange > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                {tx.reputationChange > 0 ? '+' : ''}{tx.reputationChange.toFixed(2)}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{tx.timestamp}</span>
                            <span>Settlement channel • {tx.quality === 'excellent' ? 'Instant' : tx.quality === 'good' ? 'Assured' : 'Reviewing'}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

function HowItWorksPage({ onBack }) {
  const [activeStep, setActiveStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [viewMode, setViewMode] = useState('visual')
  const [showDataFlow, setShowDataFlow] = useState(true)

  // Exemple concret : Réservation de vol pour New York
  const exampleRequest = "I want a flight ticket to New York for less than 600 euros"

  const actors = [
    { id: 'user', name: 'User', icon: Users, color: 'blue', description: 'The individual who delegates a payment task to an agent' },
    { id: 'sa', name: 'Shopping Agent', icon: Sparkles, color: 'purple', description: 'AI surface that understands needs and builds the cart (e.g., Gemini, ChatGPT)' },
    { id: 'cp', name: 'Credentials Provider', icon: Shield, color: 'green', description: 'Securely manages payment credentials and methods (e.g., digital wallet)' },
    { id: 'merchant', name: 'Merchant Agent', icon: Store, color: 'orange', description: 'Showcases products and negotiates cart terms' },
    { id: 'mpp', name: 'Payment Processor', icon: CreditCard, color: 'red', description: 'Routes transaction to network/issuer' },
    { id: 'issuer', name: 'Network / Issuer', icon: Network, color: 'cyan', description: 'Payment network and financial institution' }
  ]

  const vdcTypes = [
    {
      title: 'Cart Mandate',
      subtitle: '(Human Present)',
      icon: CheckSquare,
      color: 'from-blue-500 to-cyan-500',
      description: 'Generated when user is present to authorize purchase',
      items: [
        'Verifiable identities for payer and payee',
        'Tokenized payment method representation',
        'Final transaction details (products, amount, currency)',
        'Risk-related signals container'
      ]
    },
    {
      title: 'Intent Mandate',
      subtitle: '(Human Not Present)',
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
      description: 'Used when user is not present at transaction time',
      items: [
        'Verifiable identities for payer and payee',
        'List of authorized payment methods',
        'Shopping intent with parameters',
        'Agent\'s natural language understanding',
        'Expiration time (TTL)'
      ]
    },
    {
      title: 'Payment Mandate',
      subtitle: '(Network Visibility)',
      icon: Network,
      color: 'from-emerald-500 to-teal-500',
      description: 'Shared with payment network and issuer',
      items: [
        'AI agent presence signals',
        'Transaction modality indicators',
        'Risk assessment data',
        'Audit trail information'
      ]
    }
  ]

  const transactionSteps = [
    { step: 1, actor: 'user', action: 'Shopping Prompts', description: 'User provides shopping task to their AI agent', vdc: null, 
      data: { request: exampleRequest, context: 'Travel booking' } },
    { step: 2, actor: 'sa', action: 'IntentMandate Confirmation', description: 'Shopping Agent confirms understanding of user intent', vdc: null,
      data: { parsedIntent: { destination: 'New York', maxPrice: 600, currency: 'EUR', category: 'flight' }, confidence: 0.95 } },
    { step: 3, actor: 'user', action: 'Confirm Intent', description: 'User approves the shopping request', vdc: null,
      data: { approved: true, timestamp: '2025-10-17T21:00:00Z' } },
    { step: 4, actor: 'sa', action: 'Request Payment Methods', description: 'SA provides payment context to Credentials Provider', vdc: null },
    { step: 5, actor: 'cp', action: 'Return Payment Methods', description: 'CP shares available payment methods (reference or encrypted)', vdc: null },
    { step: 6, actor: 'sa', action: 'Send IntentMandate', description: 'SA communicates shopping intent to Merchant Agent', vdc: 'intent',
      data: { intentMandate: { query: 'NYC flight <600€', dates: 'flexible', class: 'economy' }, signedBy: 'SA-Key-123' } },
    { step: 7, actor: 'merchant', action: 'Create Cart', description: 'Merchant assembles cart with SKUs, prices, and shipping', vdc: null },
    { step: 8, actor: 'merchant', action: 'Sign CartMandate', description: 'Merchant cryptographically signs cart, committing to fulfill order', vdc: 'cart',
      data: { cartMandate: { flight: 'AF1234 CDG-JFK', price: 589, currency: 'EUR', seat: '12A' }, signature: 'Merchant-Sig-XYZ' } },
    { step: 9, actor: 'sa', action: 'Get Payment Options', description: 'SA requests user payment options from CP', vdc: null },
    { step: 10, actor: 'cp', action: 'Return Payment Options', description: 'CP provides specific payment options for user selection', vdc: null },
    { step: 11, actor: 'sa', action: 'Show CartMandate', description: 'SA presents signed cart and payment options to user', vdc: 'cart',
      data: { flight: 'Air France AF1234', departure: '2025-11-15 10:30', price: '589€', seat: '12A' } },
    { step: 12, actor: 'user', action: 'Select Payment & Confirm', description: 'User reviews cart and selects payment method', vdc: null },
    { step: 13, actor: 'sa', action: 'Request Payment Token', description: 'SA requests tokenized payment credentials', vdc: null },
    { step: 14, actor: 'cp', action: 'Provide Token', description: 'CP returns payment method token', vdc: null },
    { step: 15, actor: 'sa', action: 'Create PaymentMandate', description: 'SA creates PaymentMandate with agent signals', vdc: 'payment' },
    { step: 16, actor: 'user', action: 'Sign on Trusted Device', description: 'User confirms purchase, device creates attestation', vdc: 'both',
      data: { deviceAttestation: 'iPhone-Secure-Enclave', biometric: 'FaceID-Success', signature: 'User-Sig-ABC' } },
    { step: 17, actor: 'sa', action: 'Submit to CP', description: 'SA sends PaymentMandate + attestation to CP', vdc: 'payment' },
    { step: 18, actor: 'sa', action: 'Purchase Request', description: 'SA submits purchase with PaymentMandate + attestation', vdc: 'both' },
    { step: 19, actor: 'merchant', action: 'Initiate Payment', description: 'Merchant Agent triggers payment authorization flow', vdc: null },
    { step: 20, actor: 'mpp', action: 'Request Credentials', description: 'PSP requests payment credentials with PaymentMandate', vdc: 'payment' },
    { step: 21, actor: 'cp', action: 'Provide Credentials', description: 'CP releases tokenized payment credentials', vdc: null },
    { step: 22, actor: 'mpp', action: 'Send to Network/Issuer', description: 'PSP routes transaction with AI agent presence signals', vdc: 'payment',
      data: { amount: 589, currency: 'EUR', agentPresent: true, humanPresent: true, riskScore: 0.12 } },
    { step: 23, actor: 'issuer', action: 'Authorize Transaction', description: 'Network/Issuer evaluates and approves transaction', vdc: null,
      data: { status: 'APPROVED', authCode: 'AUTH-789456', availableCredit: 3411 } },
    { step: 24, actor: 'mpp', action: 'Confirm Success', description: 'PSP sends payment receipt to all parties', vdc: null },
    { step: 25, actor: 'merchant', action: 'Fulfill Order', description: 'Merchant confirms order fulfillment', vdc: null },
    { step: 26, actor: 'user', action: 'Purchase Complete', description: 'User receives confirmation and receipt', vdc: null }
  ]

  // Auto-play effect
  useEffect(() => {
    let interval
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStep(prev => {
          if (prev >= transactionSteps.length - 1) {
            setIsPlaying(false)
            return prev
          }
          return prev + 1
        })
      }, 2000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, transactionSteps.length])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-gray-100">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="text-gray-300 hover:bg-gray-800">
                ← Back to Simulation
              </Button>
              <div className="text-2xl font-semibold text-white">How AP2 Transactions Work</div>
            </div>
            <a 
              href="https://ap2-protocol.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              Learn more at ap2-protocol.org →
            </a>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 pt-24 pb-12">
        {/* Introduction */}
        <div className="max-w-4xl mx-auto mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Understanding AP2 Protocol Transactions</h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            The Agent Payments Protocol (AP2) enables AI agents to make payments on behalf of users in a 
            <span className="text-blue-400 font-semibold"> secure, decentralized, and privacy-protecting</span> manner.
            Built on <span className="text-emerald-400 font-semibold">Verifiable Digital Credentials (VDCs)</span>, 
            AP2 creates a cryptographic audit trail for every transaction.
          </p>
        </div>

        {/* Actors Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center">Key Actors in the Ecosystem</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {actors.map((actor) => (
              <Card key={actor.id} className="border border-gray-700 bg-gray-800/50 hover:bg-gray-800 transition-all">
                <CardContent className="p-6">
                  <div className={`h-12 w-12 rounded-xl bg-${actor.color}-600 flex items-center justify-center mb-4`}>
                    <actor.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{actor.name}</h3>
                  <p className="text-sm text-gray-400">{actor.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* VDC Types Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center">Verifiable Digital Credentials (VDCs)</h2>
          <p className="text-center text-gray-300 mb-10 max-w-3xl mx-auto">
            VDCs are the trust anchors of AP2. They are tamper-evident, portable, and cryptographically signed 
            digital objects that serve as the building blocks of every transaction.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {vdcTypes.map((vdc, idx) => (
              <Card key={idx} className="border border-gray-700 bg-gray-800/50 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${vdc.color}`} />
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${vdc.color} flex items-center justify-center`}>
                      <vdc.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{vdc.title}</h3>
                      <p className="text-xs text-gray-400">{vdc.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">{vdc.description}</p>
                  <div className="space-y-2">
                    {vdc.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-400">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Transaction Flow Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center">Complete Transaction Flow</h2>
          <p className="text-center text-gray-300 mb-6 max-w-3xl mx-auto">
            Follow the <span className="font-semibold text-blue-400">26-step journey</span> of a typical AP2 Human-Present transaction, 
            from user intent to payment completion. Watch how <span className="font-semibold text-purple-400">IntentMandates</span>, 
            <span className="font-semibold text-cyan-400"> CartMandates</span>, and <span className="font-semibold text-emerald-400">PaymentMandates</span> flow 
            through the network to create trust.
          </p>
          
          {/* View Toggle and Example */}
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="bg-blue-950/30 border border-blue-500/30 rounded-xl px-6 py-3">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-sm font-semibold text-blue-300">Live Example:</span>
                <span className="text-sm text-gray-300">{exampleRequest}</span>
              </div>
            </div>
            <div className="flex gap-3">
            <Button 
              onClick={() => setViewMode('visual')}
              variant={viewMode === 'visual' ? 'default' : 'outline'}
              className={viewMode === 'visual' ? 'bg-blue-600 hover:bg-blue-700' : 'border-gray-600'}
            >
              Visual Flow
            </Button>
            <Button 
              onClick={() => setViewMode('list')}
              variant={viewMode === 'list' ? 'default' : 'outline'}
              className={viewMode === 'list' ? 'bg-blue-600 hover:bg-blue-700' : 'border-gray-600'}
            >
              Step List
            </Button>
            {viewMode === 'visual' && (
              <Button
                onClick={() => setShowDataFlow(!showDataFlow)}
                variant="outline"
                className="border-gray-600"
              >
                {showDataFlow ? '🔍 Hide Data' : '📊 Show Data'}
              </Button>
            )}
            </div>
          </div>

          {viewMode === 'visual' ? (
            <>
              {/* Network Graph Workflow */}
              <Card className="border border-gray-700 bg-gray-800/30 backdrop-blur mb-6">
                <CardContent className="p-8">
                  {/* Graph Container */}
                  <div className="relative h-[950px] bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 rounded-2xl p-8 overflow-hidden">
                    {/* Grid background */}
                    <div className="absolute inset-0 opacity-10" style={{
                      backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                      backgroundSize: '30px 30px'
                    }} />
                    
                    {/* Actor Nodes with fixed positions */}
                    {actors.map((actor, idx) => {
                      const positions = [
                        { top: '35%', left: '10%' },   // User
                        { top: '18%', left: '35%' },   // Shopping Agent
                        { top: '55%', left: '35%' },   // Credentials Provider
                        { top: '35%', left: '60%' },   // Merchant Agent
                        { top: '18%', left: '85%' },   // Payment Processor
                        { top: '55%', left: '85%' }    // Network / Issuer
                      ]
                      
                      const currentStep = transactionSteps[activeStep]
                      const isActiveActor = currentStep.actor === actor.id
                      const nextStep = transactionSteps[activeStep + 1]
                      const prevStep = activeStep > 0 ? transactionSteps[activeStep - 1] : null
                      const isInvolved = isActiveActor || (prevStep?.actor === actor.id) || (nextStep?.actor === actor.id)
                      
                      const colorClasses = {
                        blue: { from: 'from-blue-600', to: 'to-blue-800', glow: 'bg-blue-500' },
                        purple: { from: 'from-purple-600', to: 'to-purple-800', glow: 'bg-purple-500' },
                        green: { from: 'from-green-600', to: 'to-green-800', glow: 'bg-green-500' },
                        orange: { from: 'from-orange-600', to: 'to-orange-800', glow: 'bg-orange-500' },
                        red: { from: 'from-red-600', to: 'to-red-800', glow: 'bg-red-500' },
                        cyan: { from: 'from-cyan-600', to: 'to-cyan-800', glow: 'bg-cyan-500' }
                      }
                      
                      const colors = colorClasses[actor.color] || colorClasses.blue
                      
                      return (
                        <div
                          key={actor.id}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                            isActiveActor ? 'z-20 scale-110' : isInvolved ? 'z-10 scale-105' : 'z-0'
                          }`}
                          style={positions[idx]}
                        >
                          {/* Glow effect for active actor */}
                          {isActiveActor && (
                            <div className={`absolute inset-0 rounded-full ${colors.glow} opacity-30 blur-2xl animate-pulse`} />
                          )}
                          
                          {/* Pulse rings */}
                          {isActiveActor && (
                            <>
                              <div className={`absolute inset-0 rounded-full ${colors.glow} opacity-20 animate-ping`} />
                              <div className={`absolute inset-0 rounded-full border-2 ${colors.glow} opacity-40 animate-pulse scale-150`} />
                            </>
                          )}
                          
                          {/* Node */}
                          <div className={`relative h-24 w-24 rounded-full bg-gradient-to-br ${colors.from} ${colors.to} flex items-center justify-center shadow-2xl border-4 transition-all ${
                            isActiveActor ? 'border-white shadow-blue-500/50' : 'border-gray-700'
                          }`}>
                            <actor.icon className="h-10 w-10 text-white" />
                          </div>
                          
                          {/* Actor Label */}
                          <div className={`mt-3 text-center transition-all ${
                            isActiveActor ? 'text-white font-bold scale-110' : 'text-gray-400 font-semibold'
                          }`}>
                            <div className="text-sm whitespace-nowrap">{actor.name}</div>
                          </div>
                          
                          {/* Activity indicator */}
                          {isActiveActor && (
                            <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-green-500 border-2 border-gray-900 animate-pulse flex items-center justify-center">
                              <div className="h-2 w-2 rounded-full bg-white" />
                            </div>
                          )}
                        </div>
                      )
                    })}
                    
                    {/* Connection Lines with animation */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                          <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                        </marker>
                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                          <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
                        </linearGradient>
                      </defs>
                      
                      {activeStep < transactionSteps.length && (() => {
                        const currentStep = transactionSteps[activeStep]
                        const nextStep = transactionSteps[activeStep + 1]
                        
                        if (!nextStep) return null
                        
                        const fromActorIdx = actors.findIndex(a => a.id === currentStep.actor)
                        const toActorIdx = actors.findIndex(a => a.id === nextStep.actor)
                        
                        const positions = [
                          { x: '10%', y: '35%' },
                          { x: '35%', y: '18%' },
                          { x: '35%', y: '55%' },
                          { x: '60%', y: '35%' },
                          { x: '85%', y: '18%' },
                          { x: '85%', y: '55%' }
                        ]
                        
                        const from = positions[fromActorIdx]
                        const to = positions[toActorIdx]
                        
                        // Convert percentages to actual coordinates
                        const fromX = parseFloat(from.x) / 100 * 100 + '%'
                        const fromY = parseFloat(from.y) / 100 * 100 + '%'
                        const toX = parseFloat(to.x) / 100 * 100 + '%'
                        const toY = parseFloat(to.y) / 100 * 100 + '%'
                        
                        return (
                          <g key={`${fromActorIdx}-${toActorIdx}`}>
                            <line
                              x1={fromX}
                              y1={fromY}
                              x2={toX}
                              y2={toY}
                              stroke="url(#lineGradient)"
                              strokeWidth="3"
                              markerEnd="url(#arrowhead)"
                              className="animate-pulse"
                            />
                            {/* Animated data packet */}
                            <circle
                              r="6"
                              fill="#60a5fa"
                              className="animate-pulse"
                            >
                              <animateMotion
                                dur="2s"
                                repeatCount="indefinite"
                                path={`M ${fromX} ${fromY} L ${toX} ${toY}`}
                              />
                            </circle>
                          </g>
                        )
                      })()}
                      
                      {/* Show past connections with lower opacity */}
                      {transactionSteps.slice(0, activeStep).map((step, idx) => {
                        const nextStep = transactionSteps[idx + 1]
                        if (!nextStep || idx === activeStep - 1) return null
                        
                        const fromActorIdx = actors.findIndex(a => a.id === step.actor)
                        const toActorIdx = actors.findIndex(a => a.id === nextStep.actor)
                        
                        const positions = [
                          { x: '10%', y: '35%' },
                          { x: '35%', y: '18%' },
                          { x: '35%', y: '55%' },
                          { x: '60%', y: '35%' },
                          { x: '85%', y: '18%' },
                          { x: '85%', y: '55%' }
                        ]
                        
                        const from = positions[fromActorIdx]
                        const to = positions[toActorIdx]
                        
                        return (
                          <line
                            key={`past-${idx}`}
                            x1={from.x}
                            y1={from.y}
                            x2={to.x}
                            y2={to.y}
                            stroke="#1e40af"
                            strokeWidth="2"
                            strokeOpacity="0.3"
                            strokeDasharray="5,5"
                          />
                        )
                      })}
                    </svg>
                    
                    {/* Current Step Info Panel - Position plus basse */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 via-gray-900/95 to-transparent pt-8 pb-4 px-4">
                      <div className="max-w-2xl mx-auto">
                      <div className="bg-gray-900/95 backdrop-blur-xl border border-blue-500/50 rounded-2xl p-6 shadow-2xl">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
                            {transactionSteps[activeStep].step}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <h3 className="text-lg font-bold text-white">{transactionSteps[activeStep].action}</h3>
                              <Badge className="bg-blue-600 text-white border-0">
                                {actors.find(a => a.id === transactionSteps[activeStep].actor)?.name}
                              </Badge>
                              {transactionSteps[activeStep].vdc && (
                                <Badge className={`border-0 ${
                                  transactionSteps[activeStep].vdc === 'intent' ? 'bg-purple-600 text-white' :
                                  transactionSteps[activeStep].vdc === 'cart' ? 'bg-cyan-600 text-white' :
                                  transactionSteps[activeStep].vdc === 'payment' ? 'bg-emerald-600 text-white' :
                                  'bg-gradient-to-r from-cyan-600 to-emerald-600 text-white'
                                }`}>
                                  <FileText className="h-3 w-3 mr-1" />
                                  {transactionSteps[activeStep].vdc === 'intent' ? 'IntentMandate' :
                                   transactionSteps[activeStep].vdc === 'cart' ? 'CartMandate' :
                                   transactionSteps[activeStep].vdc === 'payment' ? 'PaymentMandate' :
                                   'Cart + Payment Mandate'}
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-300 leading-relaxed mb-3">
                              {transactionSteps[activeStep].description}
                            </p>
                            {showDataFlow && transactionSteps[activeStep].data && (
                              <div className="mt-3 p-3 bg-gray-950/80 rounded-lg border border-gray-700">
                                <div className="flex items-center gap-2 mb-2">
                                  <div className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                                  <span className="text-xs font-semibold text-gray-400">Data Flow</span>
                                </div>
                                <pre className="text-[10px] text-emerald-400 font-mono overflow-x-auto">
                                  {JSON.stringify(transactionSteps[activeStep].data, null, 2)}
                                </pre>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      </div>
                    </div>
                    
                    {/* Layer Labels */}
                    <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur rounded-xl p-4 border border-gray-700">
                      <h4 className="text-xs font-semibold text-white mb-3">Legend</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-gray-300">
                          <div className="h-2 w-2 rounded-full bg-blue-500" />
                          <span>Active Communication</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-300">
                          <div className="h-2 w-2 rounded-full bg-blue-700 opacity-50" />
                          <span>Past Connections</span>
                        </div>
                        <div className="h-px bg-gray-700 my-2" />
                        <div className="text-xs font-semibold text-gray-300 mb-1">VDCs</div>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <Badge className="bg-purple-600 text-white border-0 text-[10px] px-1.5 py-0">Intent</Badge>
                          <span>IntentMandate</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <Badge className="bg-cyan-600 text-white border-0 text-[10px] px-1.5 py-0">Cart</Badge>
                          <span>CartMandate</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <Badge className="bg-emerald-600 text-white border-0 text-[10px] px-1.5 py-0">Pay</Badge>
                          <span>PaymentMandate</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Indicator */}
                    <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur rounded-xl p-4 border border-gray-700">
                      <div className="text-xs font-semibold text-gray-300 mb-2">Progress</div>
                      <div className="flex items-center gap-3">
                        <div className="text-2xl font-bold text-white">{activeStep + 1}</div>
                        <div className="text-gray-500">/</div>
                        <div className="text-lg text-gray-400">{transactionSteps.length}</div>
                      </div>
                      <div className="mt-2 h-1.5 w-24 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500"
                          style={{ width: `${((activeStep + 1) / transactionSteps.length) * 100}%` }}
                        />
                      </div>
                      <div className="mt-2 text-[10px] text-gray-500">
                        {Math.round(((activeStep + 1) / transactionSteps.length) * 100)}% Complete
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                <Button
                  onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                  disabled={activeStep === 0}
                  variant="outline"
                  className="border-gray-600"
                >
                  ← Previous
                </Button>
                <Button
                  onClick={() => {
                    setIsPlaying(!isPlaying)
                    if (!isPlaying && activeStep === transactionSteps.length - 1) {
                      setActiveStep(0)
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isPlaying ? (
                    <>⏸ Pause</>
                  ) : (
                    <>▶ Play Auto</>
                  )}
                </Button>
                <Button
                  onClick={() => setActiveStep(Math.min(transactionSteps.length - 1, activeStep + 1))}
                  disabled={activeStep === transactionSteps.length - 1}
                  variant="outline"
                  className="border-gray-600"
                >
                  Next →
                </Button>
                <div className="ml-4 text-sm text-gray-400">
                  Step {activeStep + 1} of {transactionSteps.length}
                </div>
              </div>
            </>
          ) : (
            <Card className="border border-gray-700 bg-gray-800/50">
              <CardContent className="p-8">
                <div className="space-y-3">
                  {transactionSteps.map((item, idx) => {
                    const actor = actors.find(a => a.id === item.actor)
                    const colorClasses = {
                      blue: 'bg-blue-600',
                      purple: 'bg-purple-600',
                      green: 'bg-green-600',
                      orange: 'bg-orange-600',
                      red: 'bg-red-600',
                      cyan: 'bg-cyan-600'
                    }
                    const actorColor = colorClasses[actor.color] || colorClasses.blue
                    
                    return (
                      <div
                        key={idx}
                        onClick={() => setActiveStep(idx)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          activeStep === idx
                            ? 'border-blue-500 bg-blue-950/50'
                            : 'border-gray-700 bg-gray-900/50 hover:border-blue-600'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                            {item.step}
                          </div>
                          <div className="flex-shrink-0">
                            <div className={`h-8 w-8 rounded-lg ${actorColor} flex items-center justify-center`}>
                              <actor.icon className="h-4 w-4 text-white" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold text-white">{item.action}</span>
                              <Badge className="text-xs bg-gray-700 text-gray-300 border-0">{actor.name}</Badge>
                            </div>
                            {activeStep === idx && (
                              <p className="text-sm text-gray-400 mt-2">{item.description}</p>
                            )}
                          </div>
                          <ArrowRight className={`h-5 w-5 text-gray-500 transition-transform ${activeStep === idx ? 'rotate-90' : ''}`} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Key Principles */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center">Guiding Principles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Openness & Interoperability', description: 'Any compliant agent can work with any compliant merchant in a competitive environment' },
              { title: 'User Control & Privacy', description: 'User is the ultimate authority with privacy built into the core architecture' },
              { title: 'Verifiable Intent', description: 'Trust anchored to deterministic, non-repudiable proof of user intent' },
              { title: 'Clear Accountability', description: 'Cryptographic audit trail enables confident dispute resolution' }
            ].map((principle, idx) => (
              <Card key={idx} className="border border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{principle.title}</h3>
                  <p className="text-sm text-gray-400">{principle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

