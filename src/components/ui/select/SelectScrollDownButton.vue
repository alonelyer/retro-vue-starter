<script setup lang="ts">
import type { SelectScrollDownButtonProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { SelectScrollDownButton, useForwardProps } from "reka-ui"

const props = defineProps<SelectScrollDownButtonProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <!-- 老式下箭头滚动按钮（译自 macos-retro-ui/select.tsx） -->
  <SelectScrollDownButton
    data-slot="select-scroll-down-button"
    v-bind="forwardedProps"
    :class="cn('flex items-center justify-center border-t-2 border-black bg-retro-gray py-1', props.class)"
  >
    <span class="block h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-black" />
  </SelectScrollDownButton>
</template>
