<script setup lang="ts">
import type { RadioGroupItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  RadioGroupIndicator,
  RadioGroupItem,
  useForwardProps,
} from "reka-ui"

const props = defineProps<RadioGroupItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <!-- 风格铁律“全部直角”→ 方形单选盒，选中态为同心黑方块（像素弜心，译自 macos-retro-ui/radio-group.tsx） -->
  <RadioGroupItem
    data-slot="radio-group-item"
    v-bind="forwardedProps"
    :class="
      cn(
        'peer size-6 shrink-0 rounded-none border-2 border-black bg-white shadow-[inset_2px_2px_0_#d4d4d4] outline-none transition-none disabled:cursor-not-allowed disabled:bg-retro-gray-light disabled:shadow-none',
        props.class,
      )
    "
  >
    <RadioGroupIndicator
      data-slot="radio-group-indicator"
      class="relative flex items-center justify-center"
    >
      <slot>
        <span class="block size-2.5 bg-black" />
      </slot>
    </RadioGroupIndicator>
  </RadioGroupItem>
</template>
