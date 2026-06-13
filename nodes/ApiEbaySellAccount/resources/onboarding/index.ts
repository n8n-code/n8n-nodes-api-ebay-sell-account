import type { INodeProperties } from 'n8n-workflow';

export const onboardingDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Onboarding"
					]
				}
			},
			"options": [
				{
					"name": "Get Payments Program Onboarding",
					"value": "Get Payments Program Onboarding",
					"action": "Get Payments Program Onboarding",
					"description": "<span class=\"tablenote\"><b>Note:</b> This method is no longer applicable, as all seller accounts globally have been enabled for the new eBay payment and checkout flow.</span><br/><br/>This method retrieves a seller's onboarding status for a payments program for a specified marketplace. The overall onboarding status of the seller and the status of each onboarding step is returned.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/payments_program/{{$parameter[\"marketplace_id\"]}}/{{$parameter[\"payments_program_type\"]}}/onboarding"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /payments_program/{marketplace_id}/{payments_program_type}/onboarding",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Onboarding"
					],
					"operation": [
						"Get Payments Program Onboarding"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplace_id",
			"required": true,
			"description": "The eBay marketplace ID associated with the onboarding status to retrieve.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Onboarding"
					],
					"operation": [
						"Get Payments Program Onboarding"
					]
				}
			}
		},
		{
			"displayName": "Payments Program Type",
			"name": "payments_program_type",
			"required": true,
			"description": "The type of payments program whose status is returned by the method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Onboarding"
					],
					"operation": [
						"Get Payments Program Onboarding"
					]
				}
			}
		},
];
