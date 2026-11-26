<script setup lang="ts">
// RetroWindow — System 7 拟物窗口壳（译自 macos-retro-ui/card.tsx 的 <RetroWindow>）
// 标题栏 = 条纹纹理 + 左上关闭方块 + 居中黑框标题 + 右上缩放方块 + 右下调整尺寸三角
import { cn } from "cn"

const props = defineProps<{
  title?: string
  closeBox?: boolean
  zoomBox?: boolean
  class?: string
  contentClass?: string
}>()

const emit = defineEmits<{ (e: "close"): void }>()
</script>

<template>
  <div
    data-slot="retro-window"
    :class="cn('relative border-2 border-black bg-white font-pixel text-black shadow-[5px_5px_0_#000]', props.class)"
  >
    <div class="retro-stripes flex h-8 items-center gap-2 border-b-2 border-black bg-white px-1.5">
      <button
        v-if="closeBox !== false"
        type="button"
        aria-label="close"
        class="size-4 shrink-0 border-2 border-black bg-white shadow-[1px_1px_0_#000] outline-none transition-none active:bg-[#7b7b7b] focus-visible:outline-2 focus-visible:outline-dashed"
        @click="emit('close')"
      />
      <div class="mx-auto max-w-[60%] truncate border-2 border-black bg-white px-3 py-0.5 text-sm uppercase leading-none tracking-widest">
        {{ title ?? 'UNTITLED' }}
      </div>
      <div
        v-if="zoomBox !== false"
        class="size-4 shrink-0 border-2 border-black bg-white shadow-[inset_-1px_-1px_0_#000]"
      />
    </div>
    <div :class="cn('p-4', props.contentClass)">
      <slot />
    </div>
    <div class="absolute right-0 bottom-0 size-3 [background:linear-gradient(135deg,transparent_50%,#000_50%)]" />
  </div>
</template>
