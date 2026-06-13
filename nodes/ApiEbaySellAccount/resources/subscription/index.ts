import type { INodeProperties } from 'n8n-workflow';

export const subscriptionDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Subscription"
					]
				}
			},
			"options": [
				{
					"name": "Get Subscription",
					"value": "Get Subscription",
					"action": "Get Subscription",
					"description": "This method retrieves a list of subscriptions associated with the seller account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/subscription"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /subscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscription"
					],
					"operation": [
						"Get Subscription"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "This field is for future use.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscription"
					],
					"operation": [
						"Get Subscription"
					]
				}
			}
		},
		{
			"displayName": "Continuation Token",
			"name": "continuation_token",
			"description": "This field is for future use.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "continuation_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscription"
					],
					"operation": [
						"Get Subscription"
					]
				}
			}
		},
];
