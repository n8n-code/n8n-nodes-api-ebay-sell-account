import type { INodeProperties } from 'n8n-workflow';

export const advertisingEligibilityDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Advertising Eligibility"
					]
				}
			},
			"options": [
				{
					"name": "Get Advertising Eligibility",
					"value": "Get Advertising Eligibility",
					"action": "Get Advertising Eligibility",
					"description": "This method allows developers to check the seller eligibility status for eBay advertising programs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/advertising_eligibility"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /advertising_eligibility",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Advertising Eligibility"
					],
					"operation": [
						"Get Advertising Eligibility"
					]
				}
			}
		},
		{
			"displayName": "Program Types",
			"name": "program_types",
			"description": "A comma-separated list of eBay advertising programs.<br /><br /><span class=\"tablenote\"><b>Tip:</b> See the <a href=\"/api-docs/sell/account/types/plser:AdvertisingProgramEnum\"> AdvertisingProgramEnum</a> type for possible values.</span><br /><br />If no programs are specified, the results will be returned for all programs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "program_types",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Advertising Eligibility"
					],
					"operation": [
						"Get Advertising Eligibility"
					]
				}
			}
		},
		{
			"displayName": "X EBAY C MARKETPLACE ID",
			"name": "X-EBAY-C-MARKETPLACE-ID",
			"required": true,
			"description": "The unique identifier of the eBay marketplace for which the seller eligibility status shall be checked.<br /><br /><span class=\"tablenote\"><b>Note:</b> This value is case-sensitive.</span>",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-EBAY-C-MARKETPLACE-ID": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Advertising Eligibility"
					],
					"operation": [
						"Get Advertising Eligibility"
					]
				}
			}
		},
];
