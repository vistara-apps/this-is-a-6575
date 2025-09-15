import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Upload, FileText, Video, Send } from 'lucide-react'

const PitchSubmission = () => {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    title: '',
    problem: '',
    solution: '',
    targetMarket: '',
    businessModel: '',
    traction: '',
    funding: '',
    deckFile: null,
    videoUrl: ''
  })
  const [dragActive, setDragActive] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFileUpload = (file) => {
    if (file && (file.type === 'application/pdf' || file.type.includes('presentation'))) {
      setFormData({
        ...formData,
        deckFile: file
      })
    } else {
      alert('Please upload a PDF or PowerPoint file')
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const file = e.dataTransfer.files[0]
    handleFileUpload(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    alert('Pitch submitted successfully! You will receive feedback within 48 hours.')
    setIsSubmitting(false)
    
    // Reset form
    setFormData({
      title: '',
      problem: '',
      solution: '',
      targetMarket: '',
      businessModel: '',
      traction: '',
      funding: '',
      deckFile: null,
      videoUrl: ''
    })
  }

  if (!user || user.role !== 'founder') {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Access Denied</h1>
        <p className="text-text-secondary">Only founders can submit pitches.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Submit Your Pitch</h1>
        <p className="text-text-secondary">
          Share your startup idea and get structured feedback from our community of mentors and peers.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Basic Information</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Pitch Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input"
                placeholder="e.g., AI-Powered Customer Analytics Platform"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Funding Sought
              </label>
              <input
                type="text"
                name="funding"
                value={formData.funding}
                onChange={handleChange}
                className="input"
                placeholder="e.g., $500K Seed Round"
              />
            </div>
          </div>
        </div>

        {/* Pitch Details */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Pitch Details</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Problem Statement *
              </label>
              <textarea
                name="problem"
                value={formData.problem}
                onChange={handleChange}
                className="input h-24 resize-none"
                placeholder="What problem are you solving?"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Solution *
              </label>
              <textarea
                name="solution"
                value={formData.solution}
                onChange={handleChange}
                className="input h-24 resize-none"
                placeholder="How does your product solve this problem?"
                required
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Target Market
                </label>
                <textarea
                  name="targetMarket"
                  value={formData.targetMarket}
                  onChange={handleChange}
                  className="input h-20 resize-none"
                  placeholder="Who are your customers?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Business Model
                </label>
                <textarea
                  name="businessModel"
                  value={formData.businessModel}
                  onChange={handleChange}
                  className="input h-20 resize-none"
                  placeholder="How do you make money?"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Current Traction
              </label>
              <textarea
                name="traction"
                value={formData.traction}
                onChange={handleChange}
                className="input h-24 resize-none"
                placeholder="What progress have you made? (users, revenue, partnerships, etc.)"
              />
            </div>
          </div>
        </div>

        {/* File Uploads */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Upload Materials</h2>
          
          <div className="space-y-6">
            {/* Pitch Deck Upload */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Pitch Deck (PDF or PowerPoint) *
              </label>
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 ${
                  dragActive 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {formData.deckFile ? (
                  <div className="flex items-center justify-center space-x-2">
                    <FileText className="w-8 h-8 text-accent" />
                    <div>
                      <p className="font-medium text-text-primary">{formData.deckFile.name}</p>
                      <p className="text-sm text-text-secondary">
                        {(formData.deckFile.size / 1024 / 1024).toFixed(1)} MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                    <p className="text-text-primary font-medium mb-2">
                      Drag and drop your pitch deck here
                    </p>
                    <p className="text-text-secondary text-sm mb-4">
                      or click to browse files
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.ppt,.pptx"
                      onChange={(e) => handleFileUpload(e.target.files[0])}
                      className="hidden"
                      id="deck-upload"
                    />
                    <label htmlFor="deck-upload" className="btn-primary cursor-pointer">
                      Choose File
                    </label>
                  </div>
                )}
              </div>
            </div>
            
            {/* Video URL */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Pitch Video URL (Optional)
              </label>
              <div className="relative">
                <Video className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
                <input
                  type="url"
                  name="videoUrl"
                  value={formData.videoUrl}
                  onChange={handleChange}
                  className="input pl-10"
                  placeholder="https://youtube.com/watch?v=... or https://vimeo.com/..."
                />
              </div>
              <p className="text-text-secondary text-sm mt-2">
                Add a link to your pitch presentation video (YouTube, Vimeo, etc.)
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || !formData.title || !formData.problem || !formData.solution}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Submit Pitch</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default PitchSubmission