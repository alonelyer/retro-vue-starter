import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Button } from "./Button.vue"

// 复古 Mac / Win95 下压式实体键：粗黑描边 + 实心硬阴影 + 按压位移归零（配方译自 macos-retro-ui/button.tsx）
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none border-2 border-black font-pixel text-sm uppercase leading-none tracking-wider select-none transition-none outline-none focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-2 focus-visible:outline-black disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // primary CTA = 实心黑块 + 灰硬影（源库 solid）
        default:
          "bg-black text-white shadow-[3px_3px_0_#7b7b7b] hover:bg-[#222] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        destructive:
          "bg-retro-gray-dark text-white shadow-[3px_3px_0_#000] hover:bg-black active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        outline:
          "bg-white text-black shadow-[3px_3px_0_#000] hover:bg-retro-gray-light active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        // 次级 = Win95 浮雕实体键（源库 default）
        secondary:
          "retro-bevel text-black shadow-[3px_3px_0_#000] hover:brightness-95 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        ghost:
          "border-transparent bg-transparent shadow-none hover:border-black hover:bg-retro-gray-light hover:shadow-[3px_3px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        link:
          "border-0 underline underline-offset-4 shadow-none hover:bg-transparent active:translate-x-0 active:translate-y-0",
      },
      size: {
        "default": "h-9 px-5 py-2",
        "xs": "h-6 gap-1 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        "sm": "h-8 gap-1.5 px-3",
        "lg": "h-10 px-8 text-base",
        "icon": "size-9",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)
export type ButtonVariants = VariantProps<typeof buttonVariants>
