import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/*
 * Boutons du festival. Formes en pilule, transitions douces.
 * Sur un ton sombre (tone-dark, tone-forest...), `default` devient or automatiquement
 * car --primary y est redéfini.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-premium outline-none select-none focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.15em]",
  {
    variants: {
      variant: {
        /** Latérite sur fond clair, or sur fond sombre. */
        default:
          "bg-primary text-primary-foreground shadow-soft hover:bg-primary/90 hover:shadow-lift",
        /** Or de prestige : CTA majeurs (Participer, Billetterie). */
        gold: "bg-ocre-400 text-kola-900 shadow-soft hover:bg-ocre-300 hover:shadow-glow",
        /** Couleur de l'édition en cours (voir EditionThemeScope). */
        edition:
          "bg-edition-primary text-edition-primary-foreground shadow-soft hover:brightness-110 hover:shadow-lift",
        outline:
          "border border-foreground/25 bg-transparent text-foreground hover:border-foreground/60 hover:bg-foreground/5",
        /** Bouton clair, pour les photos et bannières sombres. */
        light: "bg-kola-50 text-kola-900 shadow-soft hover:bg-white hover:shadow-lift",
        /** Verre dépoli, sur image. */
        glass:
          "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-white/50 hover:bg-white/20",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "text-foreground hover:bg-foreground/5",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        link: "h-auto rounded-none px-0 text-primary underline-offset-4 hover:underline has-[>svg]:px-0",
      },
      size: {
        default: "h-11 px-6 has-[>svg]:px-5",
        xs: "h-7 gap-1 px-3 text-xs has-[>svg]:px-2.5",
        sm: "h-9 gap-1.5 px-4 text-[0.8125rem] has-[>svg]:px-3.5",
        lg: "h-12 px-7 text-[0.9375rem] has-[>svg]:px-6",
        xl: "h-14 px-9 text-base has-[>svg]:px-8",
        icon: "size-11",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
