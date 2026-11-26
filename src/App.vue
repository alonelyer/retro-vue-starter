<script setup lang="ts">
// retro-vue-starter 演示页：证明基座 + 组件链路完好，业务开发时直接替换本文件
import { ref } from 'vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import RetroWindow from '@/components/retro/RetroWindow.vue'

const on = ref(true)
const name = ref('')
</script>

<template>
  <div class="mx-auto grid max-w-4xl gap-8 p-8 md:grid-cols-2">
    <RetroWindow title="WELCOME.TXT">
      <div class="space-y-4">
        <p class="font-pixel text-sm leading-relaxed">
          这是 retro-vue-starter 模板。全部组件已完成复古 Mac 化，
          API 与 shadcn-vue 完全一致，直接按需 import。
        </p>
        <div class="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Bevel</Button>
          <Button variant="outline">Outline</Button>
        </div>
        <div class="flex flex-wrap gap-2">
          <Badge>New</Badge>
          <Badge variant="secondary">Sys</Badge>
          <Badge variant="destructive">Err</Badge>
        </div>
      </div>
    </RetroWindow>

    <RetroWindow title="CONTROL PANEL">
      <Tabs value="form">
        <TabsList>
          <TabsTrigger value="form">Form</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
        </TabsList>
        <TabsContent value="form" class="space-y-4">
          <div class="space-y-1.5">
            <Label for="demo-name">User Name</Label>
            <Input id="demo-name" v-model="name" placeholder="TYPE HERE..." />
          </div>
          <label class="flex items-center gap-2">
            <Switch v-model="on" />
            <span class="font-pixel text-sm uppercase">CRT Mode</span>
          </label>
        </TabsContent>
        <TabsContent value="about">
          <p class="font-pixel text-sm">Tailwind v4 + reka-ui + 像素点阵。文档见 README。</p>
        </TabsContent>
      </Tabs>
    </RetroWindow>
  </div>
</template>
