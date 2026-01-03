export function createSearchUrl(pathname: string, query: string): string {
  const params = new URLSearchParams()
  if (query.trim()) {
    params.set('search', query.trim())
  }
  const searchString = params.toString()
  return searchString ? `${pathname}?${searchString}` : pathname
}

export function getSearchQuery(searchParams: URLSearchParams): string {
  return searchParams.get('search') || ''
}

export function updateSearchQuery(
  currentQuery: string,
  newQuery: string,
  pathname: string,
  replace: (url: string) => void
) {
  if (newQuery.trim()) {
    const url = createSearchUrl(pathname, newQuery)
    replace(url)
  } else {
    replace(pathname)
  }
}

export function debounce<T extends (arg: string) => Promise<void>>(
  func: T,
  wait: number
): T {
  let timeout: NodeJS.Timeout | null = null
  
  return ((arg: string) => {
    if (timeout) {
      clearTimeout(timeout)
    }
    
    timeout = setTimeout(() => {
      func(arg)
    }, wait)
  }) as T
}