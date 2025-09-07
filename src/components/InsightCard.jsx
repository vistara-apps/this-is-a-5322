import React from 'react'
import { TrendingUp, MessageSquare, Brain, Clock } from 'lucide-react'

const iconMap = {
  sentiment: TrendingUp,
  topic: MessageSquare,
  summary: Brain,
}

export default function InsightCard({ insight, variant = 'default' }) {
  const Icon = iconMap[insight.type] || Brain

  const getScoreColor = (score) => {
    if (score > 0.7) return 'text-green-600'
    if (score > 0.4) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getMetricDisplay = () => {
    if (insight.score !== undefined) {
      return (
        <div className={`text-lg font-semibold ${getScoreColor(insight.score)}`}>
          {Math.round(insight.score * 100)}%
        </div>
      )
    }
    if (insight.mentions !== undefined) {
      return (
        <div className="text-lg font-semibold text-primary">
          {insight.mentions} mentions
        </div>
      )
    }
    if (insight.posts !== undefined) {
      return (
        <div className="text-lg font-semibold text-accent">
          {insight.posts} posts
        </div>
      )
    }
    return null
  }

  return (
    <div className={`card hover:shadow-lg transition-shadow duration-200 ${
      variant === 'compact' ? 'p-4' : ''
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className={`flex-shrink-0 p-2 rounded-lg ${
            insight.type === 'sentiment' ? 'bg-green-100' :
            insight.type === 'topic' ? 'bg-blue-100' : 'bg-purple-100'
          }`}>
            <Icon className={`w-5 h-5 ${
              insight.type === 'sentiment' ? 'text-green-600' :
              insight.type === 'topic' ? 'text-blue-600' : 'text-purple-600'
            }`} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-text-primary truncate">
              {insight.title}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">
              {insight.description}
            </p>
            <div className="mt-2 flex items-center text-xs text-text-secondary">
              <Clock className="w-3 h-3 mr-1" />
              {insight.timestamp}
            </div>
          </div>
        </div>
        <div className="flex-shrink-0 ml-4">
          {getMetricDisplay()}
        </div>
      </div>
    </div>
  )
}