<template>
	<image :src="shown" :class="klass" :style="styleStr" :mode="mode" @click="onClick" />
</template>

<script setup lang="ts">
	import { ref, computed, watch, onMounted, nextTick } from 'vue'
	import { img } from '@/utils/common'
	import { tintTechnicianThemeIcon, getTechnicianThemeColor } from '@/addon/home_service/technician/utils/themeIcon'

	const props = defineProps({
		src: { type: String, default: '' },
		mode: { type: String, default: 'aspectFit' },
		klass: { type: String, default: '' },
		styleStr: { type: String, default: '' }
	})
	const emit = defineEmits(['click'])
	const onClick = (e: any) => emit('click', e)

	const raw = computed(() => img(props.src))
	const tinted = ref('')
	const shown = computed(() => tinted.value || raw.value)
	const apply = () => {
		const color = getTechnicianThemeColor()
		if (!color || !raw.value) return
		tintTechnicianThemeIcon(raw.value, color).then((u) => { if (u) tinted.value = u }).catch(() => {})
	}
	onMounted(() => {
		nextTick(() => apply())
		setTimeout(apply, 600)
	})
	watch(raw, () => { tinted.value = ''; apply() })
</script>
