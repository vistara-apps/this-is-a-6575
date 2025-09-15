import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  User, 
  Mail, 
  MapPin, 
  Building, 
  Globe, 
  Edit, 
  Save, 
  X,
  DollarSign,
  TrendingUp,
  Target
} from 'lucide-react'

const ProfilePage = () => {
  const { user, updateUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    company: user?.profileData?.company || '',
    website: user?.profileData?.website || '',
    location: user?.profileData?.location || '',
    industry: user?.profileData?.industry || '',
    bio: user?.profileData?.bio || '',
    // Founder specific
    fundingStage: user?.profileData?.fundingStage || '',
    fundingAmount: user?.profileData?.fundingAmount || '',
    teamSize: user?.profileData?.teamSize || '',
    // Investor specific
    investmentFocus: user?.profileData?.investmentFocus || '',
    checkSize: user?.profileData?.checkSize || '',
    preferredStages: user?.profileData?.preferredStages || []
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleStageChange = (stage, checked) => {
    if (checked) {
      setFormData({
        ...formData,
        preferredStages: [...formData.preferredStages, stage]
      })
    } else {
      setFormData({
        ...formData,
        preferredStages: formData.preferredStages.filter(s => s !== stage)
      })
    }
  }

  const handleSave = () => {
    updateUser({
      name: formData.name,
      email: formData.email,
      profileData: {
        ...user.profileData,
        company: formData.company,
        website: formData.website,
        location: formData.location,
        industry: formData.industry,
        bio: formData.bio,
        fundingStage: formData.fundingStage,
        fundingAmount: formData.fundingAmount,
        teamSize: formData.teamSize,
        investmentFocus: formData.investmentFocus,
        checkSize: formData.checkSize,
        preferredStages: formData.preferredStages
      }
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      company: user?.profileData?.company || '',
      website: user?.profileData?.website || '',
      location: user?.profileData?.location || '',
      industry: user?.profileData?.industry || '',
      bio: user?.profileData?.bio || '',
      fundingStage: user?.profileData?.fundingStage || '',
      fundingAmount: user?.profileData?.fundingAmount || '',
      teamSize: user?.profileData?.teamSize || '',
      investmentFocus: user?.profileData?.investmentFocus || '',
      checkSize: user?.profileData?.checkSize || '',
      preferredStages: user?.profileData?.preferredStages || []
    })
    setIsEditing(false)
  }

  if (!user) {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Please sign in to view your profile</h1>
      </div>
    )
  }

  const stages = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C+']

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="card p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">{user.name}</h1>
              <p className="text-text-secondary capitalize">{user.role}</p>
              <div className="flex items-center space-x-1 mt-1">
                <div className={`w-2 h-2 rounded-full ${
                  user.subscriptionTier === 'free' ? 'bg-gray-400' :
                  user.subscriptionTier === 'pro' ? 'bg-blue-400' : 'bg-purple-400'
                }`}></div>
                <span className="text-sm text-text-secondary capitalize">
                  {user.subscriptionTier} Plan
                </span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 sm:mt-0">
            {isEditing ? (
              <div className="flex space-x-2">
                <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </button>
                <button onClick={handleCancel} className="btn-secondary flex items-center space-x-2">
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
              </div>
            ) : (
              <button onClick={() => setIsEditing(true)} className="btn-primary flex items-center space-x-2">
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Basic Information */}
        <div className="lg:col-span-2">
          <div className="card p-6 mb-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Basic Information</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input"
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-primary">{user.name}</span>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input"
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-primary">{user.email}</span>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Company
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="input"
                    placeholder="Your company name"
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <Building className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-primary">{user.profileData?.company || 'Not specified'}</span>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Location
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="input"
                    placeholder="City, State/Country"
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-primary">{user.profileData?.location || 'Not specified'}</span>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Industry
                </label>
                {isEditing ? (
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="input"
                  >
                    <option value="">Select Industry</option>
                    <option value="SaaS">SaaS</option>
                    <option value="HealthTech">HealthTech</option>
                    <option value="FinTech">FinTech</option>
                    <option value="EdTech">EdTech</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Food & Beverage">Food & Beverage</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-primary">{user.profileData?.industry || 'Not specified'}</span>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Website
                </label>
                {isEditing ? (
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="input"
                    placeholder="https://your-website.com"
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <Globe className="w-4 h-4 text-text-secondary" />
                    <span className="text-text-primary">{user.profileData?.website || 'Not specified'}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="mt-6">
              <label className="block text-sm font-medium text-text-primary mb-2">
                Bio
              </label>
              {isEditing ? (
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="input h-24 resize-none"
                  placeholder="Tell us about yourself and your goals..."
                />
              ) : (
                <p className="text-text-primary">
                  {user.profileData?.bio || 'No bio added yet.'}
                </p>
              )}
            </div>
          </div>

          {/* Role-specific Information */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">
              {user.role === 'founder' ? 'Startup Details' : 'Investment Preferences'}
            </h2>
            
            {user.role === 'founder' ? (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Funding Stage
                  </label>
                  {isEditing ? (
                    <select
                      name="fundingStage"
                      value={formData.fundingStage}
                      onChange={handleChange}
                      className="input"
                    >
                      <option value="">Select Stage</option>
                      <option value="Pre-Seed">Pre-Seed</option>
                      <option value="Seed">Seed</option>
                      <option value="Series A">Series A</option>
                      <option value="Series B">Series B</option>
                      <option value="Series C+">Series C+</option>
                    </select>
                  ) : (
                    <span className="text-text-primary">{user.profileData?.fundingStage || 'Not specified'}</span>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Funding Amount Sought
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="fundingAmount"
                      value={formData.fundingAmount}
                      onChange={handleChange}
                      className="input"
                      placeholder="e.g., $500K"
                    />
                  ) : (
                    <span className="text-text-primary">{user.profileData?.fundingAmount || 'Not specified'}</span>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Team Size
                  </label>
                  {isEditing ? (
                    <select
                      name="teamSize"
                      value={formData.teamSize}
                      onChange={handleChange}
                      className="input"
                    >
                      <option value="">Select Size</option>
                      <option value="1-2">1-2 people</option>
                      <option value="3-5">3-5 people</option>
                      <option value="6-10">6-10 people</option>
                      <option value="11-25">11-25 people</option>
                      <option value="25+">25+ people</option>
                    </select>
                  ) : (
                    <span className="text-text-primary">{user.profileData?.teamSize || 'Not specified'}</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Investment Focus
                  </label>
                  {isEditing ? (
                    <textarea
                      name="investmentFocus"
                      value={formData.investmentFocus}
                      onChange={handleChange}
                      className="input h-20 resize-none"
                      placeholder="Describe your investment thesis and focus areas..."
                    />
                  ) : (
                    <p className="text-text-primary">{user.profileData?.investmentFocus || 'Not specified'}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Typical Check Size
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="checkSize"
                      value={formData.checkSize}
                      onChange={handleChange}
                      className="input"
                      placeholder="e.g., $25K - $100K"
                    />
                  ) : (
                    <span className="text-text-primary">{user.profileData?.checkSize || 'Not specified'}</span>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-3">
                    Preferred Stages
                  </label>
                  {isEditing ? (
                    <div className="grid grid-cols-2 gap-3">
                      {stages.map((stage) => (
                        <label key={stage} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={formData.preferredStages.includes(stage)}
                            onChange={(e) => handleStageChange(stage, e.target.checked)}
                            className="w-4 h-4 text-primary"
                          />
                          <span className="text-text-primary">{stage}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {user.profileData?.preferredStages?.length > 0 ? (
                        user.profileData.preferredStages.map((stage) => (
                          <span
                            key={stage}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                          >
                            {stage}
                          </span>
                        ))
                      ) : (
                        <span className="text-text-secondary">Not specified</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="card p-6 mb-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Account Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Subscription</span>
                <span className="text-text-primary capitalize font-medium">{user.subscriptionTier}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Member since</span>
                <span className="text-text-primary">Jan 2024</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Profile completion</span>
                <span className="text-text-primary">75%</span>
              </div>
            </div>
            
            {user.subscriptionTier === 'free' && (
              <div className="mt-6">
                <button className="btn-primary w-full">
                  Upgrade Plan
                </button>
              </div>
            )}
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Stats</h3>
            <div className="space-y-3">
              {user.role === 'founder' ? (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Pitches submitted</span>
                    <span className="text-text-primary font-medium">3</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Verifications</span>
                    <span className="text-text-primary font-medium">2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Profile views</span>
                    <span className="text-text-primary font-medium">47</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Startups viewed</span>
                    <span className="text-text-primary font-medium">28</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Saved profiles</span>
                    <span className="text-text-primary font-medium">8</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Connections</span>
                    <span className="text-text-primary font-medium">5</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage