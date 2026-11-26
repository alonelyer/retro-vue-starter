import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Badge } from "./Badge.vue"

// 标签 = 黑框直角小块 + 2px 硬影；强调态黑底白字强反差（配方译自 macos-retro-ui/badge.tsx）
export const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-none border-2 border-black px-2 py-0.5 font-pixel text-xs uppercase leading-none tracking-widest w-fit whitespace-nowrap shrink-0 gap-1 [&>svg]:size-3 [&>svg]:pointer-events-none shadow-[2px_2px_0_#000] transition-none outline-none focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        default: "bg-black text-white",
        secondary: "bg-retro-gray text-black",
        // Q2 灰色例外：destructive 用 #7b7b7b 实灰
        destructive: "bg-retro-gray-dark text-white",
        outline: "bg-white text-black",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type BadgeVariants = VariantProps<typeof badgeVariants>
