import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  Activity, 
  TrendingUp, 
  Users, 
  Clock,
  BarChart3,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import InsightCard from '../components/InsightCard'
import DataTable from '../components/DataTable'

const mockQueries = [
  {
    id: 1,
    name: 'Product Feedback - SaaS Tools',
    subreddits: ['saas', 'startups', 'entrepreneur'],
    keywords: ['project management', 'CRM', 'analytics'],
    status: 'active',
    lastRun: '2 minutes ago',
    posts: 47,
    sentiment: 0.75
  },
  {
    id: 2,
    name: 'Competitor Analysis - Marketing Tools',
    subreddits: ['marketing', 'digital_marketing'],
    keywords: ['HubSpot', 'Mailchimp', 'automation'],
    status: 'active',
    lastRun: '15 minutes ago',
    posts: 23,
    sentiment: 0.65
  },
  {
    id: 3,
    name: 'Feature Requests - Mobile Apps',
    subreddits: ['mobileapps', 'androidapps', 'ios'],
    keywords: ['dark mode', 'notifications', 'sync'],
    status: 'paused',
    lastRun: '2 hours ago',
    posts: 12,
    sentiment: 0.55
  }
]

const recentInsights = [
  {
    type: 'sentiment',
    title: 'Positive sentiment spike',
    description: 'Users are responding positively to the new UI update in r/saas',
    timestamp: '5 minutes ago',
    score: 0.85
  },
  {
    type: 'topic',
    title: 'Emerging trend: API integrations',
    description: 'Increasing discussions about third-party API integrations',
    timestamp: '1 hour ago',
    mentions: 34
  },
  {
    type: 'summary',
    title: 'Weekly summary available',
    description: 'Your weekly analysis for "Product Feedback - SaaS Tools" is ready',
    timestamp: '3 hours ago',
    posts: 156
  }
]

export default function Dashboard() {
  const columns = [
    {
      key: 'name',
      label: 'Query Name',
      render: (query) => (
        <div>
          <Link 
            to={`/app/analytics/${query.id}`}
            className="font-medium text-primary hover:text-primary/90"
          >
            {query.name}
          </Link>
          <div className="text-sm text-text-secondary">
            {query.subreddits.join(', ')}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (query) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          query.status === 'active' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {query.status === 'active' ? (
            <CheckCircle className="w-3 h-3 mr-1" />
          ) : (
            <AlertCircle className="w-3 h-3 mr-1" />
          )}
          {query.status}
        </span>
      )
    },
    {
      key: 'posts',
      label: 'Posts Found',
      render: (query) => (
        <span className="font-medium">{query.posts}</span>
      )
    },
    {
      key: 'sentiment',
      label: 'Avg Sentiment',
      render: (query) => (
        <div className="flex items-center">
          <div className={`w-2 h-2 rounded-full mr-2 ${
            query.sentiment > 0.7 ? 'bg-green-500' :
            query.sentiment > 0.5 ? 'bg-yellow-500' : 'bg-red-500'
          }`} />
          <span>{(query.sentiment * 100).toFixed(0)}%</span>
        </div>
      )
    },
    {
      key: 'lastRun',
      label: 'Last Updated',
      render: (query) => (
        <span className="text-text-secondary text-sm">{query.lastRun}</span>
      )
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Monitor your Reddit queries and view insights
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link to="/app/queries/new" className="btn-primary inline-flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            New Query
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Activity className="h-8 w-8 text-primary" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-text-secondary truncate">
                  Active Queries
                </dt>
                <dd className="text-lg font-medium text-text-primary">
                  {mockQueries.filter(q => q.status === 'active').length}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-8 w-8 text-accent" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-text-secondary truncate">
                  Posts Analyzed
                </dt>
                <dd className="text-lg font-medium text-text-primary">
                  {mockQueries.reduce((sum, q) => sum + q.posts, 0)}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-text-secondary truncate">
                  Avg Sentiment
                </dt>
                <dd className="text-lg font-medium text-text-primary">
                  {Math.round(mockQueries.reduce((sum, q) => sum + q.sentiment, 0) / mockQueries.length * 100)}%
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-text-secondary truncate">
                  Subreddits
                </dt>
                <dd className="text-lg font-medium text-text-primary">
                  {new Set(mockQueries.flatMap(q => q.subreddits)).size}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Insights */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-medium text-text-primary mb-4">Recent Insights</h2>
            <div className="space-y-4">
              {recentInsights.map((insight, index) => (
                <InsightCard key={index} insight={insight} />
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-medium text-text-primary mb-4">Active Queries</h2>
          <DataTable
            data={mockQueries}
            columns={columns}
            variant="simple"
          />
        </div>
      </div>
    </div>
  )
}