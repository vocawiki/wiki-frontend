import * as z from 'zod'

import { defineIsland, type InferIslandProps } from '../../define'

const commonSchema = z.object({
	width: z.int().positive().optional().describe('宽度'),
	height: z.int().positive().optional().describe('高度'),
})
const idSchema = z.string().min(1)
const playlistSchema = z.string().min(1)

const props = z.intersection(
	commonSchema,
	z.union([
		z.object({
			id: idSchema,
		}),
		z.object({
			playlistId: playlistSchema,
		}),
	]),
)

const propsForDevForm = z.object({
	...commonSchema.shape,
	id: idSchema.optional().describe('视频ID，与playlistId二选一'),
	playlistId: playlistSchema.optional().describe('playlist ID，与id二选一'),
})

/**
 * 示例岛：把渲染、ETag、注水、开发预览这几条链路都走一遍。
 * 实现自己的组件后可以直接删掉这个目录。
 */
const profile = defineIsland({
	description: '嵌入式YouTube视频播放器',
	props,
	propsForDevForm,
})

export default profile
export type Props = InferIslandProps<typeof profile>
