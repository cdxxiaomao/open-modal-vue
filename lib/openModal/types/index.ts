import { type RenderType } from '../../render'
import { type ComponentInternalInstance, type Ref } from 'vue'
import { type IResizeElementOptions } from 'poohou-resize-element/dist/lib/types'

/**
 * 弹窗类型
 */
export type ModeType = 'modal' | 'drawer'

export interface OpenModalProps {
  /**
   * 弹窗标题
   */
  title: RenderType
  /**
   * 弹窗类型
   */
  mode?: ModeType
  /**
   * 弹窗宽度
   */
  width?: string | number
  /**
   * 弹窗高度
   */
  height?: number | string
  /**
   * 弹窗层级
   */
  zIndex?: number
  /**
   * 打开默认全屏
   */
  isFullScreen?: boolean
  /**
   * 弹窗挂载位置，默认body
   */
  getContainer?: () => HTMLElement | HTMLBodyElement | Element
  /**
   * 弹窗内容
   */
  content?: RenderType
  /**
   * 是否多开窗口
   */
  isOpenMore?: boolean
  /**
   * 是否显示半透明背景
   */
  mask?: boolean
  /**
   * 按键盘ESC是否关闭，默认true
   */
  escClose?: boolean
  /**
   * 弹窗底部配置
   */
  footer?: {
    /**
     * 是否显示确认按钮
     */
    isOk?: boolean
    /**
     * 是否显示取消按钮
     */
    isCancel?: boolean
    /**
     * 取消按钮
     */
    cancelText?: string | number | Ref<string | number>
    /**
     * 取消按钮渲染
     */
    cancelRender?: RenderType
    /**
     * 确认按钮
     */
    okText?: string | number | Ref<string | number>
    /**
     * 自定义渲染确认按钮
     */
    okRender?: RenderType
    /**
     * 底部左侧渲染区
     */
    footerLeft?: RenderType
    /**
     * 底部确认、取消按钮中间渲染区域
     */
    footerButtonCenter?: RenderType
    /**
     * 底部确认按钮右侧渲染区域
     */
    footerRight?: RenderType
  }
  /**
   * 点击取消按钮，关闭事件，支持异步自动按钮加载效果
   */
  onCancel?: () => Promise<void> | void
  /**
   * 点击确认按钮事件，支持异步自动按钮加载效果
   */
  onOk?: () => Promise<void> | void
  /**
   * drawer独有属性
   */
  placement?: 'top' | 'right' | 'bottom' | 'left'
  /**
   * 是否拖拽窗口大小
   */
  isResize?: boolean
  /**
   * 拖动窗口大小选项
   */
  resizeOptions?: IResizeElementOptions
  /**
   * 打开与关闭事件
   * @param status
   */
  onOpenChange?: (status: boolean) => void
  /**
   * VueApp实例上下文
   * @description 解决组件比如国际化不生效问题
   */
  appContext?: ComponentInternalInstance['appContext']
}

/**
 * 弹窗Map项
 */
export interface ModalMapItem {
  /**
   * 挂载节点
   */
  wrapperEl: HTMLElement | Element | HTMLBodyElement
  /**
   * 弹窗实例key
   */
  modalKey: string
  /**
   * 弹窗参数
   */
  props: OpenModalProps
  /**
   * 关闭弹窗方法，并清理节点
   */
  onClose: () => void
  /**
   * 设置弹窗属性方法
   * @param props
   */
  setProps: (props: OpenModalProps) => void
}

/**
 * 弹窗参数
 */
export interface ModalAppProps extends OpenModalProps {
  onMounted: (state: ModalAppProps) => void
  show: boolean
}
