"use client"
import { usePathname } from "next/navigation"
import { useEffect } from "react"
import { useLoader } from "./loader-context"

export function RouteChangeListener() {
  const pathname = usePathname()
  const { setLoading } = useLoader()

  useEffect(() => {
    setLoading(false)
  }, [pathname])

  return null
}
