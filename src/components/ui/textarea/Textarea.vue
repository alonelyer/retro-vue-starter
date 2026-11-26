<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { useVModel } from "@vueuse/core"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
  defaultValue?: string | number
  modelValue?: string | number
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
  <textarea
    v-model="modelValue"
    data-slot="textarea"
    :class="cn('flex field-sizing-content min-h-16 w-full rounded-none border-2 border-black bg-white px-3 py-2 font-pixel text-base text-black shadow-[inset_2px_2px_0_#d4d4d4] transition-none outline-none resize-y placeholder:text-[#8a8a8a] placeholder:opacity-100 selection:bg-black selection:text-white focus-visible:shadow-[inset_2px_2px_0_#d4d4d4,0_0_0_2px_#000] disabled:cursor-not-allowed disabled:bg-retro-gray-light disabled:text-[#8a8a8a]', props.class)"
  />
</template>
