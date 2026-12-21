import type * as z from 'zod/v4/core'

import type { IslandProps, IslandPropsSchema } from './types'

/**
 * 岛的props定义，放在 `<组件名>/(meta).ts`。
 *
 * 单独一个文件而不是写在组件里，是为了让 `dev-preview` 能在**不引入React组件**的前提下
 * 拿到schema生成表单：`(meta).ts` 只有zod，可以安全地进浏览器包。
 */
export type IslandPropsDefinition<
	Schema extends IslandPropsSchema = IslandPropsSchema,
	AutoFormCompatibleSchema extends z.$ZodObject & IslandPropsSchema = z.$ZodObject &
		IslandPropsSchema,
> = {
	/** 给开发者看的说明，会出现在开发预览与组件清单里 */
	readonly description?: string
} & (
	| {
			/** props的schema：运行时校验（不可信输入）与开发预览表单都用它 */
			readonly props: AutoFormCompatibleSchema
	  }
	| {
			/** props的schema：运行时校验（不可信输入）与开发预览表单都用它 */
			readonly props: Schema
			readonly propsForDevForm: AutoFormCompatibleSchema
	  }
)

export type InferIslandProps<T extends IslandPropsDefinition> = z.output<T['props']> & IslandProps

/** 定义一个岛的描述、props登。仅用于约束类型，没有运行时行为。 */
export function defineIsland<const Definition extends IslandPropsDefinition>(
	definition: Definition,
): Definition {
	return definition
}
