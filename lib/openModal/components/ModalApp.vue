<script setup lang="ts">
import { computed, reactive } from 'vue'
import { type ModalAppProps } from '../types'
import { useOpenModal } from './hooks'
import { ModalMain } from './'

const props = defineProps<ModalAppProps>()

const state = reactive<ModalAppProps>({
  ...props
})

const modalProps = computed<ModalAppProps>(() => {
  return state
})

const { containerRef } = useOpenModal(state)

</script>

<template>
  <div class="modal-app">
    <div
      v-if="modalProps.mask && !modalProps.isOpenMore"
      class="modal-mask"
      :class="{show: modalProps.show}"
    />

    <div
      ref="containerRef"
      class="modal-container"
    >
      <ModalMain v-bind="modalProps" />
    </div>
  </div>
</template>

<style scoped lang="less">
.modal-app,.modal-mask {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
}

.modal-mask {
  opacity: 0;
  transition: 0.2s;
  background: rgba(0, 0, 0, 0.5);
  &.show {
    opacity: 1;
  }
}

.modal-container {
  background: #fff;
  position: absolute;
}
</style>
