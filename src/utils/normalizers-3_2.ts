import { StandardJSONSchemaV1 } from "@standard-schema/spec";
import type * as oa from "openapi3-ts/oas32";

type SchemaLike = oa.SchemaObject | oa.ReferenceObject | StandardJSONSchemaV1;

// TODO: Figure out how to unify these?
type NormalizationContext = {
	version: "3.0" | "3.1" | "3.2";
};

export function createNormalizer(version: "3.2") {
	const ctx = { version };

	return {
		schema: (schema: SchemaLike) => normalizeSchema(schema, ctx),

		mediaType: (mediaType: oa.MediaTypeObject) => normalizeMediaType(mediaType, ctx),

		response: (response: oa.ResponseObject) => normalizeResponse(response, ctx),

		pathItem: (path: oa.PathItemObject) => normalizePathItem(path, ctx),

		parameter: (parameter: ParameterLike) => normalizeParameter(parameter, ctx),
	};
}

export function normalizeSchema(
	schema: SchemaLike,
	ctx: NormalizationContext,
): oa.SchemaObject | oa.ReferenceObject {
	if (typeof schema === "object" && "~standard" in schema) {
		return schema["~standard"].jsonSchema.input({
			target: `openapi-${ctx.version}`,
		}) as oa.SchemaObject;
	} else return schema;
}

function normalizeMediaType(
	mediaType: oa.MediaTypeObject,
	ctx: NormalizationContext,
): oa.MediaTypeObject {
	return {
		...mediaType,
		schema: mediaType.schema ? normalizeSchema(mediaType.schema as SchemaLike, ctx) : undefined,
	};
}

function normalizeRequestBody(
	body: oa.RequestBodyObject | oa.ReferenceObject,
	ctx: NormalizationContext,
): oa.RequestBodyObject | oa.ReferenceObject {
	if ("$ref" in body) {
		return body;
	}

	return {
		...body,
		content: Object.fromEntries(
			Object.entries(body.content).map(([type, mediaType]) => [
				type,
				normalizeMediaType(mediaType, ctx),
			]),
		),
	};
}

function normalizeResponse(
	response: oa.ResponseObject | oa.ReferenceObject,
	ctx: NormalizationContext,
): oa.ResponseObject | oa.ReferenceObject {
	if ("$ref" in response) {
		return response;
	}

	return {
		...response,
		content: response.content
			? Object.fromEntries(
					Object.entries(response.content).map(([type, mediaType]) => [
						type,
						normalizeMediaType(mediaType, ctx),
					]),
				)
			: undefined,
		headers: response.headers
			? Object.fromEntries(
					Object.entries(response.headers).map(([name, header]) => [
						name,
						normalizeHeader(header, ctx),
					]),
				)
			: undefined,
	};
}

export type ParameterLike = oa.ParameterObject | oa.ReferenceObject;

export function normalizeParameter(
	parameter: ParameterLike,
	ctx: NormalizationContext,
): ParameterLike {
	if ("$ref" in parameter) {
		return parameter;
	}

	return {
		...parameter,
		schema: parameter.schema ? normalizeSchema(parameter.schema as SchemaLike, ctx) : undefined,
		content: parameter.content
			? Object.fromEntries(
					Object.entries(parameter.content).map(([type, mediaType]) => [
						type,
						normalizeMediaType(mediaType, ctx),
					]),
				)
			: undefined,
	};
}

function normalizeHeader(
	header: oa.HeaderObject | oa.ReferenceObject,
	ctx: NormalizationContext,
): oa.HeaderObject | oa.ReferenceObject {
	if ("$ref" in header) {
		return header;
	}

	return {
		...header,
		schema: header.schema ? normalizeSchema(header.schema as SchemaLike, ctx) : undefined,
		content: header.content
			? Object.fromEntries(
					Object.entries(header.content).map(([type, mediaType]) => [
						type,
						normalizeMediaType(mediaType, ctx),
					]),
				)
			: undefined,
	};
}

function normalizeOperation(
	operation: oa.OperationObject,
	ctx: NormalizationContext,
): oa.OperationObject {
	return {
		...operation,

		parameters: operation.parameters?.map((p) => normalizeParameter(p, ctx)),

		requestBody: operation.requestBody
			? normalizeRequestBody(operation.requestBody, ctx)
			: undefined,

		responses: operation.responses
			? Object.fromEntries(
					Object.entries(operation.responses).map(([status, response]) => [
						status,
						normalizeResponse(response, ctx),
					]),
				)
			: undefined,
	};
}

export function normalizePathItem(
	pathItem: oa.PathItemObject,
	ctx: NormalizationContext,
): oa.PathItemObject {
	return {
		...pathItem,

		get: pathItem.get ? normalizeOperation(pathItem.get, ctx) : undefined,

		put: pathItem.put ? normalizeOperation(pathItem.put, ctx) : undefined,

		post: pathItem.post ? normalizeOperation(pathItem.post, ctx) : undefined,

		delete: pathItem.delete ? normalizeOperation(pathItem.delete, ctx) : undefined,

		options: pathItem.options ? normalizeOperation(pathItem.options, ctx) : undefined,

		head: pathItem.head ? normalizeOperation(pathItem.head, ctx) : undefined,

		patch: pathItem.patch ? normalizeOperation(pathItem.patch, ctx) : undefined,

		trace: pathItem.trace ? normalizeOperation(pathItem.trace, ctx) : undefined,
	};
}
