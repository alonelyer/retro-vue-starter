<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"
import { NumberFieldInput } from "reka-ui"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <NumberFieldInput
    data-slot="input"
    :class="cn('flex h-9 w-full rounded-none border-2 border-black bg-white py-1 font-pixel text-base text-center text-black placeholder:text-[#8a8a8a] shadow-[inset_2px_2px_0_#d4d4d4] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-retro-gray-light', props.class)"
  />
</template>
