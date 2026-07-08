import { defineConfig } from "vite-plus";

export default defineConfig({
	run: {
		cache: true,
	},
	pack: {
		entry: {
			oas30: "src/oas30.ts",
			oas31: "src/oas31.ts",
		},
		tsconfig: './tsconfig.json',
		attw: true,
		publint: true,
		exports: true,
	},
	lint: {
		plugins: ["eslint", "oxc", "import", "jsdoc", "node", "typescript", "promise", "unicorn"],
	},
	fmt: {
		trailingComma: "all",
		semi: true,
		singleQuote: false,
		sortImports: true,
		bracketSpacing: true,
		useTabs: true,
		tabWidth: 4,
	},
});
