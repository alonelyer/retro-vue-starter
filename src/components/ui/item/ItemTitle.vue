<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="item-title"
    :class="cn('flex w-fit items-center gap-2 font-pixel text-sm uppercase leading-snug font-bold tracking-wider', props.class)"
  >
    <slot />
  </div>
</template>
