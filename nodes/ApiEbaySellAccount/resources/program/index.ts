import type { INodeProperties } from 'n8n-workflow';

export const programDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Program"
					]
				}
			},
			"options": [
				{
					"name": "Get Opted In Programs",
					"value": "Get Opted In Programs",
					"action": "Get Opted In Programs",
					"description": "This method gets a list of the seller programs that the seller has opted-in to.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/program/get_opted_in_programs"
						}
					}
				},
				{
					"name": "Opt In To Program",
					"value": "Opt In To Program",
					"action": "Opt In To Program",
					"description": "This method opts the seller in to an eBay seller program. Refer to the <a href=\"/api-docs/sell/account/overview.html#opt-in\" target=\"_blank\">Account API overview</a> for information about available eBay seller programs.<br /><br /><span class=\"tablenote\"><b>Note:</b> It can take up to 24-hours for eBay to process your request to opt-in to a Seller Program. Use the <a href=\"/api-docs/sell/account/resources/program/methods/getOptedInPrograms\" target=\"_blank\">getOptedInPrograms</a> call to check the status of your request after the processing period has passed.</span>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/program/opt_in"
						}
					}
				},
				{
					"name": "Opt Out Of Program",
					"value": "Opt Out Of Program",
					"action": "Opt Out Of Program",
					"description": "This method opts the seller out of a seller program to which you have previously opted-in to. Get a list of the seller programs you have opted-in to using the <b>getOptedInPrograms</b> call.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/program/opt_out"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /program/get_opted_in_programs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Program"
					],
					"operation": [
						"Get Opted In Programs"
					]
				}
			}
		},
		{
			"displayName": "POST /program/opt_in",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Program"
					],
					"operation": [
						"Opt In To Program"
					]
				}
			}
		},
		{
			"displayName": "Program Type",
			"name": "programType",
			"type": "string",
			"default": "",
			"description": "A seller program in to which a seller can opt-in. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ProgramTypeEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "programType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Program"
					],
					"operation": [
						"Opt In To Program"
					]
				}
			}
		},
		{
			"displayName": "POST /program/opt_out",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Program"
					],
					"operation": [
						"Opt Out Of Program"
					]
				}
			}
		},
		{
			"displayName": "Program Type",
			"name": "programType",
			"type": "string",
			"default": "",
			"description": "A seller program in to which a seller can opt-in. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ProgramTypeEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "programType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Program"
					],
					"operation": [
						"Opt Out Of Program"
					]
				}
			}
		},
];
