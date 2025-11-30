import type { ModalAppProps } from '../types'
import { onMounted, onUnmounted, ref, unref } from 'vue'
import { extractAndParseNumber } from '../../utils'
import { useResizeElement } from 'poohou-resize-element'
import { dragElement } from 'poohou-drag-element'

export function useOpenModal (props: ModalAppProps) {
  let uninstallDragElement: ReturnType<typeof dragElement>
  onMounted(() => {
    props.onMounted(props)
    init()
  })

  onUnmounted(() => {
    uninstallDragElement?.()
  })

  const containerRef = ref<HTMLElement>()
  const dragTitle = ref<HTMLElement>()

  function init () {
    props.show = true
    initModalContainerSizePosition()
    useResizeElement(unref(containerRef), props.resizeOptions)
    console.dir(unref(containerRef))

    uninstallDragElement = dragElement(unref(containerRef), {
      handle: unref(containerRef).querySelector('.modal-header')
    })
  }

  function initModalContainerSizePosition () {
    // 获取窗口的宽度和高度
    const windowWidth = window.innerWidth
    const windowHeight = window.innerHeight

    const modalWidth = extractAndParseNumber(props.width ?? 0)
    const modalHeight = extractAndParseNumber(props.height ?? 0)

    const modalContainerWidth = modalWidth > windowWidth ? windowWidth : modalWidth
    const modalContainerHeight = modalHeight > windowHeight ? windowHeight : modalHeight

    // 计算元素的left、right
    const left = (windowWidth - modalContainerWidth) / 2
    const top = (windowHeight - modalContainerHeight) / 2

    containerRef.value.style.width = modalContainerWidth + 'px'
    containerRef.value.style.height = modalContainerHeight + 'px'
    containerRef.value.style.left = left + 'px'
    containerRef.value.style.top = top + 'px'
  }

  return {
    containerRef,
    dragTitle
  }
}
