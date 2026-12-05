import type { OxfmtConfig } from 'vite-plus/fmt';

// https://oxc.rs/docs/guide/usage/formatter/config-file-reference.html
const config = {
	arrowParens: 'always',
	bracketSameLine: true,
	bracketSpacing: true,
	endOfLine: 'lf',
	jsdoc: {
		bracketSpacing: false,
		capitalizeDescriptions: false,
		commentLineStrategy: 'keep',
		lineWrappingStyle: 'balance'
	},
	jsxSingleQuote: true,
	overrides: [
		{
			files: ['*.yaml', '*.yml'],
			options: {
				tabWidth: 2
			}
		}
	],
	printWidth: 120,
	quoteProps: 'consistent',
	semi: true,
	singleQuote: true,
	sortPackageJson: {
		sortScripts: true
	},
	tabWidth: 4,
	trailingComma: 'none',
	useTabs: true
} satisfies OxfmtConfig;

export default config;
