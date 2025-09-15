import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  PlusCircle, 
  FileText, 
  Users, 
  TrendingUp, 
  Shield, 
  Bell,
  ChevronRight 
} from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="max-w-container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Please sign in to access your dashboard</h1>
        <Link to="/" className="btn-primary">
          Go Home
        </Link>
      </div>
    )
  }

  const founderStats = [
    { label: 'Pitches Submitted', value: '3', icon: <FileText className="w-5 h-5" /> },
    { label: 'Feedback Received', value: '12', icon: <Users className="w-5 h-5" /> },
    { label: 'Verifications', value: '2', icon: <Shield className="w-5 h-5" /> },
    { label: 'Investor Views', value: '47', icon: <TrendingUp className="w-5 h-5" /> },
  ]

  const investorStats = [
    { label: 'Startups Viewed', value: '28', icon: <FileText className="w-5 h-5" /> },
    { label: 'Saved Profiles', value: '8', icon: <Users className="w-5 h-5" /> },
    { label: 'Connections Made', value: '5', icon: <TrendingUp className="w-5 h-5" /> },
    { label: 'Criteria Matches', value: '15', icon: <Shield className="w-5 h-5" /> },
  ]

  const recentActivity = [
    { action: 'New feedback received on "AI-Powered Analytics Platform"', time: '2 hours ago' },
    { action: 'Verification approved for team credentials', time: '1 day ago' },
    { action: 'Your pitch was viewed by 3 new investors', time: '2 days ago' },
    { action: 'Profile updated successfully', time: '3 days ago' },
  ]

  const quickActions = user.role === 'founder' ? [
    { title: 'Submit New Pitch', desc: 'Upload your pitch deck for feedback', icon: <PlusCircle className="w-6 h-6" />, href: '/pitch/submit' },
    { title: 'Manage Verifications', desc: 'Add or update your credentials', icon: <Shield className="w-6 h-6" />, href: '/verification' },
    { title: 'Update Profile', desc: 'Keep your information current', icon: <Users className="w-6 h-6" />, href: '/profile' },
  ] : [
    { title: 'Browse Startups', desc: 'Discover new investment opportunities', icon: <TrendingUp className="w-6 h-6" />, href: '/investor/feed' },
    { title: 'Update Criteria', desc: 'Refine your investment preferences', icon: <Shield className="w-6 h-6" />, href: '/profile' },
    { title: 'Manage Profile', desc: 'Update your investor information', icon: <Users className="w-6 h-6" />, href: '/profile' },
  ]

  const stats = user.role === 'founder' ? founderStats : investorStats

  return (
    <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          Welcome back, {user.name}!
        </h1>
        <p className="text-text-secondary">
          {user.role === 'founder' 
            ? 'Track your pitch progress and connect with investors'
            : 'Discover promising startups and manage your deal flow'
          }
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-accent">{stat.icon}</div>
              <span className="text-2xl font-bold text-text-primary">{stat.value}</span>
            </div>
            <p className="text-text-secondary text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.href}
                className="card p-6 hover:shadow-lg transition-all duration-200 group"
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-200">
                  {action.icon}
                </div>
                <h3 className="font-semibold text-text-primary mb-2">{action.title}</h3>
                <p className="text-text-secondary text-sm">{action.desc}</p>
                <ChevronRight className="w-4 h-4 text-text-secondary mt-2 group-hover:text-primary transition-colors duration-200" />
              </Link>
            ))}
          </div>

          {/* Recent Activity */}
          <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Activity</h2>
          <div className="card">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className={`p-4 flex items-start space-x-3 ${
                  index !== recentActivity.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <Bell className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-text-primary text-sm">{activity.action}</p>
                  <p className="text-text-secondary text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">Your Progress</h2>
          <div className="card p-6 mb-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">
                  {user.subscriptionTier === 'free' ? 'F' : user.subscriptionTier === 'pro' ? 'P' : 'Pr'}
                </span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">
                {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)} Plan
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                {user.subscriptionTier === 'free' 
                  ? 'Upgrade to access more features'
                  : 'You have access to premium features'
                }
              </p>
              {user.subscriptionTier === 'free' && (
                <button className="btn-primary w-full">Upgrade Plan</button>
              )}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-4">Tips & Resources</h3>
            <div className="space-y-3">
              <div className="text-sm">
                <p className="font-medium text-text-primary">Complete your profile</p>
                <p className="text-text-secondary">Add more details to increase visibility</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-text-primary">Get verified</p>
                <p className="text-text-secondary">Upload credentials to build trust</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-text-primary">Refine your pitch</p>
                <p className="text-text-secondary">Use feedback to improve your presentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard