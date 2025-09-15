import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  Filter, 
  Search, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Users, 
  TrendingUp,
  Shield,
  Eye,
  Heart,
  ExternalLink
} from 'lucide-react'

const InvestorFeed = () => {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    industry: '',
    stage: '',
    minFunding: '',
    maxFunding: '',
    location: '',
    verified: false
  })
  const [showFilters, setShowFilters] = useState(false)

  // Mock startup data
  const startups = [
    {
      id: 1,
      title: 'AI-Powered Customer Analytics',
      company: 'DataInsight',
      founder: 'Sarah Chen',
      industry: 'SaaS',
      stage: 'Seed',
      funding: '$500K',
      location: 'San Francisco, CA',
      description: 'Advanced customer behavior analytics using machine learning to help e-commerce businesses increase conversion rates.',
      traction: '50K+ users, $10K MRR',
      verified: ['team', 'traction'],
      views: 234,
      saves: 12,
      lastActive: '2 days ago',
      tags: ['AI/ML', 'Analytics', 'SaaS']
    },
    {
      id: 2,
      title: 'Sustainable Food Delivery',
      company: 'GreenEats',
      founder: 'Marcus Johnson',
      industry: 'Food Tech',
      stage: 'Pre-Seed',
      funding: '$250K',
      location: 'Austin, TX',
      description: 'Zero-waste food delivery platform connecting local restaurants with eco-conscious consumers.',
      traction: '500 orders/week, 25 restaurants',
      verified: ['team'],
      views: 189,
      saves: 8,
      lastActive: '1 day ago',
      tags: ['Sustainability', 'Food', 'Marketplace']
    },
    {
      id: 3,
      title: 'Remote Team Collaboration',
      company: 'WorkSync',
      founder: 'Elena Rodriguez',
      industry: 'Productivity',
      stage: 'Series A',
      funding: '$2M',
      location: 'New York, NY',
      description: 'Next-generation collaboration platform designed for distributed teams with real-time sync capabilities.',
      traction: '1000+ teams, $50K MRR',
      verified: ['team', 'traction', 'milestone'],
      views: 456,
      saves: 28,
      lastActive: '3 hours ago',
      tags: ['Productivity', 'Remote Work', 'SaaS']
    },
    {
      id: 4,
      title: 'Healthcare Data Security',
      company: 'MedSecure',
      founder: 'Dr. James Wilson',
      industry: 'HealthTech',
      stage: 'Seed',
      funding: '$750K',
      location: 'Boston, MA',
      description: 'HIPAA-compliant data security platform for healthcare providers with advanced encryption.',
      traction: '20+ hospitals, $25K MRR',
      verified: ['team', 'traction'],
      views: 312,
      saves: 19,
      lastActive: '5 hours ago',
      tags: ['Healthcare', 'Security', 'Compliance']
    }
  ]

  const handleFilterChange = (key, value) => {
    setFilters({
      ...filters,
      [key]: value
    })
  }

  const getVerificationBadges = (verified) => {
    const badges = {
      team: { label: 'Team', color: 'bg-blue-100 text-blue-800' },
      traction: { label: 'Traction', color: 'bg-green-100 text-green-800' },
      milestone: { label: 'Milestone', color: 'bg-purple-100 text-purple-800' }
    }
    
    return verified.map(type => badges[type])
  }

  if (!user || user.role !== 'investor') {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Access Denied</h1>
        <p className="text-text-secondary">Only investors can access the startup feed.</p>
      </div>
    )
  }

  return (
    <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Startup Feed</h1>
        <p className="text-text-secondary">
          Discover promising startups that match your investment criteria
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search startups, industries, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          
          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-outline flex items-center space-x-2"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Industry
                </label>
                <select
                  value={filters.industry}
                  onChange={(e) => handleFilterChange('industry', e.target.value)}
                  className="input"
                >
                  <option value="">All Industries</option>
                  <option value="SaaS">SaaS</option>
                  <option value="HealthTech">HealthTech</option>
                  <option value="FinTech">FinTech</option>
                  <option value="Food Tech">Food Tech</option>
                  <option value="Productivity">Productivity</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Stage
                </label>
                <select
                  value={filters.stage}
                  onChange={(e) => handleFilterChange('stage', e.target.value)}
                  className="input"
                >
                  <option value="">All Stages</option>
                  <option value="Pre-Seed">Pre-Seed</option>
                  <option value="Seed">Seed</option>
                  <option value="Series A">Series A</option>
                  <option value="Series B">Series B</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Location
                </label>
                <input
                  type="text"
                  placeholder="City, State"
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Verified Only
                </label>
                <div className="flex items-center space-x-2 mt-3">
                  <input
                    type="checkbox"
                    id="verified"
                    checked={filters.verified}
                    onChange={(e) => handleFilterChange('verified', e.target.checked)}
                    className="w-4 h-4 text-primary"
                  />
                  <label htmlFor="verified" className="text-text-secondary">
                    Show only verified startups
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Startup Cards */}
      <div className="space-y-6">
        {startups.map((startup) => (
          <div key={startup.id} className="card p-6 hover:shadow-lg transition-all duration-200">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Main Content */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-text-primary mb-1">
                      {startup.title}
                    </h3>
                    <p className="text-text-secondary">
                      {startup.company} • {startup.founder}
                    </p>
                  </div>
                  
                  {/* Verification Badges */}
                  <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
                    {getVerificationBadges(startup.verified).map((badge, index) => (
                      <span
                        key={index}
                        className={`px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}
                      >
                        <Shield className="w-3 h-3 inline mr-1" />
                        {badge.label}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-text-secondary mb-4 leading-relaxed">
                  {startup.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {startup.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-secondary">{startup.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-secondary">{startup.stage} • {startup.funding}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-secondary">{startup.traction}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-secondary">Active {startup.lastActive}</span>
                  </div>
                </div>
              </div>

              {/* Action Panel */}
              <div className="lg:w-48 flex lg:flex-col gap-3">
                <button className="btn-primary flex items-center justify-center space-x-2 flex-1 lg:flex-none">
                  <ExternalLink className="w-4 h-4" />
                  <span>View Details</span>
                </button>
                
                <button className="btn-outline flex items-center justify-center space-x-2 flex-1 lg:flex-none">
                  <Heart className="w-4 h-4" />
                  <span>Save</span>
                </button>

                {/* Stats */}
                <div className="hidden lg:block mt-4 text-sm text-text-secondary">
                  <div className="flex items-center space-x-2 mb-2">
                    <Eye className="w-4 h-4" />
                    <span>{startup.views} views</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4" />
                    <span>{startup.saves} saves</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="btn-outline">
          Load More Startups
        </button>
      </div>
    </div>
  )
}

export default InvestorFeed