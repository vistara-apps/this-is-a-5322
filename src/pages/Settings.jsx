import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  User, 
  Bell, 
  CreditCard, 
  Shield, 
  Mail,
  Smartphone,
  Globe,
  Check
} from 'lucide-react'
import toast from 'react-hot-toast'

const subscriptionTiers = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    current: true,
    features: [
      '3 monitoring queries',
      '7 days of data history',
      'Basic AI summaries',
      'Email support'
    ]
  },
  {
    name: 'Professional',
    price: '$29',
    period: 'per month',
    current: false,
    popular: true,
    features: [
      '25 monitoring queries',
      '90 days of data history',
      'Advanced AI analysis',
      'Sentiment tracking',
      'Custom alerts',
      'Priority support'
    ]
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'per month',
    current: false,
    features: [
      'Unlimited queries',
      'Full historical data',
      'Custom AI models',
      'API access',
      'Team collaboration',
      'SLA guarantee'
    ]
  }
]

export default function Settings() {
  const { user, signOut } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [notifications, setNotifications] = useState({
    email: true,
    slack: false,
    inApp: true,
    newInsights: true,
    weeklyReports: true,
    alerts: true
  })

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
    toast.success('Notification preferences updated')
  }

  const handleUpgrade = (tierName) => {
    toast.success(`Upgrade to ${tierName} initiated!`)
  }

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'security', name: 'Security', icon: Shield },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">Settings</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {tab.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-lg font-medium text-text-primary mb-4">Profile Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary">
                      Email address
                    </label>
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled
                      className="input-field mt-1 bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary">
                      Subscription Tier
                    </label>
                    <div className="mt-1 text-sm text-text-secondary capitalize">
                      {user?.subscriptionTier || 'Free'}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary">
                      Member since
                    </label>
                    <div className="mt-1 text-sm text-text-secondary">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-lg font-medium text-text-primary mb-4">Account Actions</h2>
                <button
                  onClick={signOut}
                  className="btn-secondary text-red-600 hover:text-red-700"
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h2 className="text-lg font-medium text-text-primary mb-4">Notification Preferences</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-text-primary mb-3">Delivery Methods</h3>
                  <div className="space-y-3">
                    {[
                      { key: 'email', label: 'Email notifications', icon: Mail },
                      { key: 'slack', label: 'Slack notifications', icon: Globe },
                      { key: 'inApp', label: 'In-app notifications', icon: Smartphone },
                    ].map(({ key, label, icon: Icon }) => (
                      <div key={key} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Icon className="w-4 h-4 mr-3 text-text-secondary" />
                          <span className="text-sm text-text-primary">{label}</span>
                        </div>
                        <button
                          onClick={() => handleNotificationChange(key)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            notifications[key] ? 'bg-primary' : 'bg-gray-200'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              notifications[key] ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-text-primary mb-3">Notification Types</h3>
                  <div className="space-y-3">
                    {[
                      { key: 'newInsights', label: 'New insights available' },
                      { key: 'weeklyReports', label: 'Weekly summary reports' },
                      { key: 'alerts', label: 'Sentiment alerts' },
                    ].map(({ key, label }) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-sm text-text-primary">{label}</span>
                        <button
                          onClick={() => handleNotificationChange(key)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            notifications[key] ? 'bg-primary' : 'bg-gray-200'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              notifications[key] ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-lg font-medium text-text-primary mb-4">Current Subscription</h2>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-text-primary capitalize">
                      {user?.subscriptionTier || 'Free'} Plan
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {user?.subscriptionTier === 'free' ? 'No charge' : 'Next billing date: Dec 15, 2024'}
                    </p>
                  </div>
                  {user?.subscriptionTier === 'free' && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Active
                    </span>
                  )}
                </div>
              </div>

              <div className="card">
                <h2 className="text-lg font-medium text-text-primary mb-4">Available Plans</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {subscriptionTiers.map((tier) => (
                    <div
                      key={tier.name}
                      className={`relative rounded-lg border p-6 ${
                        tier.current 
                          ? 'border-primary bg-primary/5' 
                          : tier.popular 
                          ? 'border-primary ring-2 ring-primary' 
                          : 'border-gray-200'
                      }`}
                    >
                      {tier.popular && (
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary text-white">
                            Most Popular
                          </span>
                        </div>
                      )}
                      
                      <div className="text-center">
                        <h3 className="text-lg font-medium text-text-primary">{tier.name}</h3>
                        <div className="mt-2">
                          <span className="text-2xl font-bold text-text-primary">{tier.price}</span>
                          <span className="text-text-secondary">/{tier.period}</span>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {tier.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <Check className="w-4 h-4 text-green-500 mr-2" />
                            <span className="text-text-secondary">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6">
                        {tier.current ? (
                          <div className="w-full py-2 px-4 bg-gray-100 text-center rounded-md text-sm font-medium text-text-secondary">
                            Current Plan
                          </div>
                        ) : (
                          <button
                            onClick={() => handleUpgrade(tier.name)}
                            className="w-full btn-primary"
                          >
                            {tier.name === 'Enterprise' ? 'Contact Sales' : 'Upgrade'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-lg font-medium text-text-primary mb-4">Password</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary">
                      Current password
                    </label>
                    <input
                      type="password"
                      className="input-field mt-1"
                      placeholder="Enter current password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary">
                      New password
                    </label>
                    <input
                      type="password"
                      className="input-field mt-1"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary">
                      Confirm new password
                    </label>
                    <input
                      type="password"
                      className="input-field mt-1"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <button className="btn-primary">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="card">
                <h2 className="text-lg font-medium text-text-primary mb-4">Two-Factor Authentication</h2>
                <p className="text-sm text-text-secondary mb-4">
                  Add an extra layer of security to your account by enabling two-factor authentication.
                </p>
                <button className="btn-secondary">
                  Enable 2FA
                </button>
              </div>

              <div className="card">
                <h2 className="text-lg font-medium text-text-primary mb-4">API Keys</h2>
                <p className="text-sm text-text-secondary mb-4">
                  Generate API keys to access Reddit Pulse programmatically.
                </p>
                <button className="btn-secondary">
                  Generate API Key
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}