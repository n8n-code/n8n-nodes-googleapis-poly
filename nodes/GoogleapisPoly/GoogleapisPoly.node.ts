import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { assetsDescription } from './resources/assets';
import { usersDescription } from './resources/users';

export class GoogleapisPoly implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Poly',
		name: 'N8nDevGoogleapisPoly',
		icon: { light: 'file:./googleapis-poly.png', dark: 'file:./googleapis-poly.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Poly API grants read access to poly.google.com assets and upload access for whitelisted accounts.',
		defaults: { name: 'Googleapis Poly' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisPolyApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Assets",
					"value": "Assets",
					"description": ""
				},
				{
					"name": "Users",
					"value": "Users",
					"description": ""
				}
			],
			"default": ""
		},
		...assetsDescription,
		...usersDescription
		],
	};
}
