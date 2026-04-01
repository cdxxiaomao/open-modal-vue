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
    --full-screen-svg: url("data:image/svg+xml;base64,PHN2ZyB0PSIxNzc1MDU0MDMzMDQ4IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjgzNjYiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cGF0aCBkPSJNMjg1Ljg2NjY2NyA4MTAuNjY2NjY3SDM4NHY0Mi42NjY2NjZIMjEzLjMzMzMzM3YtMTcwLjY2NjY2Nmg0Mi42NjY2Njd2OTguMTMzMzMzbDEyOC0xMjggMjkuODY2NjY3IDI5Ljg2NjY2Ny0xMjggMTI4eiBtNDk0LjkzMzMzMyAwbC0xMjgtMTI4IDI5Ljg2NjY2Ny0yOS44NjY2NjcgMTI4IDEyOFY2ODIuNjY2NjY3aDQyLjY2NjY2NnYxNzAuNjY2NjY2aC0xNzAuNjY2NjY2di00Mi42NjY2NjZoOTguMTMzMzMzek0yODUuODY2NjY3IDI1NmwxMjggMTI4LTI5Ljg2NjY2NyAyOS44NjY2NjctMTI4LTEyOFYzODRIMjEzLjMzMzMzM1YyMTMuMzMzMzMzaDE3MC42NjY2Njd2NDIuNjY2NjY3SDI4NS44NjY2Njd6IG00OTQuOTMzMzMzIDBINjgyLjY2NjY2N1YyMTMuMzMzMzMzaDE3MC42NjY2NjZ2MTcwLjY2NjY2N2gtNDIuNjY2NjY2VjI4NS44NjY2NjdsLTEyOCAxMjgtMjkuODY2NjY3LTI5Ljg2NjY2NyAxMjgtMTI4eiIgZmlsbD0iIzQ0NDQ0NCIgcC1pZD0iODM2NyI+PC9wYXRoPjwvc3ZnPg==");
    position: absolute;

    &.full-screen {
      --full-screen-svg: url("data:image/svg+xml;base64,PHN2ZyB0PSIxNzc1MDUzNjM2NjcxIiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjgyMTMiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cGF0aCBkPSJNMzU0LjEzMzMzMyA2ODIuNjY2NjY3SDI1NnYtNDIuNjY2NjY3aDE3MC42NjY2Njd2MTcwLjY2NjY2N0gzODR2LTk4LjEzMzMzNEwyNDMuMiA4NTMuMzMzMzMzbC0yOS44NjY2NjctMjkuODY2NjY2TDM1NC4xMzMzMzMgNjgyLjY2NjY2N3ogbTM1OC40IDBsMTQwLjggMTQwLjgtMjkuODY2NjY2IDI5Ljg2NjY2Ni0xNDAuOC0xNDAuOFY4MTAuNjY2NjY3aC00Mi42NjY2Njd2LTE3MC42NjY2NjdoMTcwLjY2NjY2N3Y0Mi42NjY2NjdoLTk4LjEzMzMzNHpNMzU0LjEzMzMzMyAzODRMMjEzLjMzMzMzMyAyNDMuMmwyOS44NjY2NjctMjkuODY2NjY3TDM4NCAzNTQuMTMzMzMzVjI1Nmg0Mi42NjY2Njd2MTcwLjY2NjY2N0gyNTZWMzg0aDk4LjEzMzMzM3ogbTM1OC40IDBIODEwLjY2NjY2N3Y0Mi42NjY2NjdoLTE3MC42NjY2NjdWMjU2aDQyLjY2NjY2N3Y5OC4xMzMzMzNMODIzLjQ2NjY2NyAyMTMuMzMzMzMzbDI5Ljg2NjY2NiAyOS44NjY2NjdMNzEyLjUzMzMzMyAzODR6IiBmaWxsPSIjNDQ0NDQ0IiBwLWlkPSI4MjE0Ij48L3BhdGg+PC9zdmc+");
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
