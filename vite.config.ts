import { defineConfig } from "vite-plus";

export default defineConfig({
	run: {
		cache: true,
	},
	pack: {
		entry: {
			oai30: "src/oai30.ts",
			oai31: "src/oai31.ts",
		},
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
