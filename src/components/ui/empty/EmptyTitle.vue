<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="empty-title"
    :class="cn('font-pixel text-xl font-bold uppercase tracking-wider', props.class)"
  >
    <slot />
  </div>
</template>
