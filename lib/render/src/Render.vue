<template>
  <template v-if="isFunction(renderContent)">
    <component :is="renderContent(h)" />
  </template>
  <template v-else-if="isVNode(renderContent)">
    <component :is="renderContent" />
  </template>
  <template v-else-if="isString(renderContent) || isNumber(renderContent) || isBoolean(renderContent)">
    {{ renderContent }}
  </template>
  <template v-else>
    <slot />
  </template>
</template>

<script setup lang="ts">
import {
  computed, h, isVNode, unref
} from 'vue'
import {
  isBoolean, isFunction, isNumber, isString
} from '../../utils'
import { type RenderType } from './types'

const props = defineProps<{
  content?: RenderType
}>()

const renderContent = computed(() => unref(props.content))

</script>

<style scoped lang="less">

</style>
