import type { INodeProperties } from 'n8n-workflow';

export const assetsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					]
				}
			},
			"options": [
				{
					"name": "Poly Assets List",
					"value": "Poly Assets List",
					"action": "Poly Assets List",
					"description": "Lists all public, remixable assets. These are assets with an access level of PUBLIC and published under the CC-By license.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/assets"
						}
					}
				},
				{
					"name": "Poly Assets Get",
					"value": "Poly Assets Get",
					"action": "Poly Assets Get",
					"description": "Returns detailed information about an asset given its name. PRIVATE assets are returned only if the currently authenticated user (via OAuth token) is the author of the asset.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/assets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "Filter assets based on the specified category. Supported values are: `animals`, `architecture`, `art`, `food`, `nature`, `objects`, `people`, `scenes`, `technology`, and `transport`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "Curated",
			"name": "curated",
			"description": "Return only assets that have been curated by the Poly team.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "curated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "Return only assets with the matching format. Acceptable values are: `BLOCKS`, `FBX`, `GLTF`, `GLTF2`, `OBJ`, `TILT`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "Keywords",
			"name": "keywords",
			"description": "One or more search terms to be matched against all text that Poly has indexed for assets, which includes display_name, description, and tags. Multiple keywords should be separated by spaces.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "keywords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "Max Complexity",
			"name": "maxComplexity",
			"description": "Returns assets that are of the specified complexity or less. Defaults to COMPLEX. For example, a request for MEDIUM assets also includes SIMPLE assets.",
			"default": "COMPLEXITY_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "COMPLEXITY UNSPECIFIED",
					"value": "COMPLEXITY_UNSPECIFIED"
				},
				{
					"name": "COMPLEX",
					"value": "COMPLEX"
				},
				{
					"name": "MEDIUM",
					"value": "MEDIUM"
				},
				{
					"name": "SIMPLE",
					"value": "SIMPLE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "maxComplexity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Specifies an ordering for assets. Acceptable values are: `BEST`, `NEWEST`, `OLDEST`. Defaults to `BEST`, which ranks assets based on a combination of popularity and other features.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of assets to be returned. This value must be between `1` and `100`. Defaults to `20`.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Specifies a continuation token from a previous search whose results were split into multiple pages. To get the next page, submit the same request specifying the value from next_page_token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. An asset's name in the form `assets/{ASSET_ID}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Poly Assets Get"
					]
				}
			}
		},
];
