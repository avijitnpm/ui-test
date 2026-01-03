"use client"

import Link from "next/link"
import { Search } from "lucide-react"


export interface SearchResult {
  id: string
  title: string
  description: string
  category: string
  href: string
}

interface SearchResultsProps {
  results: SearchResult[]
  query: string
  onSelectResult: (href: string) => void
  isLoading?: boolean
}

export function SearchResults({ 
  results, 
  query, 
  onSelectResult, 
  isLoading = false 
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--brand-primary)]"></div>
      </div>
    )
  }

  if (!query) {
    return (
      <div className="text-center py-8">
        <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600 text-lg">Start typing to search...</p>
        <p className="text-gray-500 text-sm mt-2">
          Search for documentation, tutorials, and more
        </p>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-8">
        <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-900 text-lg font-medium">No results found</p>
        <p className="text-gray-500 text-sm mt-2">
          Try searching with different keywords
        </p>
      </div>
    )
  }

  return (
    <div className="py-4">
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          Found {results.length} result{results.length !== 1 ? 's' : ''} for &quot;{query}&quot;
        </p>
      </div>
      
      <div className="space-y-3">
        {results.map((result) => (
          <Link
            key={result.id}
            href={result.href}
            className="block p-4 rounded-lg border border-gray-200 hover:border-[var(--brand-primary)] hover:shadow-md transition-all duration-200"
            onClick={() => onSelectResult(result.href)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-900 mb-1">
                  {result.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  {result.description}
                </p>
                <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
                  {result.category}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}