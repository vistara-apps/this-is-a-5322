import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, X, Search, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

const popularSubreddits = [
  'saas', 'startups', 'entrepreneur', 'marketing', 'technology',
  'webdev', 'programming', 'business', 'ProductManagement', 'UXDesign'
]

export default function QueryBuilder() {
  const navigate = useNavigate()
  const [queryName, setQueryName] = useState('')
  const [subreddits, setSubreddits] = useState([])
  const [keywords, setKeywords] = useState([])
  const [dateRange, setDateRange] = useState('7')
  const [newSubreddit, setNewSubreddit] = useState('')
  const [newKeyword, setNewKeyword] = useState('')
  const [loading, setLoading] = useState(false)

  const addSubreddit = () => {
    if (newSubreddit.trim() && !subreddits.includes(newSubreddit.trim())) {
      setSubreddits([...subreddits, newSubreddit.trim()])
      setNewSubreddit('')
    }
  }

  const removeSubreddit = (subreddit) => {
    setSubreddits(subreddits.filter(s => s !== subreddit))
  }

  const addKeyword = () => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords([...keywords, newKeyword.trim()])
      setNewKeyword('')
    }
  }

  const removeKeyword = (keyword) => {
    setKeywords(keywords.filter(k => k !== keyword))
  }

  const addPopularSubreddit = (subreddit) => {
    if (!subreddits.includes(subreddit)) {
      setSubreddits([...subreddits, subreddit])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!queryName.trim()) {
      toast.error('Please enter a query name')
      return
    }
    
    if (subreddits.length === 0) {
      toast.error('Please add at least one subreddit')
      return
    }

    setLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      toast.success('Query created successfully!')
      navigate('/app')
    } catch (error) {
      toast.error('Failed to create query')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-text-primary">Create New Query</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Set up monitoring for specific subreddits and keywords
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Query Name */}
        <div className="card">
          <h2 className="text-lg font-medium text-text-primary mb-4">Query Details</h2>
          <div>
            <label htmlFor="queryName" className="block text-sm font-medium text-text-primary">
              Query Name
            </label>
            <input
              type="text"
              id="queryName"
              className="input-field mt-1"
              placeholder="e.g., Product Feedback - SaaS Tools"
              value={queryName}
              onChange={(e) => setQueryName(e.target.value)}
            />
            <p className="mt-1 text-xs text-text-secondary">
              Choose a descriptive name to easily identify this query
            </p>
          </div>
        </div>

        {/* Subreddits */}
        <div className="card">
          <h2 className="text-lg font-medium text-text-primary mb-4">Subreddits to Monitor</h2>
          
          {/* Add subreddit input */}
          <div className="flex gap-2 mb-4">
            <div className="flex-1">
              <input
                type="text"
                className="input-field"
                placeholder="Enter subreddit name (without r/)"
                value={newSubreddit}
                onChange={(e) => setNewSubreddit(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSubreddit())}
              />
            </div>
            <button
              type="button"
              onClick={addSubreddit}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Selected subreddits */}
          {subreddits.length > 0 && (
            <div className="mb-4">
              <p className="text-sm font-medium text-text-primary mb-2">Selected subreddits:</p>
              <div className="flex flex-wrap gap-2">
                {subreddits.map((subreddit) => (
                  <span
                    key={subreddit}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary"
                  >
                    r/{subreddit}
                    <button
                      type="button"
                      onClick={() => removeSubreddit(subreddit)}
                      className="ml-2 hover:text-red-500"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Popular subreddits */}
          <div>
            <p className="text-sm font-medium text-text-primary mb-2">Popular subreddits:</p>
            <div className="flex flex-wrap gap-2">
              {popularSubreddits.map((subreddit) => (
                <button
                  key={subreddit}
                  type="button"
                  onClick={() => addPopularSubreddit(subreddit)}
                  disabled={subreddits.includes(subreddit)}
                  className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                    subreddits.includes(subreddit)
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : 'bg-surface text-text-secondary border-gray-200 hover:bg-gray-50 hover:text-text-primary'
                  }`}
                >
                  r/{subreddit}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Keywords */}
        <div className="card">
          <h2 className="text-lg font-medium text-text-primary mb-4">Keywords to Track</h2>
          
          {/* Add keyword input */}
          <div className="flex gap-2 mb-4">
            <div className="flex-1">
              <input
                type="text"
                className="input-field"
                placeholder="Enter keywords or phrases"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
              />
            </div>
            <button
              type="button"
              onClick={addKeyword}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Selected keywords */}
          {keywords.length > 0 && (
            <div>
              <p className="text-sm font-medium text-text-primary mb-2">Keywords to track:</p>
              <div className="flex flex-wrap gap-2">
                {keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-accent/10 text-accent"
                  >
                    {keyword}
                    <button
                      type="button"
                      onClick={() => removeKeyword(keyword)}
                      className="ml-2 hover:text-red-500"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <p className="mt-2 text-xs text-text-secondary">
            Leave empty to monitor all posts in selected subreddits
          </p>
        </div>

        {/* Date Range */}
        <div className="card">
          <h2 className="text-lg font-medium text-text-primary mb-4">Historical Data Range</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              { value: '1', label: 'Last 24 hours' },
              { value: '7', label: 'Last 7 days' },
              { value: '30', label: 'Last 30 days' },
              { value: '90', label: 'Last 90 days' },
            ].map((option) => (
              <label
                key={option.value}
                className={`relative flex cursor-pointer rounded-lg border p-4 focus:outline-none ${
                  dateRange === option.value
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 bg-surface hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="dateRange"
                  value={option.value}
                  checked={dateRange === option.value}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="sr-only"
                />
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-sm">
                      <div className={`font-medium ${
                        dateRange === option.value ? 'text-primary' : 'text-text-primary'
                      }`}>
                        {option.label}
                      </div>
                    </div>
                  </div>
                  {dateRange === option.value && (
                    <div className="text-primary">
                      <Calendar className="h-4 w-4" />
                    </div>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/app')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary inline-flex items-center"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating Query...
              </>
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                Create Query
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}