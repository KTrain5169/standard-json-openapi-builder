import { OpenApiBuilder } from "../src/oas30";
import { userSchema } from "./schemas";

const routes = new OpenApiBuilder({
	openapi: "3.0",
	info: {
		title: "Test OenAPIBuilder Routes",
		version: "0.0.0",
	},
	paths: {},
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
