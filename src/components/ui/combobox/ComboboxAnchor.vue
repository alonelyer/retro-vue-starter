<script setup lang="ts">
import type { ComboboxAnchorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ComboboxAnchor, useForwardProps } from "reka-ui"

const props = defineProps<ComboboxAnchorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxAnchor
    data-slot="combobox-anchor"
    v-bind="forwarded"
    :class="cn('flex w-[200px] items-stretch rounded-none border-2 border-black bg-white shadow-[inset_2px_2px_0_#d4d4d4,3px_3px_0_#000]', props.class)"
  >
    <slot />
  </ComboboxAnchor>
</template>
