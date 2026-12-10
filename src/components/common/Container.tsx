import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const SIZES = {
  prose: "max-w-reading",
  default: "max-w-site",
  wide: "max-w-wide",
  full: "max-w-none",
} as const;

interface ContainerProps extends ComponentProps<"div"> {
  size?: keyof typeof SIZES;
}

/** Centre le contenu avec des marges latérales adaptées à chaque écran. */
export function Container({ size = "default", className, ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full px-5 sm:px-8 lg:px-12", SIZES[size], className)} {...props} />;
}
