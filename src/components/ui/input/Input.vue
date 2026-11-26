<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { useVModel } from "@vueuse/core"
import { cn } from "cn"

const props = defineProps<{
  defaultValue?: string | number
  modelValue?: string | number
  class?: HTMLAttributes["class"]
}>()

const emits = defineEmits<{
  (e: "update:modelValue", payload: string | number): void
}>()

const modelValue = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue,
})
</script>

<template>
  <input
    v-model="modelValue"
    data-slot="input"
    :class="cn(
      'flex h-9 w-full min-w-0 rounded-none border-2 border-black bg-white px-3 py-1 font-pixel text-base text-black shadow-[inset_2px_2px_0_#d4d4d4] transition-none outline-none placeholder:text-[#8a8a8a] placeholder:opacity-100 selection:bg-black selection:text-white',
      'file:mr-3 file:border-2 file:border-black file:bg-retro-gray file:font-pixel file:text-sm file:text-black disabled:cursor-not-allowed disabled:bg-retro-gray-light disabled:text-[#8a8a8a] disabled:shadow-none',
      'focus-visible:shadow-[inset_2px_2px_0_#d4d4d4,0_0_0_2px_#000]',
      'aria-invalid:shadow-[inset_2px_2px_0_#d4d4d4,0_0_0_2px_#000] aria-invalid:[background-image:repeating-linear-gradient(45deg,transparent_0_6px,#0001_6px_7px)]',
      props.class,
    )"
  >
</template>
