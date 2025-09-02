import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class RackspaceApi implements ICredentialType {
	name = 'rackspaceApi';
	displayName = 'Rackspace API';
	documentationUrl = 'https://docs.rackspace.com/';
	properties: INodeProperties[] = [
		{
			displayName: 'Username',
			name: 'username',
			type: 'string',
			default: '',
			placeholder: 'your-username',
			required: true,
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			placeholder: 'your-api-key',
			required: true,
		},
		{
			displayName: 'Region',
			name: 'region',
			type: 'options',
			options: [
				{ name: 'Dallas (DFW)', value: 'DFW' },
				{ name: 'Chicago (ORD)', value: 'ORD' },
				{ name: 'Northern Virginia (IAD)', value: 'IAD' },
				{ name: 'London (LON)', value: 'LON' },
				{ name: 'Sydney (SYD)', value: 'SYD' },
				{ name: 'Hong Kong (HKG)', value: 'HKG' },
			],
			default: 'DFW',
			required: true,
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-Auth-User': '={{$credentials.username}}',
				'X-Auth-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://identity.api.rackspacecloud.com',
			url: '/v2.0/tokens',
			method: 'POST',
			body: {
				auth: {
					'RAX-KSKEY:apiKeyCredentials': {
						username: '={{$credentials.username}}',
						apiKey: '={{$credentials.apiKey}}',
					},
				},
			},
		},
	};
}