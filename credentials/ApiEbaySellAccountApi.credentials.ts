import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApiEbaySellAccountApi implements ICredentialType {
        name = 'N8nDevApiEbaySellAccountApi';

        displayName = 'API Ebay Sell Account API';

        icon: Icon = { light: 'file:../nodes/ApiEbaySellAccount/api-ebay-sell-account.svg', dark: 'file:../nodes/ApiEbaySellAccount/api-ebay-sell-account.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.ebay.com/sell/account/v1',
                        description: 'The base URL of your API Ebay Sell Account API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
