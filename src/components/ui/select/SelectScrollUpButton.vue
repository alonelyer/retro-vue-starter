<script setup lang="ts">
import type { SelectScrollUpButtonProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { SelectScrollUpButton, useForwardProps } from "reka-ui"

const props = defineProps<SelectScrollUpButtonProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <!-- 老式上箭头滚动按钮（译自 macos-retro-ui/select.tsx） -->
  <SelectScrollUpButton
    data-slot="select-scroll-up-button"
    v-bind="forwardedProps"
    :class="cn('flex items-center justify-center border-b-2 border-black bg-retro-gray py-1', props.class)"
  >
    <span class="block h-0 w-0 border-x-[6px] border-b-[8px] border-x-transparent border-b-black" />
  </SelectScrollUpButton>
</template>
