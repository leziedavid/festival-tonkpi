import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/*
 * Boutons du festival : angles droits, Space Mono en capitales espacées, bordure 1,5 px.
 * Plein → transparent au survol. Sur un ton sombre, `default` devient blanc (--primary redéfini).
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-3 rounded-none border-[1.5px] border-transparent font-mono text-[11.5px] font-bold tracking-[0.12em] whitespace-nowrap uppercase transition-[background-color,color,border-color,transform] duration-300 outline-none select-none focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** Vert de marque plein sur fond clair, blanc plein sur fond sombre. */
        default: "border-primary bg-primary text-primary-foreground hover:bg-transparent hover:text-primary",
        /** Orange du drapeau : appels majeurs (Participer). */
        gold: "border-laterite-400 bg-laterite-400 text-white hover:bg-transparent hover:text-laterite-400",
        /** Couleur de l'édition en cours (voir EditionThemeScope). */
        edition:
          "border-edition-primary bg-edition-primary text-edition-primary-foreground hover:bg-transparent hover:text-edition-primary",
        /** Contour de la couleur du texte ; se remplit au survol. */
        outline: "border-current bg-transparent text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
        /** Bouton blanc à double liseré, pour les aplats et photos sombres. */
        light:
          "border-[3px] border-white bg-white tracking-[0.04em] text-neutral-800 outline-1 outline-offset-[3px] outline-white/70 hover:bg-white/90",
        /** Contour blanc, sur aplat ou photo. */
        glass: "border-white bg-transparent text-white hover:bg-white hover:text-brand",
        secondary: "border-secondary bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "text-foreground hover:bg-foreground/5",
        destructive: "border-destructive bg-destructive text-white hover:bg-destructive/90",
        link: "h-auto border-0 px-0 text-primary underline-offset-4 hover:underline has-[>svg]:px-0",
      },
      size: {
        default: "px-6 py-[0.85rem]",
        xs: "gap-1.5 px-2.5 py-1 text-[10px]",
        sm: "gap-2 px-4 py-2.5 text-[11px]",
        lg: "px-7 py-4",
        xl: "px-8 py-[1.1rem] text-xs",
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
