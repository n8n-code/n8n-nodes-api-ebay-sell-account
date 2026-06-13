import type { INodeProperties } from 'n8n-workflow';

export const paymentsProgramDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Payments Program"
					]
				}
			},
			"options": [
				{
					"name": "Get Payments Program",
					"value": "Get Payments Program",
					"action": "Get Payments Program",
					"description": "<span class=\"tablenote\"><b>Note:</b> This method is no longer applicable, as all seller accounts globally have been enabled for the new eBay payment and checkout flow.</span><br/><br/>This method returns whether or not the user is opted-in to the specified payments program. Sellers opt-in to payments programs by marketplace and you use the <b>marketplace_id</b> path parameter to specify the marketplace of the status flag you want returned.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/payments_program/{{$parameter[\"marketplace_id\"]}}/{{$parameter[\"payments_program_type\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /payments_program/{marketplace_id}/{payments_program_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payments Program"
					],
					"operation": [
						"Get Payments Program"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplace_id",
			"required": true,
			"description": "This path parameter specifies the eBay marketplace of the payments program for which you want to retrieve the seller's status.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Payments Program"
					],
					"operation": [
						"Get Payments Program"
					]
				}
			}
		},
		{
			"displayName": "Payments Program Type",
			"name": "payments_program_type",
			"required": true,
			"description": "This path parameter specifies the payments program whose status is returned by the call.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Payments Program"
					],
					"operation": [
						"Get Payments Program"
					]
				}
			}
		},
];
