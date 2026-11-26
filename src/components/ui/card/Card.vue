<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="card"
    :class="
      cn(
        'bg-white text-black flex flex-col gap-0 rounded-none border-2 border-black font-pixel shadow-[4px_4px_0_#000]',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
