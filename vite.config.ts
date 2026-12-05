import { defineConfig } from 'vite-plus';

export default defineConfig({
	lint: {
		jsPlugins: [
			{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }
		],
		rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
		options: { typeAware: true, typeCheck: true }
	},
	fmt: {
		arrowParens: 'always',
		bracketSpacing: true,
		endOfLine: 'lf',
		semi: true,
		singleQuote: true,
		tabWidth: 4,
		trailingComma: 'none',
		useTabs: true,
		printWidth: 80,
		sortPackageJson: false,
		overrides: [
			{
				files: ['*.yaml', '*.yml'],
				options: {
					tabWidth: 2
				}
			}
		],
		ignorePatterns: []
	},
	staged: {
		'*': 'vp check --fix'
	}
});
