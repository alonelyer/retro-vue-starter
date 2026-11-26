<script setup lang="ts">
import type { SelectTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { SelectIcon, SelectTrigger, useForwardProps } from "reka-ui"

const props = withDefaults(
  defineProps<SelectTriggerProps & { class?: HTMLAttributes["class"], size?: "sm" | "default" }>(),
  { size: "default" },
)

const delegatedProps = reactiveOmit(props, "class", "size")
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <SelectTrigger
    data-slot="select-trigger"
    :data-size="size"
    v-bind="forwardedProps"
    :class="cn(
      `relative flex w-fit items-center justify-between gap-2 rounded-none border-2 border-black bg-white pl-3 pr-10 py-0 font-pixel uppercase tracking-wider text-base text-black outline-none transition-none shadow-[inset_2px_2px_0_#d4d4d4,3px_3px_0_#000] data-[placeholder]:text-[#8a8a8a] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:border-[#7b7b7b] disabled:text-[#8a8a8a] disabled:shadow-none data-[size=default]:h-10 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
      props.class,
    )"
  >
    <slot />
    <SelectIcon as-child>
      <!-- Win95 Combo 独立按钮区：绝对定位贴住右缘，消除与框体的底部缝隙 -->
      <span class="absolute inset-y-0 right-0 flex w-8 items-center justify-center border-l-2 border-black bg-retro-gray shadow-[inset_-1px_-1px_0_#7b7b7b,inset_1px_1px_0_#fff]">
        <span class="block h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-black" />
      </span>
    </SelectIcon>
  </SelectTrigger>
</template>
