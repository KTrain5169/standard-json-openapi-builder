import type { StandardJSONSchemaV1 } from "@standard-schema/spec";
import {
	OpenApiBuilder as BaseOpenApiBuilder,
	type PathItemObject,
	type ReferenceObject,
	type SchemaObject,
} from "openapi3-ts/oas31";

import { createNormalizer, type ParameterLike } from "./utils/normalizers-3_1.ts";

export class OpenApiBuilder extends BaseOpenApiBuilder {
	private readonly normalize = createNormalizer("3.1");
	override addSchema(
		name: string,
		schema: SchemaObject | ReferenceObject | StandardJSONSchemaV1,
	) {
		return super.addSchema(name, this.normalize.schema(schema));
	}

	override addPath(path: string, pathItem: PathItemObject) {
		return super.addPath(path, this.normalize.pathItem(pathItem));
	}

	override addWebhook(path: string, pathItem: PathItemObject) {
		return super.addWebhook(path, this.normalize.pathItem(pathItem));
	}

	override addParameter(name: string, parameter: ParameterLike) {
		return super.addParameter(name, this.normalize.parameter(parameter));
	}
}
