<script setup lang="ts">
import type { LabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { Label } from "reka-ui"

const props = defineProps<LabelProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Label
    data-slot="label"
    v-bind="delegatedProps"
    :class="
      cn(
        'flex select-none items-center gap-2 font-pixel text-sm uppercase tracking-wider text-black group-data-[disabled=true]:pointer-events-none peer-disabled:cursor-not-allowed peer-disabled:text-[#8a8a8a]',
        props.class,
      )
    "
  >
    <slot />
  </Label>
</template>
