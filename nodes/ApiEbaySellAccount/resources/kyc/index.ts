import type { INodeProperties } from 'n8n-workflow';

export const kycDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Kyc"
					]
				}
			},
			"options": [
				{
					"name": "Get KYC",
					"value": "Get KYC",
					"action": "Get KYC",
					"description": "<span class=\"tablenote\"><b>Note:</b>This method was originally created to see which onboarding requirements were still pending for sellers being onboarded for eBay managed payments, but now that all seller accounts are onboarded globally, this method should now just returne an empty payload with a <code>204 No Content</code> HTTP status code. </span>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/kyc"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /kyc",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Kyc"
					],
					"operation": [
						"Get KYC"
					]
				}
			}
		},
];
