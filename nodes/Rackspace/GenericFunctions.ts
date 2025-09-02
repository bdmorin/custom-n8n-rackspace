import { IExecuteFunctions, ILoadOptionsFunctions } from 'n8n-core';

import {
	IDataObject,
	IHttpRequestMethods,
	IRequestOptions,
	NodeApiError,
} from 'n8n-workflow';

export async function rackspaceApiRequest(
	this: IExecuteFunctions | ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	endpoint: string,
	body: any = {},
	qs: IDataObject = {},
): Promise<any> {
	const credentials = await this.getCredentials('rackspaceApi');

	// First, authenticate to get a token and service catalog
	const authBody = {
		auth: {
			'RAX-KSKEY:apiKeyCredentials': {
				username: credentials.username,
				apiKey: credentials.apiKey,
			},
		},
	};

	const authOptions: IRequestOptions = {
		method: 'POST',
		body: authBody,
		uri: 'https://identity.api.rackspacecloud.com/v2.0/tokens',
		json: true,
	};

	let authResponse;
	try {
		authResponse = await this.helpers.request!(authOptions);
	} catch (error) {
		throw new NodeApiError(this.getNode(), error);
	}

	const token = authResponse.access.token.id;
	const serviceCatalog = authResponse.access.serviceCatalog;

	// Find the compute service endpoint for the specified region
	const computeService = serviceCatalog.find((service: any) => 
		service.type === 'compute' || service.name === 'cloudServersOpenStack'
	);

	if (!computeService) {
		throw new NodeApiError(this.getNode(), new Error('Compute service not found in service catalog'));
	}

	const regionEndpoint = computeService.endpoints.find((ep: any) => 
		ep.region === credentials.region
	);

	if (!regionEndpoint) {
		throw new NodeApiError(this.getNode(), new Error(`Endpoint for region ${credentials.region} not found`));
	}

	const baseURL = regionEndpoint.publicURL;

	const options: IRequestOptions = {
		method,
		body,
		qs,
		uri: `${baseURL}${endpoint}`,
		headers: {
			'X-Auth-Token': token,
			'Content-Type': 'application/json',
		},
		json: true,
	};

	try {
		return await this.helpers.request!(options);
	} catch (error) {
		throw new NodeApiError(this.getNode(), error);
	}
}

export async function rackspaceApiRequestAllItems(
	this: IExecuteFunctions | ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	endpoint: string,
	body: any = {},
	query: IDataObject = {},
): Promise<any> {
	const returnData: IDataObject[] = [];
	let responseData;

	query.limit = 100;
	query.offset = 0;

	do {
		responseData = await rackspaceApiRequest.call(this, method, endpoint, body, query);
		returnData.push.apply(returnData, responseData.servers || responseData.databases || responseData);
		query.offset = (query.offset as number) + (query.limit as number);
	} while (responseData.servers?.length === query.limit || responseData.databases?.length === query.limit);

	return returnData;
}