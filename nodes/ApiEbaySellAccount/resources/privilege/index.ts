import type { INodeProperties } from 'n8n-workflow';

export const privilegeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Privilege"
					]
				}
			},
			"options": [
				{
					"name": "Get Privileges",
					"value": "Get Privileges",
					"action": "Get Privileges",
					"description": "This method retrieves the seller's current set of privileges, including whether or not the seller's eBay registration has been completed, as well as the details of their site-wide <b>sellingLimt</b> (the amount and quantity they can sell on a given day).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/privilege"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /privilege",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privilege"
					],
					"operation": [
						"Get Privileges"
					]
				}
			}
		},
];
