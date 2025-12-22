<template>
  <ConfigProvider
    :theme="{token: {colorPrimary: '#00b96b',}}"
    :locale="locale"
  >
    <div
      id="container"
      class="container"
    >
      <Test />
      <DatePicker />

      <Button
        style="width: 100%; height: 40px"
        type="primary"
        @click="onOpen"
      >
        打开弹窗
      </Button>

      <Button
        style="width: 100%; height: 40px; margin-top: 10px"
        @click="onClose"
      >
        关闭弹窗
      </Button>

      <Button
        style="width: 100%; height: 40px; margin-top: 10px"
        @click="onSetProps"
      >
        改变参数
      </Button>

      <Button
        style="width: 100%; height: 40px; margin-top: 10px"
        @click="onOpenDrawer"
      >
        打开抽屉
      </Button>
    </div>
  </ConfigProvider>
</template>

<script setup lang="ts">
import { openModal } from '../lib'
import { ConfigProvider, Button, DatePicker } from 'ant-design-vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import { ref } from 'vue'
import Test from './Test.vue'
import TestModalContent from './TestModalContent.vue'

dayjs.locale('zh-cn')

const locale = ref(zhCN)

let modal: ReturnType<typeof openModal>

function onOpen () {
  modal = openModal({
    title: '标题',
    content (h) {
      return h(TestModalContent)
    },
    async onOk () {
      await new Promise((resolve) => {
        setTimeout(() => {
          resolve()
        }, 1000)
      })
    }
  })
}

function onClose () {
  modal.close()
}

function onSetProps () {
  modal.setProps({
    title: '哎哟改变了'
  })
}

function onOpenDrawer () {
  openModal({
    mode: 'drawer'
  })
}
</script>

<style scoped lang="less">
.container {
  width: 100%;
  height: 100%
}
</style>

<style lang="less">
.dark {
  background: #000;
}
</style>
