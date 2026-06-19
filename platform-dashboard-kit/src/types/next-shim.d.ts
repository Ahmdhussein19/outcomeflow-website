/// <reference types="next" />

declare module "next/link" {
  import type { ComponentProps, ReactNode } from "react"

  export interface LinkProps extends Omit<ComponentProps<"a">, "href"> {
    href: string
    children?: ReactNode
  }

  export default function Link(props: LinkProps): JSX.Element
}

declare module "next/navigation" {
  export function usePathname(): string
  export function useRouter(): {
    push: (href: string) => void
    replace: (href: string) => void
  }
}
