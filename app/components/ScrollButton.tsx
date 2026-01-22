'use client'

import { Button } from "@/components/ui/button"
import { ButtonProps } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ScrollButtonProps extends ButtonProps {
  targetId: string
  children: React.ReactNode
}

export function ScrollButton({ targetId, children, className, ...props }: ScrollButtonProps) {
  const scrollToSection = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <Button
      onClick={scrollToSection}
      className={cn("transition-all duration-300", className)}
      {...props}
    >
      {children}
    </Button>
  )
}
