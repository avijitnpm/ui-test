"use client"

import * as React from "react"
import { useSearchParams, usePathname, useRouter } from "next/navigation"
import { Suspense } from "react"
import { Search, X, ArrowRight } from "lucide-react"

import { SearchResults, type SearchResult } from "@workspace/ui/components/search-results"
import { 
  debounce, 
  getSearchQuery, 
  updateSearchQuery 
} from "@workspace/ui/lib/search-utils"

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
}

// Mock search function - in a real app, this would call your search API
const mockSearch = async (query: string): Promise<SearchResult[]> => {
  await new Promise(resolve => setTimeout(resolve, 300)) // Simulate API delay
  
  if (!query.trim()) return []
  
  // Mock search results based on query
  const allResults: SearchResult[] = [
    {
      id: "1",
      title: "Getting Started with Databricks",
      description: "Learn the basics of the Databricks platform and how to set up your first workspace.",
      category: "Documentation",
      href: "/docs/getting-started"
    },
    {
      id: "2",
      title: "SQL Analytics Overview",
      description: "Comprehensive guide to SQL Analytics for business intelligence and data exploration.",
      category: "Product",
      href: "/product/sql-analytics"
    },
    {
      id: "3",
      title: "Machine Learning with MLflow",
      description: "Track experiments, package models, and deploy them with MLflow integration.",
      category: "Machine Learning",
      href: "/ml/mlflow"
    },
    {
      id: "4",
      title: "Data Engineering Best Practices",
      description: "Learn best practices for building scalable data pipelines on Databricks.",
      category: "Tutorial",
      href: "/tutorials/data-engineering"
    },
    {
      id: "5",
      title: "Unity Catalog Guide",
      description: "Centralized governance for data and AI assets across your organization.",
      category: "Governance",
      href: "/docs/unity-catalog"
    },
    {
      id: "6",
      title: "Delta Lake Architecture",
      description: "Understanding the architecture and benefits of Delta Lake for reliable data lakes.",
      category: "Technology",
      href: "/technology/delta-lake"
    },
    {
      id: "7",
      title: "Apache Spark Performance",
      description: "Optimize your Spark jobs for better performance and cost efficiency.",
      category: "Performance",
      href: "/docs/spark-performance"
    },
    {
      id: "8",
      title: "Security and Compliance",
      description: "Enterprise-grade security features and compliance certifications.",
      category: "Security",
      href: "/security/compliance"
    }
  ]
  
  // Simple mock search - filter results that contain the query
  return allResults.filter(result => 
    result.title.toLowerCase().includes(query.toLowerCase()) ||
    result.description.toLowerCase().includes(query.toLowerCase()) ||
    result.category.toLowerCase().includes(query.toLowerCase())
  )
}

function SearchOverlayInner({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = React.useState("")
  const [results, setResults] = React.useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [isClient, setIsClient] = React.useState(false)
  
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const inputRef = React.useRef<HTMLInputElement>(null)

  // Initialize query from URL params
  React.useEffect(() => {
    setIsClient(true)
    const initialQuery = getSearchQuery(searchParams)
    setQuery(initialQuery)
  }, [searchParams])

  // Focus input when overlay opens
  React.useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Debounced search function
  const debouncedSearch = React.useMemo(
    () => debounce(async (searchQuery: string) => {
      setIsLoading(true)
      try {
        const searchResults = await mockSearch(searchQuery)
        setResults(searchResults)
      } catch (error) {
        console.error('Search failed:', error)
        setResults([])
      } finally {
        setIsLoading(false)
      }
    }, 300),
    []
  )

  // Handle search query changes
  React.useEffect(() => {
    if (isClient) {
      updateSearchQuery(query, query, pathname, router.push)
      debouncedSearch(query)
    }
  }, [query, isClient, debouncedSearch, pathname, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }

  const handleResultSelect = (href: string) => {
    router.push(href)
    onClose()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-white z-50 overflow-y-auto"
      onKeyDown={handleKeyDown}
    >
      <div className="min-h-screen">
        {/* Search Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={handleInputChange}
                  placeholder="Search documentation, tutorials, and more..."
                  className="w-full pl-12 pr-4 py-3 text-lg border-b-2 border-gray-300 focus:border-[var(--brand-primary)] outline-none transition-colors"
                />
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Close search"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Search Results */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchResults
            results={results}
            query={query}
            onSelectResult={handleResultSelect}
            isLoading={isLoading}
          />
        </div>

        {/* Quick Actions */}
        {query && !isLoading && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="border-t border-gray-200 pt-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    router.push('/docs')
                    onClose()
                  }}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-[var(--brand-primary)] transition-colors"
                >
                  <span className="text-sm font-medium text-gray-900">Browse Documentation</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </button>
                <button
                  onClick={() => {
                    router.push('/tutorials')
                    onClose()
                  }}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-[var(--brand-primary)] transition-colors"
                >
                  <span className="text-sm font-medium text-gray-900">View Tutorials</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </button>
                <button
                  onClick={() => {
                    router.push('/community')
                    onClose()
                  }}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-[var(--brand-primary)] transition-colors"
                >
                  <span className="text-sm font-medium text-gray-900">Join Community</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchOverlayInner isOpen={isOpen} onClose={onClose} />
    </Suspense>
  )
}