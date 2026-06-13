import type { INodeProperties } from 'n8n-workflow';

export const returnPolicyDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					]
				}
			},
			"options": [
				{
					"name": "Get Return Policies",
					"value": "Get Return Policies",
					"action": "Get Return Policies",
					"description": "This method retrieves all the return policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href=\"/api-docs/static/rest-request-components.html#HTTP\" target=\"_blank\">HTTP request headers</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/return_policy"
						}
					}
				},
				{
					"name": "Create Return Policy",
					"value": "Create Return Policy",
					"action": "Create Return Policy",
					"description": "This method creates a new return policy where the policy encapsulates seller's terms for returning items.  <br/><br/>Each policy targets a specific marketplace, and you can create multiple policies for each marketplace. Return policies are not applicable to motor-vehicle listings.<br/><br/>A successful request returns the <b>getReturnPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class=\"tablenote\"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href=\"/api-docs/sell/static/seller-accounts/business-policies.html\">eBay business policies</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/return_policy"
						}
					}
				},
				{
					"name": "Get Return Policy By Name",
					"value": "Get Return Policy By Name",
					"action": "Get Return Policy By Name",
					"description": "This method retrieves the details of a specific return policy. Supply both the policy <code>name</code> and its associated <code>marketplace_id</code> in the request query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href=\"/api-docs/static/rest-request-components.html#HTTP\">HTTP request headers</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/return_policy/get_by_policy_name"
						}
					}
				},
				{
					"name": "Delete Return Policy",
					"value": "Delete Return Policy",
					"action": "Delete Return Policy",
					"description": "This method deletes a return policy. Supply the ID of the policy you want to delete in the <b>returnPolicyId</b> path parameter.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/return_policy/{{$parameter[\"return_policy_id\"]}}"
						}
					}
				},
				{
					"name": "Get Return Policy",
					"value": "Get Return Policy",
					"action": "Get Return Policy",
					"description": "This method retrieves the complete details of the return policy specified by the <b>returnPolicyId</b> path parameter.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/return_policy/{{$parameter[\"return_policy_id\"]}}"
						}
					}
				},
				{
					"name": "Update Return Policy",
					"value": "Update Return Policy",
					"action": "Update Return Policy",
					"description": "This method updates an existing return policy. Specify the policy you want to update using the <b>return_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/return_policy/{{$parameter[\"return_policy_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /return_policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Get Return Policies"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplace_id",
			"required": true,
			"description": "This query parameter specifies the ID of the eBay marketplace of the policy you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum",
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
						"Return Policy"
					],
					"operation": [
						"Get Return Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /return_policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Category Types",
			"name": "categoryTypes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "This container indicates which category group that the return policy applies to.<br/><br/><span class=\"tablenote\"><b>Note</b>: Return business policies are not applicable to motor vehicle listings, so the <b>categoryTypes.name</b> value must be set to <code>ALL_EXCLUDING_MOTORS_VEHICLES</code> for return business policies.</span>",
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
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A seller-defined description of the return business policy. This description is only for the seller's use, and is not exposed on any eBay pages.  <br/><br/><b>Max length</b>: 250",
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
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Extended Holiday Returns Offered",
			"name": "extendedHolidayReturnsOffered",
			"type": "boolean",
			"default": true,
			"description": "<p class=\"tablenote\"><span  style=\"color: #dd1e31;\"><b>Important!</b></span> This field is deprecated, since eBay no longer supports extended holiday returns. Any value supplied in this field is neither read nor returned.</p> ",
			"routing": {
				"send": {
					"property": "extendedHolidayReturnsOffered",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "International Override",
			"name": "internationalOverride",
			"type": "json",
			"default": "{\n  \"returnPeriod\": {}\n}",
			"description": "This type defines the fields for a seller's international return policy. Sellers have the ability to set separate domestic and international return policies, but if an international return policy is not set, the same return policy settings specified for the domestic return policy are also used for returns for international buyers. ",
			"routing": {
				"send": {
					"property": "internationalOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplaceId",
			"type": "string",
			"default": "",
			"description": "The ID of the eBay marketplace to which this return business policy applies.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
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
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A seller-defined name for this return business policy. Names must be unique for policies assigned to the same marketplace. <br/><br/><b>Max length</b>: 64",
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
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Refund Method",
			"name": "refundMethod",
			"type": "string",
			"default": "",
			"description": "This value indicates the refund method that will be used by the seller for buyer returns.<p class=\"tablenote\"><span  style=\"color: #dd1e31;\"><b>Important!</b></span> If this field is not included in a return business policy, it will default to MONEY_BACK.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:RefundMethodEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "refundMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Restocking Fee Percentage",
			"name": "restockingFeePercentage",
			"type": "string",
			"default": "",
			"description": "<p class=\"tablenote\"><span  style=\"color: #dd1e31;\"><b>Important!</b></span> This field is deprecated, since eBay no longer allows sellers to charge a restocking fee for buyer remorse returns. If this field is included, it is ignored.</p>",
			"routing": {
				"send": {
					"property": "restockingFeePercentage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Instructions",
			"name": "returnInstructions",
			"type": "string",
			"default": "",
			"description": "This text-based field provides more details on seller-specified return instructions. <p class=\"tablenote\"><span  style=\"color: #dd1e31;\"><b>Important!</b></span> This field is no longer supported on many eBay marketplaces. To see if a marketplace and eBay category does support this field, call <a href=\"/api-docs/sell/metadata/resources/marketplace/methods/getReturnPolicies\">getReturnPolicies</a> method of the <b>Metadata API</b>. Then you will look for the <b>policyDescriptionEnabled</b> field with a value of <code>true</code> for the eBay category.</span></p><br/><b>Max length</b>: 5000 (8000 for DE)",
			"routing": {
				"send": {
					"property": "returnInstructions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Method",
			"name": "returnMethod",
			"type": "string",
			"default": "",
			"description": "This field can be used if the seller is willing and able to offer a replacement item as an alternative to 'Money Back'. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnMethodEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "returnMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Period",
			"name": "returnPeriod",
			"type": "json",
			"default": "{}",
			"description": "A type used to specify a period of time using a specified time-measurement unit. Payment, return, and fulfillment business policies all use this type to specify time windows.<br/><br/>Whenever a container that uses this type is used in a request, both of these fields are required. Similarly, whenever a container that uses this type is returned in a response, both of these fields are always returned.",
			"routing": {
				"send": {
					"property": "returnPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Shipping Cost Payer",
			"name": "returnShippingCostPayer",
			"type": "string",
			"default": "",
			"description": "This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>.  <br/><br/>Depending on the return policy and specifics of the return, either the buyer or the seller can be responsible for the return shipping costs. Note that the seller is always responsible for return shipping costs for SNAD-related issues.  <br/><br/>This field is conditionally required if <b>returnsAccepted</b> is set to <code>true</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnShippingCostPayerEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "returnShippingCostPayer",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Returns Accepted",
			"name": "returnsAccepted",
			"type": "boolean",
			"default": true,
			"description": "If set to <code>true</code>, the seller accepts returns. <p><span class=\"tablenote\"><strong>Note:</strong>Top-Rated sellers must accept item returns and the <b>handlingTime</b> should be set to zero days or one day for a listing to receive a Top-Rated Plus badge on the View Item or search result pages. For more information on eBay's Top-Rated seller program, see <a href=\"http://pages.ebay.com/help/sell/top-rated.html \">Becoming a Top Rated Seller and qualifying for Top Rated Plus benefits</a>.</span></p>",
			"routing": {
				"send": {
					"property": "returnsAccepted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Create Return Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /return_policy/get_by_policy_name",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Get Return Policy By Name"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplace_id",
			"required": true,
			"description": "This query parameter specifies the ID of the eBay marketplace of the policy you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum",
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
						"Return Policy"
					],
					"operation": [
						"Get Return Policy By Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "This query parameter specifies the seller-defined name of the return policy you want to retrieve.",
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
						"Return Policy"
					],
					"operation": [
						"Get Return Policy By Name"
					]
				}
			}
		},
		{
			"displayName": "DELETE /return_policy/{return_policy_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Delete Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Policy ID",
			"name": "return_policy_id",
			"required": true,
			"description": "This path parameter specifies the ID of the return policy you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Delete Return Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /return_policy/{return_policy_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Get Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Policy ID",
			"name": "return_policy_id",
			"required": true,
			"description": "This path parameter specifies the of the return policy you want to retrieve.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Get Return Policy"
					]
				}
			}
		},
		{
			"displayName": "PUT /return_policy/{return_policy_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Policy ID",
			"name": "return_policy_id",
			"required": true,
			"description": "This path parameter specifies the ID of the return policy you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Category Types",
			"name": "categoryTypes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "This container indicates which category group that the return policy applies to.<br/><br/><span class=\"tablenote\"><b>Note</b>: Return business policies are not applicable to motor vehicle listings, so the <b>categoryTypes.name</b> value must be set to <code>ALL_EXCLUDING_MOTORS_VEHICLES</code> for return business policies.</span>",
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
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A seller-defined description of the return business policy. This description is only for the seller's use, and is not exposed on any eBay pages.  <br/><br/><b>Max length</b>: 250",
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
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Extended Holiday Returns Offered",
			"name": "extendedHolidayReturnsOffered",
			"type": "boolean",
			"default": true,
			"description": "<p class=\"tablenote\"><span  style=\"color: #dd1e31;\"><b>Important!</b></span> This field is deprecated, since eBay no longer supports extended holiday returns. Any value supplied in this field is neither read nor returned.</p> ",
			"routing": {
				"send": {
					"property": "extendedHolidayReturnsOffered",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "International Override",
			"name": "internationalOverride",
			"type": "json",
			"default": "{\n  \"returnPeriod\": {}\n}",
			"description": "This type defines the fields for a seller's international return policy. Sellers have the ability to set separate domestic and international return policies, but if an international return policy is not set, the same return policy settings specified for the domestic return policy are also used for returns for international buyers. ",
			"routing": {
				"send": {
					"property": "internationalOverride",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Marketplace ID",
			"name": "marketplaceId",
			"type": "string",
			"default": "",
			"description": "The ID of the eBay marketplace to which this return business policy applies.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a>",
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
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A seller-defined name for this return business policy. Names must be unique for policies assigned to the same marketplace. <br/><br/><b>Max length</b>: 64",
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
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Refund Method",
			"name": "refundMethod",
			"type": "string",
			"default": "",
			"description": "This value indicates the refund method that will be used by the seller for buyer returns.<p class=\"tablenote\"><span  style=\"color: #dd1e31;\"><b>Important!</b></span> If this field is not included in a return business policy, it will default to MONEY_BACK.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:RefundMethodEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "refundMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Restocking Fee Percentage",
			"name": "restockingFeePercentage",
			"type": "string",
			"default": "",
			"description": "<p class=\"tablenote\"><span  style=\"color: #dd1e31;\"><b>Important!</b></span> This field is deprecated, since eBay no longer allows sellers to charge a restocking fee for buyer remorse returns. If this field is included, it is ignored.</p>",
			"routing": {
				"send": {
					"property": "restockingFeePercentage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Instructions",
			"name": "returnInstructions",
			"type": "string",
			"default": "",
			"description": "This text-based field provides more details on seller-specified return instructions. <p class=\"tablenote\"><span  style=\"color: #dd1e31;\"><b>Important!</b></span> This field is no longer supported on many eBay marketplaces. To see if a marketplace and eBay category does support this field, call <a href=\"/api-docs/sell/metadata/resources/marketplace/methods/getReturnPolicies\">getReturnPolicies</a> method of the <b>Metadata API</b>. Then you will look for the <b>policyDescriptionEnabled</b> field with a value of <code>true</code> for the eBay category.</span></p><br/><b>Max length</b>: 5000 (8000 for DE)",
			"routing": {
				"send": {
					"property": "returnInstructions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Method",
			"name": "returnMethod",
			"type": "string",
			"default": "",
			"description": "This field can be used if the seller is willing and able to offer a replacement item as an alternative to 'Money Back'. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnMethodEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "returnMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Period",
			"name": "returnPeriod",
			"type": "json",
			"default": "{}",
			"description": "A type used to specify a period of time using a specified time-measurement unit. Payment, return, and fulfillment business policies all use this type to specify time windows.<br/><br/>Whenever a container that uses this type is used in a request, both of these fields are required. Similarly, whenever a container that uses this type is returned in a response, both of these fields are always returned.",
			"routing": {
				"send": {
					"property": "returnPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Return Shipping Cost Payer",
			"name": "returnShippingCostPayer",
			"type": "string",
			"default": "",
			"description": "This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>.  <br/><br/>Depending on the return policy and specifics of the return, either the buyer or the seller can be responsible for the return shipping costs. Note that the seller is always responsible for return shipping costs for SNAD-related issues.  <br/><br/>This field is conditionally required if <b>returnsAccepted</b> is set to <code>true</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnShippingCostPayerEnum'>eBay API documentation</a>",
			"routing": {
				"send": {
					"property": "returnShippingCostPayer",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
		{
			"displayName": "Returns Accepted",
			"name": "returnsAccepted",
			"type": "boolean",
			"default": true,
			"description": "If set to <code>true</code>, the seller accepts returns. <p><span class=\"tablenote\"><strong>Note:</strong>Top-Rated sellers must accept item returns and the <b>handlingTime</b> should be set to zero days or one day for a listing to receive a Top-Rated Plus badge on the View Item or search result pages. For more information on eBay's Top-Rated seller program, see <a href=\"http://pages.ebay.com/help/sell/top-rated.html \">Becoming a Top Rated Seller and qualifying for Top Rated Plus benefits</a>.</span></p>",
			"routing": {
				"send": {
					"property": "returnsAccepted",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Return Policy"
					],
					"operation": [
						"Update Return Policy"
					]
				}
			}
		},
];
