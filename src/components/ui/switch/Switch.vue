<script setup lang="ts">
import type { SwitchRootEmits, SwitchRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  SwitchRoot,
  SwitchThumb,
  useForwardPropsEmits,
} from "reka-ui"

const props = defineProps<SwitchRootProps & { class?: HTMLAttributes["class"] }>()

const emits = defineEmits<SwitchRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SwitchRoot
    v-slot="slotProps"
    data-slot="switch"
    v-bind="forwarded"
    :class="cn(
      'peer inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-none border-2 border-black shadow-[3px_3px_0_#000] outline-none transition-none disabled:cursor-not-allowed disabled:shadow-none disabled:opacity-60 bg-white data-[state=checked]:[background-image:repeating-conic-gradient(#000_0%_25%,#fff_0%_50%)] data-[state=checked]:[background-size:4px_4px]',
      props.class,
    )"
  >
    <SwitchThumb
      data-slot="switch-thumb"
      :class="cn('pointer-events-none block size-5 -translate-x-px rounded-none border-2 border-black bg-retro-gray shadow-[inset_-1px_-1px_0_#7b7b7b,inset_1px_1px_0_#fff] data-[state=checked]:translate-x-[23px] data-[state=checked]:bg-white transition-none')"
    >
      <slot name="thumb" v-bind="slotProps" />
    </SwitchThumb>
  </SwitchRoot>
</template>
