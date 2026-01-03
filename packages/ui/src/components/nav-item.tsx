import * as React from "react"
import { cn } from "@workspace/ui/lib/utils"
import { animation } from "@workspace/ui/lib/brand-constants"

interface NavItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  isActive?: boolean
}

export const NavItem = React.forwardRef<HTMLButtonElement, NavItemProps>(
  ({ children, className, isActive = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative cursor-pointer font-medium transition-colors duration-200 bg-transparent border-none p-0 m-0",
          "text-[var(--brand-text-deep)] hover:text-[var(--brand-text-deep)]",
          "focus-visible:outline-2 focus-visible:outline-[var(--brand-primary)] focus-visible:outline-offset-2 focus-visible:rounded-sm",
          "after:content-[''] after:absolute after:w-full after:h-[2px] after:bottom-[-4px] after:left-0",
          "after:bg-[var(--brand-primary)] after:transform after:scale-x-0 after:origin-bottom-right",
          "after:transition-transform after:duration-200 after:ease-out",
          "hover:after:scale-x-100 hover:after:origin-bottom-left",
          isActive && "after:scale-x-100 after:origin-bottom-left",
          className
        )}
        style={{
          transition: `color ${animation.underline}`,
        }}
        {...props}
      >
        {children}
      </button>
    )
  }
)

NavItem.displayName = "NavItem"