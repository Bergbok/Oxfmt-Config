import { defineConfig } from 'vite-plus';
import oxfmtConfig from './oxfmt.config.ts';

export default defineConfig({
	lint: {
		jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
		rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
		options: { typeAware: true, typeCheck: true }
	},
	fmt: oxfmtConfig,
	pack: {
		entry: ['oxfmt.config.ts'],
		dts: true
	},
	staged: {
		'*': 'vp check --fix'
	}
});
