<script setup lang="ts">
import type { TabsTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TabsTrigger, useForwardProps } from "reka-ui"

const props = defineProps<TabsTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TabsTrigger
    data-slot="tabs-trigger"
    :class="cn(
      'relative top-0.5 inline-flex items-center gap-1.5 rounded-none border-2 border-b-0 border-black px-4 py-1.5 bg-retro-gray text-black uppercase tracking-wider text-sm outline-none transition-none shadow-[2px_-2px_0_#000] -ml-0.5 first:ml-0 hover:bg-retro-gray-light focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-2 data-[state=active]:top-0 data-[state=active]:z-10 data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:pb-2 data-[state=active]:shadow-none disabled:pointer-events-none disabled:text-[#8a8a8a]',
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot />
  </TabsTrigger>
</template>
