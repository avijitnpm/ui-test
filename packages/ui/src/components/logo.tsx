import Link from "next/link"
import { brandColors } from "@workspace/ui/lib/brand-constants"

interface LogoProps {
  className?: string
  text?: string
}

export function Logo({ className = "", text = "DATABRICKS" }: LogoProps) {
  return (
    <Link 
      href="/" 
      className={`font-bold text-xl tracking-tight ${className}`}
      style={{ color: brandColors.textDeep }}
    >
      {text}
    </Link>
  )
}