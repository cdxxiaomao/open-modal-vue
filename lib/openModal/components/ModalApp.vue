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
  <div
    class="modal-app"
    :class="{drawer: modalProps.mode ==='drawer'}"
  >
    <div
      v-if="modalProps.mask && !modalProps.isOpenMore"
      class="modal-mask"
      :class="{show: modalProps.show}"
    />

    <div
      ref="containerRef"
      class="modal-container"
      :class="{'full-screen': modalProps.isFullScreen}"
    >
      <ModalMain v-bind="modalProps" />
    </div>
  </div>
</template>

<style lang="less">
html.dark {
  .modal-container {
    --modal-bg-color: #212121;
    --modal-text-color: #cccccc;
  }
}
</style>

<style scoped lang="less">

.modal-app,.modal-mask {
  --modal-bg-color: #fff;
  --modal-text-color: #1f1f1f;
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;

  .modal-container {

    position: absolute;

    &.full-screen {
      left: 0!important;
      top: 0!important;
      width: 100%!important;
      height: 100%!important;

      :deep(>.modal-main) {
        >.modal-header {
          pointer-events: none;
          >* {
            pointer-events: auto;
          }
        }
      }
    }
  }
}

.modal-app {
  &.drawer {
    >.modal-container {
      height: 100% !important;
      top: 0 !important;
      right: 0 !important;
      left: auto!important;
    }
  }
}

.modal-mask {
  opacity: 0;
  transition: 0.2s;
  background: rgba(0, 0, 0, 0.5);
  &.show {
    opacity: 1;
  }
}

</style>
