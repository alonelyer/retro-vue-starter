<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="card-footer"
    :class="cn('flex items-center gap-2 border-t-2 border-black bg-retro-gray-light p-4', props.class)"
  >
    <slot />
  </div>
</template>
