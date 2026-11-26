<script setup lang="ts">
import type { CheckboxRootEmits, CheckboxRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { CheckboxIndicator, CheckboxRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<CheckboxRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<CheckboxRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <!-- 勾选态：白底黑✓（源库原版，凹陷白盒保持）；半选态：黑横杠 -->
  <CheckboxRoot
    v-slot="slotProps"
    data-slot="checkbox"
    v-bind="forwarded"
    :class="
      cn('peer size-6 shrink-0 rounded-none border-2 border-black bg-white shadow-[inset_2px_2px_0_#d4d4d4] outline-none transition-none disabled:cursor-not-allowed disabled:bg-retro-gray-light disabled:shadow-none disabled:border-[#7b7b7b]',
         props.class)"
  >
    <CheckboxIndicator
      data-slot="checkbox-indicator"
      class="flex items-center justify-center text-black transition-none"
    >
      <slot v-bind="slotProps">
        <!-- 半选态：黑色横杠 -->
        <span v-if="slotProps.state === 'indeterminate'" class="block h-[3px] w-3 bg-current" />
        <!-- 勾选态：黑色对勾（border L 旋转） -->
        <span v-else class="block h-3.5 w-6 -translate-y-[1px] -rotate-45 border-b-[3px] border-l-[3px] border-current" />
      </slot>
    </CheckboxIndicator>
  </CheckboxRoot>
</template>