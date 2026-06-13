import type { INodeProperties } from 'n8n-workflow';

export const salesTaxDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					]
				}
			},
			"options": [
				{
					"name": "Get Sales Taxes",
					"value": "Get Sales Taxes",
					"action": "Get Sales Taxes",
					"description": "Use this call to retrieve all sales tax table entries that the seller has defined for a specific country. All four response fields will be returned for each tax jurisdiction that matches the search criteria. <br/><br/><span class=\"tablenote\"><b>Important!</b> In most US states and territories, eBay now 'collects and remits' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sales_tax"
						}
					}
				},
				{
					"name": "Delete Sales Tax",
					"value": "Delete Sales Tax",
					"action": "Delete Sales Tax",
					"description": "This call deletes a sales tax table entry for a jurisdiction. Specify the jurisdiction to delete using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/sales_tax/{{$parameter[\"countryCode\"]}}/{{$parameter[\"jurisdictionId\"]}}"
						}
					}
				},
				{
					"name": "Get Sales Tax",
					"value": "Get Sales Tax",
					"action": "Get Sales Tax",
					"description": "This call gets the current sales tax table entry for a specific tax jurisdiction. Specify the jurisdiction to retrieve using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters. All four response fields will be returned if a sales tax entry exists for the tax jurisdiction. Otherwise, the response will be returned as empty.<br/><br/><span class=\"tablenote\"><b>Important!</b> In most US states and territories, eBay now 'collects and remits' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sales_tax/{{$parameter[\"countryCode\"]}}/{{$parameter[\"jurisdictionId\"]}}"
						}
					}
				},
				{
					"name": "Create Or Replace Sales Tax",
					"value": "Create Or Replace Sales Tax",
					"action": "Create Or Replace Sales Tax",
					"description": "This method creates or updates a sales tax table entry for a jurisdiction. Specify the tax table entry you want to configure using the two path parameters: <b>countryCode</b> and <b>jurisdictionId</b>.  <br/><br/>A tax table entry for a jurisdiction is comprised of two fields: one for the jurisdiction's sales-tax rate and another that's a boolean value indicating whether or not shipping and handling are taxed in the jurisdiction.  <br/><br/>You can set up <i>tax tables</i> for countries that support different <i>tax jurisdictions</i>. Currently, only Canada, India, and the US support separate tax jurisdictions. If you sell into any of these countries, you can set up tax tables for any of the country's jurisdictions. Retrieve valid jurisdiction IDs using <b>getSalesTaxJurisdictions</b> in the Metadata API.  <br/><br/>For details on using this call, see <a href=\"/api-docs/sell/static/seller-accounts/tax-tables.html\">Establishing sales-tax tables</a>. <br/><br/><span class=\"tablenote\"><b>Important!</b> In the US, eBay now 'collects and remits' sales tax for every US state except for Missouri (and a few US territories), so sellers can no longer configure sales tax rates for any states except Missouri. With eBay 'collect and remit', eBay calculates the sales tax, collects the sales tax from the buyer, and remits the sales tax to the tax authorities at the buyer's location.</span>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/sales_tax/{{$parameter[\"countryCode\"]}}/{{$parameter[\"jurisdictionId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sales_tax",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Get Sales Taxes"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "country_code",
			"required": true,
			"description": "This path parameter specifies the two-letter <a href=\"https://www.iso.org/iso-3166-country-codes.html \" title=\"https://www.iso.org \" target=\"_blank\">ISO 3166</a> code for the country whose tax table you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:CountryCodeEnum",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Get Sales Taxes"
					]
				}
			}
		},
		{
			"displayName": "DELETE /sales_tax/{countryCode}/{jurisdictionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Delete Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "countryCode",
			"required": true,
			"description": "This path parameter specifies the two-letter <a href=\"https://www.iso.org/iso-3166-country-codes.html \" title=\"https://www.iso.org \" target=\"_blank\">ISO 3166</a> code for the country whose sales tax table entry you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Delete Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "Jurisdiction ID",
			"name": "jurisdictionId",
			"required": true,
			"description": "This path parameter specifies the ID of the sales tax jurisdiction whose table entry you want to delete. Retrieve valid jurisdiction IDs using <b>getSalesTaxJurisdictions</b> in the Metadata API.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Delete Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "GET /sales_tax/{countryCode}/{jurisdictionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Get Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "countryCode",
			"required": true,
			"description": "This path parameter specifies the two-letter <a href=\"https://www.iso.org/iso-3166-country-codes.html \" title=\"https://www.iso.org \" target=\"_blank\">ISO 3166</a> code for the country whose sales tax table you want to retrieve.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Get Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "Jurisdiction ID",
			"name": "jurisdictionId",
			"required": true,
			"description": "This path parameter specifies the ID of the sales tax jurisdiction for the tax table entry you want to retrieve. Retrieve valid jurisdiction IDs using <b>getSalesTaxJurisdictions</b> in the Metadata API.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Get Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "PUT /sales_tax/{countryCode}/{jurisdictionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Create Or Replace Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "countryCode",
			"required": true,
			"description": "This path parameter specifies the two-letter <a href=\"https://www.iso.org/iso-3166-country-codes.html \" title=\"https://www.iso.org \" target=\"_blank\">ISO 3166</a> code for the country for which you want to create a sales tax table entry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Create Or Replace Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "Jurisdiction ID",
			"name": "jurisdictionId",
			"required": true,
			"description": "This path parameter specifies the ID of the tax jurisdiction for the table entry you want to create. Retrieve valid jurisdiction IDs using <b>getSalesTaxJurisdictions</b> in the Metadata API.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Create Or Replace Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "Sales Tax Percentage",
			"name": "salesTaxPercentage",
			"type": "string",
			"default": "",
			"description": "This field is used to set the sales tax rate for the tax jurisdiction set in the call URI. When applicable to an order, this sales tax rate will be applied to sales price. The <b>shippingAndHandlingTaxed</b> value will indicate whether or not sales tax is also applied to shipping and handling charges<br><br>Although it is a string, a percentage value is set here, such as <code>7.75</code>.",
			"routing": {
				"send": {
					"property": "salesTaxPercentage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Create Or Replace Sales Tax"
					]
				}
			}
		},
		{
			"displayName": "Shipping And Handling Taxed",
			"name": "shippingAndHandlingTaxed",
			"type": "boolean",
			"default": true,
			"description": "This field is set to <code>true</code> if the seller wishes to apply sales tax to shipping and handling charges, and not just the total sales price of the order. Otherwise, this field's value should be set to <code>false</code>.",
			"routing": {
				"send": {
					"property": "shippingAndHandlingTaxed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sales Tax"
					],
					"operation": [
						"Create Or Replace Sales Tax"
					]
				}
			}
		},
];
