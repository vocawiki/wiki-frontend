const MAX_UNCOLLAPSED_ITEMS = 20

function autoCollapseToc() {
	const tocElem = document.getElementById('toc')
	if (!tocElem) return
	if (tocElem.querySelectorAll('ul a').length <= MAX_UNCOLLAPSED_ITEMS) {
		return
	}

	const collapseTocCheckBox = document.getElementById(
		'toctogglecheckbox',
	) as HTMLInputElement | null
	if (!collapseTocCheckBox) return
	collapseTocCheckBox.checked = true
}

autoCollapseToc()
