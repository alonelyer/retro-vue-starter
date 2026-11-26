<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <caption
    data-slot="table-caption"
    :class="cn('mt-3 border-2 border-dashed border-black px-3 py-1 text-sm uppercase tracking-wider text-black', props.class)"
  >
    <slot />
  </caption>
</template>
