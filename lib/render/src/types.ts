import { type ComputedRef, type Ref, type VNode } from 'vue'

export type RenderTypeFn = (h: any) => VNode
export type RenderBaseType = string | number | VNode | RenderTypeFn
export type RenderRefType = Ref<RenderType> | ComputedRef<RenderType>

export type RenderType = RenderBaseType | RenderRefType

export type BasicRenderType = RenderType
