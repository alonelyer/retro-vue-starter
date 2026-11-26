<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    :class="cn(
      `text-[#5a5a5a] flex items-center gap-2 font-pixel text-sm [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
  >
    <slot />
  </span>
</template>
