<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tfoot
    data-slot="table-footer"
    :class="cn('border-t-2 border-black bg-retro-gray font-bold [&>tr]:last:border-b-0', props.class)"
  >
    <slot />
  </tfoot>
</template>
