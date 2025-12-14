import type React from "react"
interface AlertProps {
  variant?: "default" | "destructive"
  children: React.ReactNode
}

export function Alert({ variant = "default", children }: AlertProps) {
  return (
    <div
      className={`p-4 rounded-lg border ${
        variant === "destructive" ? "bg-red-50 border-red-200 text-red-800" : "bg-blue-50 border-blue-200 text-blue-800"
      }`}
    >
      {children}
    </div>
  )
}
