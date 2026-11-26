<script setup lang="ts">
import type { SeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { Separator } from "reka-ui"

const props = withDefaults(defineProps<
  SeparatorProps & { class?: HTMLAttributes["class"] }
>(), {
  orientation: "horizontal",
  decorative: true,
})

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Separator
    data-slot="separator"
    v-bind="delegatedProps"
    :class="
      cn(
        'shrink-0 bg-transparent border-0 p-0 data-[orientation=horizontal]:h-[3px] data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-[3px] data-[orientation=vertical]:self-stretch data-[orientation=horizontal]:[border-top:1px_solid_#000] data-[orientation=horizontal]:[border-bottom:1px_solid_#fff] data-[orientation=horizontal]:bg-retro-gray-dark data-[orientation=vertical]:[border-left:1px_solid_#000] data-[orientation=vertical]:[border-right:1px_solid_#fff] data-[orientation=vertical]:bg-retro-gray-dark',
        props.class,
      )
    "
  />
</template>
