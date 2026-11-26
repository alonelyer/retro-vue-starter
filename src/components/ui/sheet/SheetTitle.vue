<script setup lang="ts">
import type { DialogTitleProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { DialogTitle } from "reka-ui"

const props = defineProps<DialogTitleProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DialogTitle
    data-slot="sheet-title"
    :class="cn('retro-stripes flex h-8 shrink-0 items-center gap-2 border-b-2 border-black bg-white px-1.5 before:block before:size-4 before:shrink-0 before:border-2 before:border-black before:bg-white', props.class)"
    v-bind="delegatedProps"
  >
    <span class="mx-auto max-w-[70%] truncate border-2 border-black bg-white px-3 py-0.5 font-pixel text-sm uppercase leading-none tracking-widest">
      <slot />
    </span>
  </DialogTitle>
</template>
