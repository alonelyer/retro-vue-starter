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
  <!-- P2 窗口化：DialogTitle = System 7 条纹标题栏（sticky）+ 左上窗口方块 + 居中黑框标题 -->
  <DialogTitle
    data-slot="dialog-title"
    v-bind="delegatedProps"
    :class="cn(
      'retro-stripes sticky top-0 z-10 flex h-8 items-center gap-2 border-b-2 border-black bg-white px-1.5',
      'before:block before:size-4 before:shrink-0 before:border-2 before:border-black before:bg-white',
      props.class,
    )"
  >
    <span class="mx-auto max-w-[70%] truncate border-2 border-black bg-white px-3 py-0.5 font-pixel text-sm uppercase leading-none tracking-widest">
      <slot />
    </span>
  </DialogTitle>
</template>
