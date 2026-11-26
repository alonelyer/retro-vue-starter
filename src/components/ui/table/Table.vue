<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div data-slot="table-container" class="relative w-full overflow-auto rounded-none border-2 border-black bg-white shadow-[4px_4px_0_#000]">
    <table data-slot="table" :class="cn('w-full caption-bottom border-collapse font-pixel text-base text-black', props.class)">
      <slot />
    </table>
  </div>
</template>
