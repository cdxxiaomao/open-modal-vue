<script setup lang="ts">

import { DatePicker } from 'ant-design-vue'
import { onUnmounted } from 'vue'

onUnmounted(() => {
  console.log('卸载没')
})
</script>

<template>
  <div style="height: 600px">
    <DatePicker />
    哎哟OK
  </div>
</template>

<style scoped lang="less">

</style>
