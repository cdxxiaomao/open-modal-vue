<script setup lang="ts">
import { getCurrentInstance } from 'vue'
import { setOpenModalDefaultProps } from '../lib'
import { Button } from 'ant-design-vue'

const currentInstance = getCurrentInstance()

window.appContext = {
  ...currentInstance.appContext,
  provides: currentInstance.provides
}

setOpenModalDefaultProps({
  footer: {
    ok: {
      render (props) {
        return (h) => h(Button, {
          disabled: !!props?.disabled,
          loading: !!props?.loading,
          type: 'primary'
        }, props.text)
      }
    },
    cancel: {
      render (props) {
        return (h) => h(Button, {
          disabled: !!props?.disabled,
          loading: !!props?.loading
        }, props.text)
      }
    }
  },
  appContext: {
    ...currentInstance.appContext,
    provides: currentInstance.provides
  }
})
</script>

<template>
  <div>子组件</div>
</template>

<style scoped lang="less">

</style>
