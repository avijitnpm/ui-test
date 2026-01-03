"use client"

import * as React from "react"
import { Search, Menu, X, Globe } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { Logo } from "@workspace/ui/components/logo"
import { NavItem } from "@workspace/ui/components/nav-item"
import { SearchOverlay } from "@workspace/ui/components/search-overlay"
import { Button } from "@workspace/ui/components/button"
import { headerDimensions } from "@workspace/ui/lib/brand-constants"
import { navigationData } from "@workspace/ui/lib/navigation-data"

interface HeaderProps {
  className?: string
}

export function Header({ className }: HeaderProps) {
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)
  const headerRef = React.useRef<HTMLElement>(null)

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null)
        setIsSearchOpen(false)
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleNavItemClick = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
  }

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 w-full bg-white border-b border-gray-100 z-50",
          className
        )}
        style={{ height: headerDimensions.height.desktop }}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-full">
            {/* Left Section: Logo + Primary Nav */}
            <div className="flex items-center space-x-8">
              <Logo />
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center space-x-6">
                {navigationData.primary.map((item) => (
                  <NavItem
                    key={item.label}
                    onClick={() => handleNavItemClick(item.label)}
                    className={activeDropdown === item.label ? "active" : ""}
                  >
                    {item.label}
                  </NavItem>
                ))}
              </nav>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Language Switch (Desktop) */}
              <button className="hidden md:flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                <Globe className="w-4 h-4" />
                <span>EN</span>
              </button>

              {/* Search */}
              <button
                onClick={toggleSearch}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Login */}
              <button className="hidden md:block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                Login
              </button>

              {/* Contact Us */}
              <button className="hidden md:block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                Contact Us
              </button>

              {/* Try Databricks CTA */}
              <Button 
                className="bg-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/90 text-white font-medium"
                size="sm"
              >
                Try Databricks
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={toggleMobileMenu}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dropdown Overlays */}
        {activeDropdown && (
          <div className="absolute left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {(() => {
                const item = navigationData.primary.find(nav => nav.label === activeDropdown)
                if (!item) return null
                
                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {item.content.columns.map((column, colIndex) => (
                      <div key={colIndex}>
                        <h3 className="font-semibold text-gray-900 mb-4">
                          {column.title}
                        </h3>
                        <ul className="space-y-2">
                          {column.links.map((link, linkIndex) => (
                            <li key={linkIndex}>
                              <a
                                href={link.href}
                                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                onClick={(e) => {
                                  e.preventDefault()
                                  setActiveDropdown(null)
                                }}
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )
              })()}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 md:hidden">
          <div className="flex flex-col h-full">
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <Logo />
              <button
                onClick={toggleMobileMenu}
                className="p-2 text-gray-600 hover:text-gray-900"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {navigationData.primary.map((item) => (
                  <div key={item.label} className="border-b border-gray-100 pb-4">
                    <button
                      className="w-full text-left font-medium text-gray-900 py-2"
                      onClick={() => handleNavItemClick(item.label)}
                    >
                      {item.label}
                    </button>
                    {activeDropdown === item.label && (
                      <div className="mt-4 space-y-4">
                        {item.content.columns.map((column, colIndex) => (
                          <div key={colIndex}>
                            <h4 className="font-medium text-gray-700 mb-2">
                              {column.title}
                            </h4>
                            <ul className="space-y-2">
                              {column.links.map((link, linkIndex) => (
                                <li key={linkIndex}>
                                  <a
                                    href={link.href}
                                    className="block text-sm text-gray-600 hover:text-gray-900 py-1"
                                    onClick={(e) => {
                                      e.preventDefault()
                                      setActiveDropdown(null)
                                      setIsMobileMenuOpen(false)
                                    }}
                                  >
                                    {link.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile Actions */}
              <div className="mt-8 space-y-4">
                <button className="w-full text-left text-sm font-medium text-gray-700 py-2">
                  Login
                </button>
                <button className="w-full text-left text-sm font-medium text-gray-700 py-2">
                  Contact Us
                </button>
                <Button className="w-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/90 text-white font-medium">
                  Try Databricks
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={toggleSearch} />
    </>
  )
}