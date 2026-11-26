<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <kbd
    :class="cn(
      'bg-white text-black pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-none border-2 border-black px-1.5 font-pixel text-xs select-none shadow-[1px_1px_0_#000]',
      `[&_svg:not([class*='size-'])]:size-3`,
      props.class,
    )"
  >
    <slot />
  </kbd>
</template>
