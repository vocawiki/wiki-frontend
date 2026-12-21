import type { Props } from './(meta)'

export default function YouTubeVideo({ width, height, ...props }: Props) {
	const src =
		'id' in props
			? `https://www.youtube.com/embed/${encodeURIComponent(props.id)}`
			: `https://www.youtube.com/embed?listType=playlist&list=${encodeURIComponent(props.playlistId)}`

	return (
		// oxlint-disable-next-line react/iframe-missing-sandbox -- 信任的源
		<iframe
			width={width ?? 480}
			height={height ?? 270}
			src={src}
			title="YouTube视频播放器"
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			referrerPolicy="strict-origin-when-cross-origin"
			allowFullScreen
			className="border-none"
		/>
	)
}
