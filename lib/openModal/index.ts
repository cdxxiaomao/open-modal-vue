import { type ModalAppProps, type ModalMapItem, type OpenModalProps } from './types'
import { deepMerge, omit, randomString } from '../utils'
import { h, render } from 'vue'
import { ModalApp } from './components'

/**
 * 弹窗实例
 */
const modalMap = new Map<string, ModalMapItem>()
/**
 * 是否注册过键盘esc事件
 */
let isEscEvent = false

/**
 * 弹窗默认配置
 */
const modalDefaultProps: OpenModalProps = {
  title: '标题',
  mask: true,
  escClose: true,
  getContainer () {
    return document.fullscreenElement ?? document.body
  },
  isOpenMore: false,
  footer: {
    ok: {
      show: true,
      text: '确认'
    },
    cancel: {
      show: true,
      text: '取消'
    }
  },
  isResize: true,
  zIndex: 999,
  width: 300,
  height: 300,
  resizeOptions: {
    showOnHover: true,
    isFixed: true,
    showHandleStyle: false,
    position: ['top-left', 'top-right', 'bottom-left', 'bottom-right', 'top', 'bottom', 'left', 'right'],
    isImportant: false
  }
}

/**
 * 设置弹窗默认值
 * @param props
 */
export function setOpenModalDefaultProps (props: OpenModalProps) {
  Object.assign(modalDefaultProps, { ...modalDefaultProps, ...props }, deepMerge(omit(modalDefaultProps, ['appContext']), omit(props, ['appContext'])))
}

/**
 * 打开弹窗
 * @param props
 */
export function openModal (props: OpenModalProps) {
  /**
   * 弹窗唯一key
   */
  const modalKey = randomString()
  const modalProps: OpenModalProps = {
    ...modalDefaultProps,
    ...props,
    ...deepMerge<OpenModalProps>(omit(modalDefaultProps, ['appContext']), omit(props, ['appContext']))
  }

  // 初始化
  init()

  function init () {
    createModal()
    addEscCloseEvent()
  }

  function createModal () {
    let wrapperEl = document.createElement('div')
    wrapperEl.style.position = 'fixed'
    wrapperEl.style.zIndex = modalProps.zIndex.toString()

    let modalState: ModalAppProps

    const modal: ModalMapItem = {
      wrapperEl,
      modalKey,
      props: modalProps,
      onClose () {
        modal.setProps({
          show: false
        })

        setTimeout(() => {
          render(null, wrapperEl)
          modalState = null
          wrapperEl.remove()
          wrapperEl = null
          modalMap.delete(modalKey)
          props.onOpenChange?.(false)
        }, 230)
      },
      setProps (props) {
        Object.assign(modalState, deepMerge(modalState, props))
      },
      onChangeFullScreen () {
        modalState?.isFullScreen ? modalState.isFullScreen = false : modalState.isFullScreen = true
      },
      async onOk () {
        modal.setProps({
          footer: {
            ok: {
              loading: true
            }
          }
        })
        try {
          await props.onOk?.()
          setTimeout(() => {
            modal.onClose()
          })
        } finally {
          modal.setProps({
            footer: {
              ok: {
                loading: false
              }
            }
          })
        }
      },
      async onCancel () {
        modal.setProps({
          footer: {
            cancel: {
              loading: true
            }
          }
        })
        try {
          await props.onCancel?.()
          setTimeout(() => {
            modal.onClose()
          })
        } finally {
          modal.setProps({
            footer: {
              cancel: {
                loading: false
              }
            }
          })
        }
      }
    }

    const ModalAppNode = h(ModalApp, {
      ...modalProps,
      show: false,
      onMounted (state) {
        modalState = state
      },
      modal
    })

    modalProps.appContext && (ModalAppNode.appContext = modalProps.appContext)

    // ModalAppNode.appContext = modalDefaultProps.appContext
    render(ModalAppNode, wrapperEl)

    modalProps.getContainer?.().appendChild(wrapperEl)

    props.onOpenChange?.(true)

    // 存储弹窗
    modalMap.set(modalKey, modal)
  }

  // 添加键盘ESC事件
  function addEscCloseEvent () {
    if (isEscEvent) {
      return
    }
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const currentModal = getCurrentModal()
        if (currentModal?.props?.escClose) {
          closeByKey(currentModal.modalKey)
        }
      }
    })
    isEscEvent = true
  }

  /**
   * 获取当前最高层级弹窗
   */
  function getCurrentModal () {
    const maxZIndex = getMaxZIndex(modalMap)
    if (maxZIndex) {
      return maxZIndex.item
    }
  }

  /**
   * 获取当前最高层级
   * @param map
   */
  function getMaxZIndex (map: Map<string, ModalMapItem>) {
    let maxZIndex = -Infinity
    let maxKey: string

    for (const [key, value] of map.entries()) {
      if (value.props.zIndex && value.props.zIndex > maxZIndex) {
        maxZIndex = value.props.zIndex
        maxKey = key
      }
    }

    return { key: maxKey, zIndex: maxZIndex, item: map.get(maxKey) }
  }

  /**
   * 根据key关闭Modal
   * @param key
   */
  function closeByKey (key?: string) {
    const k = key ?? modalKey
    const modal = modalMap.get(k)
    if (modal) {
      modal.onClose()
      modalMap.delete(k)
    }
  }

  function setProps (props: OpenModalProps, key?: string) {
    const k = key ?? modalKey

    const modal = modalMap.get(k)
    if (modal) {
      modal.setProps(props)
    }
  }

  return {
    close: closeByKey,
    setProps
  }
}
