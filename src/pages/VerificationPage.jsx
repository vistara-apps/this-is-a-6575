import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  Shield, 
  Upload, 
  CheckCircle, 
  Clock, 
  X, 
  Users, 
  TrendingUp, 
  Award,
  Plus,
  FileText,
  ExternalLink
} from 'lucide-react'

const VerificationPage = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('')

  // Mock verification data
  const verifications = [
    {
      id: 1,
      type: 'team',
      title: 'Team Experience',
      description: 'Verified LinkedIn profiles and work history',
      status: 'verified',
      submittedDate: '2024-01-15',
      verifiedDate: '2024-01-17',
      documents: ['linkedin-sarah.pdf', 'resume-sarah.pdf']
    },
    {
      id: 2,
      type: 'traction',
      title: 'Revenue Metrics',
      description: 'Monthly recurring revenue and growth data',
      status: 'pending',
      submittedDate: '2024-01-20',
      verifiedDate: null,
      documents: ['revenue-report.pdf', 'stripe-dashboard.png']
    },
    {
      id: 3,
      type: 'milestone',
      title: 'Product Launch',
      description: 'Successful product launch and user acquisition',
      status: 'rejected',
      submittedDate: '2024-01-10',
      verifiedDate: '2024-01-12',
      documents: ['launch-metrics.pdf'],
      rejectionReason: 'Insufficient documentation of user acquisition metrics'
    }
  ]

  const verificationTypes = [
    {
      type: 'team',
      title: 'Team Credentials',
      description: 'Verify your team\'s experience and qualifications',
      icon: <Users className="w-6 h-6" />,
      requirements: [
        'LinkedIn profiles of key team members',
        'Resumes or CVs',
        'Previous work experience documentation',
        'Educational credentials'
      ]
    },
    {
      type: 'traction',
      title: 'Traction Metrics',
      description: 'Verify your business traction and growth',
      icon: <TrendingUp className="w-6 h-6" />,
      requirements: [
        'Revenue reports or financial statements',
        'User growth metrics',
        'Customer testimonials',
        'Analytics dashboard screenshots'
      ]
    },
    {
      type: 'milestone',
      title: 'Key Milestones',
      description: 'Verify significant achievements and milestones',
      icon: <Award className="w-6 h-6" />,
      requirements: [
        'Product launch documentation',
        'Partnership agreements',
        'Awards or recognition',
        'Patent or IP documentation'
      ]
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-4 h-4" />
      case 'pending': return <Clock className="w-4 h-4" />
      case 'rejected': return <X className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const handleNewVerification = (type) => {
    setModalType(type)
    setShowModal(true)
  }

  if (!user || user.role !== 'founder') {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Access Denied</h1>
        <p className="text-text-secondary">Only founders can access verifications.</p>
      </div>
    )
  }

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Verifications</h1>
          <p className="text-text-secondary">
            Build credibility by verifying your team, traction, and milestones
          </p>
        </div>

        {/* Tabs */}
        <div className="card mb-8">
          <div className="border-b border-border">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('submitted')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'submitted'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                Submitted Verifications
              </button>
            </nav>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-6">
                Available Verifications
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {verificationTypes.map((verification) => (
                  <div key={verification.type} className="border border-border rounded-lg p-6 hover:shadow-md transition-all duration-200">
                    <div className="text-primary mb-4">
                      {verification.icon}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {verification.title}
                    </h3>
                    
                    <p className="text-text-secondary text-sm mb-4">
                      {verification.description}
                    </p>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium text-text-primary mb-2">Requirements:</p>
                      <ul className="text-xs text-text-secondary space-y-1">
                        {verification.requirements.map((req, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <div className="w-1 h-1 bg-text-secondary rounded-full"></div>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button
                      onClick={() => handleNewVerification(verification.type)}
                      className="btn-primary w-full flex items-center justify-center space-x-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Start Verification</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submitted Verifications Tab */}
          {activeTab === 'submitted' && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-6">
                Your Verification History
              </h2>
              
              {verifications.length === 0 ? (
                <div className="text-center py-12">
                  <Shield className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    No verifications yet
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Start building credibility by submitting your first verification
                  </p>
                  <button
                    onClick={() => setActiveTab('overview')}
                    className="btn-primary"
                  >
                    Browse Verifications
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {verifications.map((verification) => (
                    <div key={verification.id} className="border border-border rounded-lg p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${getStatusColor(verification.status)}`}>
                            {getStatusIcon(verification.status)}
                          </div>
                          <div>
                            <h3 className="font-semibold text-text-primary">
                              {verification.title}
                            </h3>
                            <p className="text-text-secondary text-sm">
                              {verification.description}
                            </p>
                          </div>
                        </div>
                        
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(verification.status)} mt-3 sm:mt-0 w-fit`}>
                          {verification.status.charAt(0).toUpperCase() + verification.status.slice(1)}
                        </div>
                      </div>
                      
                      <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-text-secondary">Submitted:</span>
                          <span className="text-text-primary ml-2">
                            {new Date(verification.submittedDate).toLocaleDateString()}
                          </span>
                        </div>
                        
                        {verification.verifiedDate && (
                          <div>
                            <span className="text-text-secondary">
                              {verification.status === 'verified' ? 'Verified:' : 'Reviewed:'}
                            </span>
                            <span className="text-text-primary ml-2">
                              {new Date(verification.verifiedDate).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {verification.documents && verification.documents.length > 0 && (
                        <div className="mt-4">
                          <p className="text-text-secondary text-sm mb-2">Documents:</p>
                          <div className="flex flex-wrap gap-2">
                            {verification.documents.map((doc, index) => (
                              <div key={index} className="flex items-center space-x-2 bg-bg px-3 py-1 rounded-lg">
                                <FileText className="w-4 h-4 text-text-secondary" />
                                <span className="text-text-secondary text-sm">{doc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {verification.status === 'rejected' && verification.rejectionReason && (
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-red-800 text-sm">
                            <strong>Rejection Reason:</strong> {verification.rejectionReason}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Verification Modal */}
      {showModal && (
        <VerificationModal
          type={modalType}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}

// Verification Modal Component
const VerificationModal = ({ type, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    files: []
  })
  const [dragActive, setDragActive] = useState(false)

  const typeConfig = {
    team: {
      title: 'Team Credentials Verification',
      placeholder: 'Describe your team\'s background and experience...'
    },
    traction: {
      title: 'Traction Metrics Verification',
      placeholder: 'Describe your current traction and growth metrics...'
    },
    milestone: {
      title: 'Milestone Achievement Verification',
      placeholder: 'Describe the milestone you want to verify...'
    }
  }

  const handleFileUpload = (files) => {
    const newFiles = Array.from(files)
    setFormData({
      ...formData,
      files: [...formData.files, ...newFiles]
    })
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragActive(false)
    handleFileUpload(e.dataTransfer.files)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate submission
    alert('Verification submitted! We will review it within 2-3 business days.')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-text-primary">
              {typeConfig[type]?.title}
            </h2>
            <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
              <X size={24} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Verification Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input"
              placeholder="e.g., Senior Engineering Team at Google"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input h-32 resize-none"
              placeholder={typeConfig[type]?.placeholder}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              Supporting Documents *
            </label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-200 ${
                dragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
              }`}
              onDragEnter={(e) => { e.preventDefault(); setDragActive(true) }}
              onDragLeave={(e) => { e.preventDefault(); setDragActive(false) }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <Upload className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <p className="text-text-primary font-medium mb-2">
                Drag and drop files here, or click to browse
              </p>
              <input
                type="file"
                multiple
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="btn-primary cursor-pointer">
                Choose Files
              </label>
            </div>

            {formData.files.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-text-primary mb-2">
                  Selected Files ({formData.files.length}):
                </p>
                <div className="space-y-2">
                  {formData.files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-bg p-3 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-text-secondary" />
                        <span className="text-text-primary text-sm">{file.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const newFiles = formData.files.filter((_, i) => i !== index)
                          setFormData({ ...formData, files: newFiles })
                        }}
                        className="text-text-secondary hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-4 pt-6">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formData.title || !formData.description || formData.files.length === 0}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit for Review
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default VerificationPage