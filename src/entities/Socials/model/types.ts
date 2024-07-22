import React from "react"

export interface Social {
  name: string
  url: string
  icon: React.FC<React.SVGProps<SVGSVGElement>>
}