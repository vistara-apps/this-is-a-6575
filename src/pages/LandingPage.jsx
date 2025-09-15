import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Users, TrendingUp, Shield, Zap } from 'lucide-react'
import AuthModal from '../components/AuthModal'

const LandingPage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false)

  const features = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Structured Pitch Feedback',
      description: 'Get actionable feedback on your pitch deck and delivery from experienced mentors and peers.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Verified Signals',
      description: 'Showcase verified credentials, team experience, and traction metrics to build instant credibility.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Curated Investor Feed',
      description: 'Investors discover promising startups through filtered feeds based on specific criteria.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Streamlined Due Diligence',
      description: 'Access standardized, verifiable data points that accelerate the funding process.'
    }
  ]

  const pricingPlans = [
    {
      name: 'Basic',
      price: 'Free',
      description: 'Perfect for getting started',
      features: [
        'Submit 1 pitch per month',
        'Basic feedback from community',
        'Profile creation',
        'Limited investor visibility'
      ]
    },
    {
      name: 'Pro',
      price: '$29/mo',
      description: 'For serious founders',
      features: [
        'Unlimited pitch submissions',
        'Priority mentor feedback',
        'Verification badges',
        'Enhanced investor matching',
        'Analytics dashboard'
      ]
    },
    {
      name: 'Premium',
      price: '$79/mo',
      description: 'Maximum exposure',
      features: [
        'Everything in Pro',
        'Direct investor introductions',
        'Personalized pitch coaching',
        'Priority support',
        'Advanced verification options'
      ]
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-bg pt-16 pb-24">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6 animate-fade-in">
              Connect Founders & Investors with{' '}
              <span className="text-primary">Verified Credibility</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8 leading-relaxed animate-fade-in">
              Empower under-networked founders to refine their pitches and showcase potential through structured feedback, 
              while helping investors efficiently discover promising startups.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <button
                onClick={() => setShowAuthModal(true)}
                className="btn-primary flex items-center justify-center space-x-2 text-lg px-8 py-4"
              >
                <span>Get Started</span>
                <ArrowRight size={20} />
              </button>
              <Link to="#features" className="btn-outline text-lg px-8 py-4">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              From pitch refinement to investor connections, we provide the tools and verification needed for funding success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 text-center hover:shadow-xl transition-all duration-300">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-lg mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              How PitchBridge Works
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* For Founders */}
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-6">For Founders</h3>
              <div className="space-y-6">
                {[
                  'Submit your pitch deck and presentation video',
                  'Receive structured feedback from mentors and peers',
                  'Upload and verify your credentials and traction metrics',
                  'Get discovered by investors matching your profile'
                ].map((step, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <p className="text-text-secondary pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* For Investors */}
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-6">For Investors</h3>
              <div className="space-y-6">
                {[
                  'Set your investment criteria and preferences',
                  'Browse curated startup feed with verified signals',
                  'Filter by industry, stage, traction, and more',
                  'Connect with promising founders efficiently'
                ].map((step, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <p className="text-text-secondary pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-text-secondary">
              Start free, upgrade as you grow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`card p-8 relative ${index === 1 ? 'ring-2 ring-primary' : ''}`}>
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-text-primary mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-primary mb-2">{plan.price}</div>
                  <p className="text-text-secondary">{plan.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setShowAuthModal(true)}
                  className={index === 1 ? 'btn-primary w-full' : 'btn-outline w-full'}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Bridge the Gap?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of founders and investors who are already building successful connections on PitchBridge.
          </p>
          <button
            onClick={() => setShowAuthModal(true)}
            className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors duration-200"
          >
            Start Building Connections
          </button>
        </div>
      </section>

      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </>
  )
}

export default LandingPage