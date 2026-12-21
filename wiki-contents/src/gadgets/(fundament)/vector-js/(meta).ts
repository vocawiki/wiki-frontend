import { defineGadget } from '@/tools/gadget'

export default defineGadget({
	withResourceLoader: true,
	defaultEnabled: true,
	hidden: true,
	availableFor: { skins: ['vector'] },
	type: 'general',
})
