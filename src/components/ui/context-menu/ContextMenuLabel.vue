<script setup lang="ts">
import type { ContextMenuLabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ContextMenuLabel } from "reka-ui"

const props = defineProps<ContextMenuLabelProps & { class?: HTMLAttributes["class"], inset?: boolean }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ContextMenuLabel
    data-slot="context-menu-label"
    :data-inset="inset ? '' : undefined"
    v-bind="delegatedProps"
    :class="cn('text-foreground border-b-2 border-dashed border-black px-3 py-1 font-pixel text-xs uppercase tracking-widest text-[#5a5a5a] data-[inset]:pl-7', props.class)"
  >
    <slot />
  </ContextMenuLabel>
</template>
