<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tr
    data-slot="table-row"
    :class="cn('border-b border-dashed border-[#7b7b7b] transition-none hover:bg-retro-gray hover:text-black data-[state=selected]:bg-black data-[state=selected]:text-white', props.class)"
  >
    <slot />
  </tr>
</template>
