import type { INodeProperties } from 'n8n-workflow';

export const paymentPolicyDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					]
				}
			},
			"options": [
				{
					"name": "Get Payment Policies",
					"value": "Get Payment Policies",
					"action": "Get Payment Policies",
					"description": "This method retrieves all the payment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href=\"/api-docs/static/rest-request-components.html#HTTP\" target=\"_blank\">HTTP request headers</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/payment_policy"
						}
					}
				},
				{
					"name": "Create Payment Policy",
					"value": "Create Payment Policy",
					"action": "Create Payment Policy",
					"description": "This method creates a new payment policy where the policy encapsulates seller's terms for order payments.  <br/><br/>Each policy targets a specific eBay marketplace and category group, and you can create multiple policies for each combination.  <br/><br/>A successful request returns the <b>getPaymentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class=\"tablenote\"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href=\"/api-docs/sell/static/seller-accounts/business-policies.html\">eBay business policies</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/payment_policy"
						}
					}
				},
				{
					"name": "Get Payment Policy By Name",
					"value": "Get Payment Policy By Name",
					"action": "Get Payment Policy By Name",
					"description": "This method retrieves the details of a specific payment policy. Supply both the policy <code>name</code> and its associated <code>marketplace_id</code> in the request query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href=\"/api-docs/static/rest-request-components.html#HTTP\">HTTP request headers</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/payment_policy/get_by_policy_name"
						}
					}
				},
				{
					"name": "Delete Payment Policy",
					"value": "Delete Payment Policy",
					"action": "Delete Payment Policy",
					"description": "This method deletes a payment policy. Supply the ID of the policy you want to delete in the <b>paymentPolicyId</b> path parameter. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/payment_policy/{{$parameter[\"payment_policy_id\"]}}"
						}
					}
				},
				{
					"name": "Get Payment Policy",
					"value": "Get Payment Policy",
					"action": "Get Payment Policy",
					"description": "This method retrieves the complete details of a payment policy. Supply the ID of the policy you want to retrieve using the <b>paymentPolicyId</b> path parameter.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/payment_policy/{{$parameter[\"payment_policy_id\"]}}"
						}
					}
				},
				{
					"name": "Update Payment Policy",
					"value": "Update Payment Policy",
					"action": "Update Payment Policy",
					"description": "This method updates an existing payment policy. Specify the policy you want to update using the <b>payment_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/payment_policy/{{$parameter[\"payment_policy_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /payment_policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Get Payment Policies"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplace_id",
			"required": true,
			"description": "This query parameter specifies the eBay marketplace of the policies you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "marketplace_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Get Payment Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /payment_policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Category Types",
			"name": "categoryTypes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "This container is used to specify whether the payment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings.",
			"routing": {
				"send": {
					"property": "categoryTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Deposit",
			"name": "deposit",
			"type": "json",
			"default": "{\n  \"amount\": {},\n  \"dueIn\": {},\n  \"paymentMethods\": [\n    {\n      \"brands\": [\n        null\n      ],\n      \"recipientAccountReference\": {}\n    }\n  ]\n}",
			"description": "This type is used to specify/indicate that an initial deposit is required for a motor vehicle listing.",
			"routing": {
				"send": {
					"property": "deposit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A seller-defined description of the payment business policy. This description is only for the seller's use, and is not exposed on any eBay pages.  <br/><br/><b>Max length</b>: 250",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Full Payment Due In",
			"name": "fullPaymentDueIn",
			"type": "json",
			"default": "{}",
			"description": "A type used to specify a period of time using a specified time-measurement unit. Payment, return, and fulfillment business policies all use this type to specify time windows.<br/><br/>Whenever a container that uses this type is used in a request, both of these fields are required. Similarly, whenever a container that uses this type is returned in a response, both of these fields are always returned.",
			"routing": {
				"send": {
					"property": "fullPaymentDueIn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Immediate Pay",
			"name": "immediatePay",
			"type": "boolean",
			"default": true,
			"description": "This field should be included and set to <code>true</code> if the seller wants to require immediate payment from the buyer for: <ul><li>A fixed-price item</li><li>An auction item where the buyer is using the 'Buy it Now' option</li><li>A deposit for a motor vehicle listing</li></ul><br /><b>Default:</b> False",
			"routing": {
				"send": {
					"property": "immediatePay",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplaceId",
			"type": "string",
			"default": "",
			"description": "The ID of the eBay marketplace to which this payment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "marketplaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A seller-defined name for this payment business policy. Names must be unique for policies assigned to the same marketplace.<br /><br /><b>Max length:</b> 64",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Payment Instructions",
			"name": "paymentInstructions",
			"type": "string",
			"default": "",
			"description": "<p class=\"tablenote\"><b>Note:</b> DO NOT USE THIS FIELD. Payment instructions are no longer supported by payment business policies.</p>A free-form string field that allows sellers to add detailed payment instructions to their listings.",
			"routing": {
				"send": {
					"property": "paymentInstructions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Payment Methods",
			"name": "paymentMethods",
			"type": "json",
			"default": "[\n  {\n    \"brands\": [\n      null\n    ],\n    \"recipientAccountReference\": {}\n  }\n]",
			"description": "<p class=\"tablenote\"><b>Note:</b> This field applies only when the seller needs to specify one or more offline payment methods. eBay now manages the electronic payment options available to buyers to pay for the item.</p>This array is used to specify one or more offline payment methods that will be accepted for payment that occurs off of eBay's platform.",
			"routing": {
				"send": {
					"property": "paymentMethods",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Create Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /payment_policy/get_by_policy_name",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Get Payment Policy By Name"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplace_id",
			"required": true,
			"description": "This query parameter specifies the eBay marketplace of the policy you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "marketplace_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Get Payment Policy By Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "This query parameter specifies the seller-defined name of the payment policy you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Get Payment Policy By Name"
					]
				}
			}
		},
		{
			"displayName": "DELETE /payment_policy/{payment_policy_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Delete Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Payment Policy ID",
			"name": "payment_policy_id",
			"required": true,
			"description": "This path parameter specifies the ID of the payment policy you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Delete Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /payment_policy/{payment_policy_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Get Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Payment Policy ID",
			"name": "payment_policy_id",
			"required": true,
			"description": "This path parameter specifies the ID of the payment policy you want to retrieve.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Get Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "PUT /payment_policy/{payment_policy_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Payment Policy ID",
			"name": "payment_policy_id",
			"required": true,
			"description": "This path parameter specifies the ID of the payment policy you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Category Types",
			"name": "categoryTypes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "This container is used to specify whether the payment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings.",
			"routing": {
				"send": {
					"property": "categoryTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Deposit",
			"name": "deposit",
			"type": "json",
			"default": "{\n  \"amount\": {},\n  \"dueIn\": {},\n  \"paymentMethods\": [\n    {\n      \"brands\": [\n        null\n      ],\n      \"recipientAccountReference\": {}\n    }\n  ]\n}",
			"description": "This type is used to specify/indicate that an initial deposit is required for a motor vehicle listing.",
			"routing": {
				"send": {
					"property": "deposit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A seller-defined description of the payment business policy. This description is only for the seller's use, and is not exposed on any eBay pages.  <br/><br/><b>Max length</b>: 250",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Full Payment Due In",
			"name": "fullPaymentDueIn",
			"type": "json",
			"default": "{}",
			"description": "A type used to specify a period of time using a specified time-measurement unit. Payment, return, and fulfillment business policies all use this type to specify time windows.<br/><br/>Whenever a container that uses this type is used in a request, both of these fields are required. Similarly, whenever a container that uses this type is returned in a response, both of these fields are always returned.",
			"routing": {
				"send": {
					"property": "fullPaymentDueIn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Immediate Pay",
			"name": "immediatePay",
			"type": "boolean",
			"default": true,
			"description": "This field should be included and set to <code>true</code> if the seller wants to require immediate payment from the buyer for: <ul><li>A fixed-price item</li><li>An auction item where the buyer is using the 'Buy it Now' option</li><li>A deposit for a motor vehicle listing</li></ul><br /><b>Default:</b> False",
			"routing": {
				"send": {
					"property": "immediatePay",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplaceId",
			"type": "string",
			"default": "",
			"description": "The ID of the eBay marketplace to which this payment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "marketplaceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A seller-defined name for this payment business policy. Names must be unique for policies assigned to the same marketplace.<br /><br /><b>Max length:</b> 64",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Payment Instructions",
			"name": "paymentInstructions",
			"type": "string",
			"default": "",
			"description": "<p class=\"tablenote\"><b>Note:</b> DO NOT USE THIS FIELD. Payment instructions are no longer supported by payment business policies.</p>A free-form string field that allows sellers to add detailed payment instructions to their listings.",
			"routing": {
				"send": {
					"property": "paymentInstructions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
		{
			"displayName": "Payment Methods",
			"name": "paymentMethods",
			"type": "json",
			"default": "[\n  {\n    \"brands\": [\n      null\n    ],\n    \"recipientAccountReference\": {}\n  }\n]",
			"description": "<p class=\"tablenote\"><b>Note:</b> This field applies only when the seller needs to specify one or more offline payment methods. eBay now manages the electronic payment options available to buyers to pay for the item.</p>This array is used to specify one or more offline payment methods that will be accepted for payment that occurs off of eBay's platform.",
			"routing": {
				"send": {
					"property": "paymentMethods",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Policy"
					],
					"operation": [
						"Update Payment Policy"
					]
				}
			}
		},
];
