<script setup lang="ts">
import { type ModalAppProps } from '../types'
import { Render } from '../../render'

const props = defineProps<ModalAppProps>()
</script>

<template>
  <div
    class="modal-main"
    :class="{show: props.show, drawer: props.mode}"
  >
    <div
      class="modal-header flex"
      :class="{drag: true}"
    >
      <div
        class="modal-title"
        @dblclick="modal.onChangeFullScreen()"
      >
        <Render :content="props.title" />
      </div>
      <div
        class="modal-header-button"
      >
        <div
          class="modal-fullscreen"
          @click.stop="modal.onChangeFullScreen()"
          @mousedown.stop
          @mouseenter.stop
        />
        <div
          class="modal-close"
          @click.stop="props.modal.onCancel()"
          @mousedown.stop
          @mouseenter.stop
        />
      </div>
    </div>
    <div class="modal-body">
      <Render :content="props.content" />
    </div>
    <div
      v-if="props.footer !== false"
      class="modal-footer"
    >
      <div class="modal-footer-left">
        <Render :content="props.footer?.footerLeft" />
      </div>
      <div
        v-if="props.footer?.cancel?.show"
        class="modal-footer-button"
      >
        <Render
          :content="props.footer.cancel?.render?.(props.footer.cancel)"
          @click.stop="props.modal.onCancel()"
        />
      </div>
      <Render :content="props.footer?.footerButtonCenter" />
      <div
        v-if="props.footer?.ok?.show"
        class="modal-footer-button"
      >
        <Render
          :content="props.footer.ok?.render?.(props.footer.ok)"
          @click.stop="props.modal.onOk()"
        />
      </div>
      <Render :content="props.footer?.footerRight" />
    </div>
  </div>
</template>

<style scoped lang="less">
.modal-main{
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  opacity: 0;
  transition: 0.2s;
  background: var(--modal-bg-color);
  color: var(--modal-text-color);

  &:not(.drawer) {
    transform: scale(0.6);

    &.show {
      opacity: 1;
      transform: scale(1) ;
    }
  }

  &.drawer {
    transform: translateX(100%);

    &.show {
      opacity: 1;
      transform: translateX(0px);
    }
  }

}

.modal-header {
  border-bottom: 1px solid rgba(136, 136, 136, 0.15);
  font-size: 14px;
  position: relative;
  display: flex;

  &.drag {
    &:hover {
      background: rgba(150, 150, 150, 0.04);
      cursor: pointer;
    }

    &:active {
      background: rgba(150, 150, 150, 0.1);
    }
  }
}

.modal-title {
  padding: 15px 15px;
  flex: 1;
  font-size: 16px;
}

.modal-body {
  flex: 1;
  height: 1px;
  overflow: auto;

  /* 滚动条样式 */
  &::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.05);
    // border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 6px;

    &:hover {
      background: rgba(0, 0, 0, 0.3);
    }
  }
}

/* 暗黑模式下的滚动条样式 */
html.dark {
  .modal-body {
    &::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.15);
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.05);

      &:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      &:active {
        background: rgba(255, 255, 255, 0.1);
      }
    }
  }
}

.modal-fullscreen {

  &:after {
    content: '';
    display: inline-block;
    width: 18px;
    height: 18px;
    background-color: currentColor;
    -webkit-mask-image: var(--full-screen-svg);
    mask-image: var(--full-screen-svg);
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
  }

}

.modal-close {
  &:after {
    content: '';
    display: inline-block;
    width: 12px;
    height: 12px;
    --svg: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='none' stroke='%23000' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 30L30 2m0 28L2 2'/%3E%3C/svg%3E");
    background-color: currentColor;
    -webkit-mask-image: var(--svg);
    mask-image: var(--svg);
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
  }

}

.modal-header-button  {
  display: flex;
  align-items: center;
  padding-right: 10px;
  >div {
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(112, 112, 112, 0.8);
    width: 26px;
    height: 26px;
    border-radius: 1000px;
    transition: 0.2s;
    cursor: pointer;

    &:hover {
      background: rgba(128, 128, 128, 0.2);
    }

    &:active {
      background: rgba(128, 128, 128, 0.3);
    }
  }
}

.modal-footer {
  display: flex;
}

.modal-footer-left {
  flex: 1
}
.modal-footer {
  padding: 8px 15px;
  border-top: 1px solid rgba(136, 136, 136, 0.15);
}

.modal-footer-button {
  margin-left: 10px;
}
</style>
