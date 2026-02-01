"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const DEFAULT_IMAGE = "/images/default/man.png"

export function CardLayout({ img, name, role, link, advanced }) {
  const [src, setSrc] = useState(DEFAULT_IMAGE)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (img && img.trim() !== "") {
      setSrc(img)
    } else {
      setSrc(DEFAULT_IMAGE)
    }
    setLoading(true)
  }, [img])

  return (
    <Card className="mx-auto my-8 w-full max-w-sm rounded-lg overflow-hidden flex flex-col">

      {/* Image + Skeleton */}
      <div className="relative w-full h-[23rem]">

        {loading && (
          <Skeleton className="absolute inset-0 z-10" />
        )}

        <Image
          src={src}
          alt={name || "Profile image"}
          fill
          className={`object-cover transition-opacity duration-500 ${
            loading ? "opacity-0" : "opacity-100"
          }`}
          sizes="(max-width: 768px) 100vw, 33vw"
          onLoadingComplete={() => setLoading(false)}
          onError={() => {
            setSrc(DEFAULT_IMAGE)
            setLoading(false)
          }}
        />
      </div>

      {/* Content */}
      <CardHeader className="flex-1">
        { advanced&&
          (<CardAction>
          <Badge variant="destructive">{advanced}</Badge>
        </CardAction>)
        }
        

        <CardTitle className="mt-2 line-clamp-1">
          {name}
        </CardTitle>

        <CardDescription className="mt-1 line-clamp-2 w-[7rem]">
          {role}
        </CardDescription>
      </CardHeader>

      {/* Footer */}
      {(link)&&(
        <CardFooter className="mt-auto">
        <Button className="w-full" asChild>
          <a href={link}>View Profile</a>
        </Button>
      </CardFooter>
      )}
      

    </Card>
  )
}
