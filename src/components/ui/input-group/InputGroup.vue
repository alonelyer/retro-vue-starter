<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="input-group"
    role="group"
    :class="cn(
      'group/input-group relative flex w-full items-center rounded-none border-2 border-black bg-white shadow-[inset_2px_2px_0_#d4d4d4] outline-none transition-none',
      'h-9 min-w-0 has-[>textarea]:h-auto',

      // Variants based on alignment.
      'has-[>[data-align=inline-start]]:[&>input]:pl-2',
      'has-[>[data-align=inline-end]]:[&>input]:pr-2',
      'has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3',
      'has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3',

      // Focus state.
      'has-[[data-slot=input-group-control]:focus-visible]:shadow-[inset_2px_2px_0_#d4d4d4,0_0_0_2px_#000]',

      // Error state.
      'has-[[data-slot][aria-invalid=true]]:border-black has-[[data-slot][aria-invalid=true]]:[background-image:repeating-linear-gradient(45deg,transparent_0_6px,#0001_6px_7px)]',

      props.class,
    )"
  >
    <slot />
  </div>
</template>
