<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  DialogClose,
  DialogContent,
  DialogPortal,
  useForwardPropsEmits,
} from "reka-ui"
import DialogOverlay from "./DialogOverlay.vue"

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DialogContentProps & { class?: HTMLAttributes["class"], showCloseButton?: boolean }>(), {
  showCloseButton: true,
})
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <DialogOverlay />
    <DialogContent
      data-slot="dialog-content"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="
        cn(
          'bg-white text-black data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-0 max-h-[85vh] overflow-y-auto rounded-none border-2 border-black p-0 font-pixel shadow-[6px_6px_0_#000] duration-150 sm:max-w-lg [&>p]:px-4 [&>ul]:px-4 [&>ol]:px-4 [&>div:not([data-slot=dialog-footer]):not([data-slot=dialog-header])]:px-4',
          props.class,
        )"
    >
      <slot />

      <DialogClose
        v-if="showCloseButton"
        data-slot="dialog-close"
        class="absolute top-1 right-1 inline-flex size-6 shrink-0 items-center justify-center border-2 border-black bg-retro-gray font-pixel text-xs leading-none shadow-[inset_-1px_-1px_0_#7b7b7b,inset_1px_1px_0_#fff] outline-none transition-none active:translate-px active:shadow-none focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-1"
      >
        <X class="size-3" />
        <span class="sr-only">Close</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
