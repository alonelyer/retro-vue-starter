<script lang="ts" setup>
import type { DrawerTitleProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { DrawerTitle } from "reka-ui"

const props = defineProps<DrawerTitleProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DrawerTitle
    data-slot="drawer-title"
    v-bind="delegatedProps"
    :class="cn('retro-stripes flex h-8 shrink-0 items-center gap-2 border-b-2 border-black bg-white px-1.5 before:block before:size-4 before:shrink-0 before:border-2 before:border-black before:bg-white', props.class)"
  >
    <span class="mx-auto max-w-[70%] truncate border-2 border-black bg-white px-3 py-0.5 font-pixel text-sm uppercase leading-none tracking-widest">
      <slot />
    </span>
  </DrawerTitle>
</template>
