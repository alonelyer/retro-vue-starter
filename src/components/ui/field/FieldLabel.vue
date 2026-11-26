<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"
import { Label } from '@/components/ui/label'

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Label
    data-slot="field-label"
    :class="cn(
      'group/field-label peer/field-label flex w-fit gap-2 font-pixel text-sm uppercase tracking-wider leading-snug group-data-[disabled=true]/field:opacity-50',
      'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border-2 has-[>[data-slot=field]]:border-black [&>*]:data-[slot=field]:p-4',
      'has-data-[state=checked]:bg-retro-gray-light has-data-[state=checked]:border-black',
      props.class,
    )"
  >
    <slot />
  </Label>
</template>
