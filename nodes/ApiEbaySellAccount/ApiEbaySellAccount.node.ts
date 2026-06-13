import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { advertisingEligibilityDescription } from './resources/advertising-eligibility';
import { customPolicyDescription } from './resources/custom-policy';
import { fulfillmentPolicyDescription } from './resources/fulfillment-policy';
import { kycDescription } from './resources/kyc';
import { paymentPolicyDescription } from './resources/payment-policy';
import { paymentsProgramDescription } from './resources/payments-program';
import { onboardingDescription } from './resources/onboarding';
import { privilegeDescription } from './resources/privilege';
import { programDescription } from './resources/program';
import { rateTableDescription } from './resources/rate-table';
import { returnPolicyDescription } from './resources/return-policy';
import { salesTaxDescription } from './resources/sales-tax';
import { subscriptionDescription } from './resources/subscription';

export class ApiEbaySellAccount implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'API Ebay Sell Account',
                name: 'N8nDevApiEbaySellAccount',
                icon: { light: 'file:./api-ebay-sell-account.svg', dark: 'file:./api-ebay-sell-account.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Account API configures eBay seller accounts, policies, and opt-in/out settings.',
                defaults: { name: 'API Ebay Sell Account' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApiEbaySellAccountApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Advertising Eligibility",
					"value": "Advertising Eligibility",
					"description": ""
				},
				{
					"name": "Custom Policy",
					"value": "Custom Policy",
					"description": ""
				},
				{
					"name": "Fulfillment Policy",
					"value": "Fulfillment Policy",
					"description": ""
				},
				{
					"name": "Kyc",
					"value": "Kyc",
					"description": ""
				},
				{
					"name": "Payment Policy",
					"value": "Payment Policy",
					"description": ""
				},
				{
					"name": "Payments Program",
					"value": "Payments Program",
					"description": ""
				},
				{
					"name": "Onboarding",
					"value": "Onboarding",
					"description": ""
				},
				{
					"name": "Privilege",
					"value": "Privilege",
					"description": ""
				},
				{
					"name": "Program",
					"value": "Program",
					"description": ""
				},
				{
					"name": "Rate Table",
					"value": "Rate Table",
					"description": ""
				},
				{
					"name": "Return Policy",
					"value": "Return Policy",
					"description": ""
				},
				{
					"name": "Sales Tax",
					"value": "Sales Tax",
					"description": ""
				},
				{
					"name": "Subscription",
					"value": "Subscription",
					"description": ""
				}
			],
			"default": ""
		},
		...advertisingEligibilityDescription,
		...customPolicyDescription,
		...fulfillmentPolicyDescription,
		...kycDescription,
		...paymentPolicyDescription,
		...paymentsProgramDescription,
		...onboardingDescription,
		...privilegeDescription,
		...programDescription,
		...rateTableDescription,
		...returnPolicyDescription,
		...salesTaxDescription,
		...subscriptionDescription
                ],
        };
}
