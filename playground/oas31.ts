import { OpenApiBuilder } from "../src/oas31.ts";
import { userSchema } from "./schemas.ts";

const routes = new OpenApiBuilder({
	openapi: "3.1",
	info: {
		title: "Test OenAPIBuilder Routes",
		version: "0.0.0",
	},
});

routes.addPath("/users", {
	get: {
		responses: {
			"200": {
				description: "",
				content: {
					"application/json": {
						schema: userSchema,
					},
				},
			},
		},
	},
});

console.log(JSON.stringify(routes.rootDoc.paths));
