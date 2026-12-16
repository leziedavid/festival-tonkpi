import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/* Pastilles : thèmes, statuts, catégories. */
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-none border border-transparent px-2.5 py-1 font-mono text-[10px] font-normal tracking-[0.1em] whitespace-nowrap uppercase transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        gold: "bg-laterite-50 text-laterite-700",
        forest: "bg-foret-100 text-foret-700",
        indigo: "bg-indigo-100 text-indigo-700",
        laterite: "bg-laterite-100 text-laterite-700",
        edition: "bg-edition-primary text-edition-primary-foreground",
        /** Pastille translucide pour fonds sombres ou photos. */
        glass: "border-white/20 bg-white/10 text-white backdrop-blur-md",
        /** Information non vérifiée dans les archives : « À documenter ». */
        pending: "border-dashed border-ocre-500 bg-transparent text-gold",
        destructive: "bg-destructive text-white",
        outline: "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        ghost: "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        link: "text-primary underline-offset-4 [a&]:hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
