<script setup lang="ts">
import type { MenubarLabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { MenubarLabel } from "reka-ui"

const props = defineProps<MenubarLabelProps & { class?: HTMLAttributes["class"], inset?: boolean }>()
const delegatedProps = reactiveOmit(props, "class", "inset")
</script>

<template>
  <MenubarLabel
    :data-inset="inset ? '' : undefined"
    v-bind="delegatedProps"
    :class="cn('border-b-2 border-dashed border-black px-3 py-1 font-pixel text-xs uppercase tracking-widest text-[#5a5a5a] data-[inset]:pl-7', props.class)"
  >
    <slot />
  </MenubarLabel>
</template>
