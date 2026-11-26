<script setup lang="ts">
import type { TagsInputRootEmits, TagsInputRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TagsInputRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<TagsInputRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<TagsInputRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TagsInputRoot
    v-slot="slotProps" v-bind="forwarded" :class="cn(
      'flex flex-wrap gap-2 items-center rounded-none border-2 border-black bg-white px-2 py-1 font-pixel text-base text-black shadow-[inset_2px_2px_0_#d4d4d4] transition-[color,box-shadow] outline-none',
      'focus-within:shadow-[inset_2px_2px_0_#d4d4d4,0_0_0_2px_#000]',
      ' aria-invalid:border-destructive',
      props.class)"
  >
    <slot v-bind="slotProps" />
  </TagsInputRoot>
</template>
