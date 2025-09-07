import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { 
  BarChart3, 
  TrendingUp, 
  MessageSquare, 
  Heart,
  Download,
  Filter,
  Calendar,
  Users
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import InsightCard from '../components/InsightCard'
import DataTable from '../components/DataTable'

const mockAnalyticsData = {
  query: {
    id: 1,
    name: 'Product Feedback - SaaS Tools',
    subreddits: ['saas', 'startups', 'entrepreneur'],
    keywords: ['project management', 'CRM', 'analytics'],
  },
  summary: {
    totalPosts: 156,
    totalComments: 847,
    avgSentiment: 0.72,
    topTopics: ['user interface', 'pricing', 'integrations', 'mobile app']
  },
  sentimentData: [
    { name: 'Mon', positive: 65, negative: 20, neutral: 15 },
    { name: 'Tue', positive: 70, negative: 15, neutral: 15 },
    { name: 'Wed', positive: 55, negative: 30, neutral: 15 },
    { name: 'Thu', positive: 80, negative: 10, neutral: 10 },
    { name: 'Fri', positive: 75, negative: 15, neutral: 10 },
    { name: 'Sat', positive: 60, negative: 25, neutral: 15 },
    { name: 'Sun', positive: 85, negative: 8, neutral: 7 },
  ],
  topicDistribution: [
    { name: 'User Interface', value: 35, color: '#3b82f6' },
    { name: 'Pricing', value: 25, color: '#10b981' },
    { name: 'Integrations', value: 20, color: '#f59e0b' },
    { name: 'Mobile App', value: 20, color: '#ef4444' },
  ],
  recentPosts: [
    {
      id: 1,
      title: 'Looking for a better project management tool',
      subreddit: 'saas',
      author: 'startup_founder',
      score: 24,
      comments: 15,
      sentiment: 0.6,
      createdAt: '2 hours ago',
      content: 'Been using Asana but looking for something with better analytics...'
    },
    {
      id: 2,
      title: 'CRM recommendations for small teams?',
      subreddit: 'startups',
      author: 'tech_lead',
      score: 18,
      comments: 12,
      sentiment: 0.8,
      createdAt: '4 hours ago',
      content: 'Need something that integrates well with our existing tools...'
    },
    {
      id: 3,
      title: 'Frustrated with current analytics platform',
      subreddit: 'entrepreneur',
      author: 'data_person',
      score: 31,
      comments: 22,
      sentiment: 0.3,
      createdAt: '6 hours ago',
      content: 'The UI is confusing and the reports are not actionable...'
    }
  ]
}

export default function Analytics() {
  const { queryId } = useParams()
  const [timeRange, setTimeRange] = useState('7d')
  const [sentimentFilter, setSentimentFilter] = useState('all')

  const insights = [
    {
      type: 'sentiment',
      title: 'Sentiment improving',
      description: 'Overall sentiment has increased by 15% this week',
      score: 0.85,
      timestamp: 'Updated 1 hour ago'
    },
    {
      type: 'topic',
      title: 'Top discussion: User Interface',
      description: '35% of conversations mention UI/UX concerns',
      mentions: 54,
      timestamp: 'Updated 2 hours ago'
    },
    {
      type: 'summary',
      title: 'Weekly activity summary',
      description: '156 posts analyzed with 847 total comments',
      posts: 156,
      timestamp: 'Updated 3 hours ago'
    }
  ]

  const postColumns = [
    {
      key: 'title',
      label: 'Post',
      render: (post) => (
        <div className="max-w-xs">
          <p className="font-medium text-text-primary truncate">{post.title}</p>
          <p className="text-sm text-text-secondary">r/{post.subreddit} • u/{post.author}</p>
        </div>
      )
    },
    {
      key: 'sentiment',
      label: 'Sentiment',
      render: (post) => (
        <div className="flex items-center">
          <div className={`w-2 h-2 rounded-full mr-2 ${
            post.sentiment > 0.7 ? 'bg-green-500' :
            post.sentiment > 0.4 ? 'bg-yellow-500' : 'bg-red-500'
          }`} />
          <span className="text-sm">{(post.sentiment * 100).toFixed(0)}%</span>
        </div>
      )
    },
    {
      key: 'engagement',
      label: 'Engagement',
      render: (post) => (
        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <span className="flex items-center">
            <Heart className="w-3 h-3 mr-1" />
            {post.score}
          </span>
          <span className="flex items-center">
            <MessageSquare className="w-3 h-3 mr-1" />
            {post.comments}
          </span>
        </div>
      )
    },
    {
      key: 'createdAt',
      label: 'Posted',
      render: (post) => (
        <span className="text-sm text-text-secondary">{post.createdAt}</span>
      )
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">
            {mockAnalyticsData.query.name}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Monitoring: {mockAnalyticsData.query.subreddits.map(s => `r/${s}`).join(', ')}
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input-field text-sm"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="btn-secondary inline-flex items-center text-sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-text-secondary truncate">
                  Total Posts
                </dt>
                <dd className="text-lg font-medium text-text-primary">
                  {mockAnalyticsData.summary.totalPosts}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-accent" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-text-secondary truncate">
                  Total Comments
                </dt>
                <dd className="text-lg font-medium text-text-primary">
                  {mockAnalyticsData.summary.totalComments}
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
                  {Math.round(mockAnalyticsData.summary.avgSentiment * 100)}%
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-8 w-8 text-blue-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-text-secondary truncate">
                  Top Topics
                </dt>
                <dd className="text-lg font-medium text-text-primary">
                  {mockAnalyticsData.summary.topTopics.length}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div>
        <h2 className="text-lg font-medium text-text-primary mb-4">Key Insights</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight, index) => (
            <InsightCard key={index} insight={insight} />
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Trend */}
        <div className="card">
          <h3 className="text-lg font-medium text-text-primary mb-4">Sentiment Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockAnalyticsData.sentimentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="positive" stackId="a" fill="#10b981" />
              <Bar dataKey="neutral" stackId="a" fill="#f59e0b" />
              <Bar dataKey="negative" stackId="a" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Topic Distribution */}
        <div className="card">
          <h3 className="text-lg font-medium text-text-primary mb-4">Topic Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mockAnalyticsData.topicDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {mockAnalyticsData.topicDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-text-primary">Recent Posts</h3>
          <div className="flex space-x-2">
            <select
              value={sentimentFilter}
              onChange={(e) => setSentimentFilter(e.target.value)}
              className="input-field text-sm"
            >
              <option value="all">All sentiment</option>
              <option value="positive">Positive only</option>
              <option value="negative">Negative only</option>
            </select>
          </div>
        </div>
        <DataTable
          data={mockAnalyticsData.recentPosts}
          columns={postColumns}
          variant="sortable"
        />
      </div>
    </div>
  )
}