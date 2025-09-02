import { IExecuteFunctions } from 'n8n-core';

import {
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeOperationError,
} from 'n8n-workflow';

import { rackspaceApiRequest } from './GenericFunctions';

export class Rackspace implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Rackspace',
		name: 'rackspace',
		// eslint-disable-next-line n8n-nodes-base/node-class-description-icon-not-svg
		icon: 'file:rackspace.png',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with Rackspace Cloud services',
		defaults: {
			name: 'Rackspace',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'rackspaceApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Cloud Server',
						value: 'cloudServer',
						description: 'Manage cloud servers',
					},
					{
						name: 'Cloud Database',
						value: 'cloudDatabase',
						description: 'Manage cloud databases',
					},
					{
						name: 'Cloud Files',
						value: 'cloudFiles',
						description: 'Manage cloud file storage',
					},
				],
				default: 'cloudServer',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['cloudServer'],
					},
				},
				options: [
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new server',
						action: 'Create a server',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a server',
						action: 'Delete a server',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get server information',
						action: 'Get a server',
					},
					{
						name: 'Get All',
						value: 'getAll',
						description: 'Get all servers',
						action: 'Get all servers',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update server properties',
						action: 'Update a server',
					},
				],
				default: 'get',
			},
			{
				displayName: 'Server ID',
				name: 'serverId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['cloudServer'],
						operation: ['get', 'delete', 'update'],
					},
				},
				default: '',
				placeholder: '12345678-1234-1234-1234-123456789012',
				description: 'The ID of the server',
			},
			{
				displayName: 'Server Name',
				name: 'serverName',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['cloudServer'],
						operation: ['create'],
					},
				},
				default: '',
				placeholder: 'my-server',
				description: 'Name for the new server',
			},
			{
				displayName: 'Image ID',
				name: 'imageId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['cloudServer'],
						operation: ['create'],
					},
				},
				default: '',
				placeholder: 'ubuntu-20.04-lts',
				description: 'Image ID or name for the server',
			},
			{
				displayName: 'Flavor ID',
				name: 'flavorId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['cloudServer'],
						operation: ['create'],
					},
				},
				default: 'general1-1',
				placeholder: 'general1-1',
				description: 'Flavor ID for the server size',
			},
			{
				displayName: 'Return All',
				name: 'returnAll',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['cloudServer'],
						operation: ['getAll'],
					},
				},
				default: false,
				description: 'Whether to return all results or only up to a given limit',
			},
			{
				displayName: 'Limit',
				name: 'limit',
				type: 'number',
				displayOptions: {
					show: {
						resource: ['cloudServer'],
						operation: ['getAll'],
						returnAll: [false],
					},
				},
				typeOptions: {
					minValue: 1,
				},
				default: 100,
				description: 'Max number of results to return',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		const resource = this.getNodeParameter('resource', 0);
		const operation = this.getNodeParameter('operation', 0);

		for (let i = 0; i < items.length; i++) {
			try {
				if (resource === 'cloudServer') {
					if (operation === 'create') {
						const serverName = this.getNodeParameter('serverName', i) as string;
						const imageId = this.getNodeParameter('imageId', i) as string;
						const flavorId = this.getNodeParameter('flavorId', i) as string;

						const body = {
							server: {
								name: serverName,
								imageRef: imageId,
								flavorRef: flavorId,
							},
						};

						const response = await rackspaceApiRequest.call(this, 'POST', '/servers', body);
						returnData.push({
							json: response.server,
							pairedItem: { item: i },
						});
					} else if (operation === 'get') {
						const serverId = this.getNodeParameter('serverId', i) as string;
						const response = await rackspaceApiRequest.call(this, 'GET', `/servers/${serverId}`);
						returnData.push({
							json: response.server,
							pairedItem: { item: i },
						});
					} else if (operation === 'getAll') {
						const returnAll = this.getNodeParameter('returnAll', i);
						let responseData;

						if (returnAll) {
							responseData = await rackspaceApiRequest.call(this, 'GET', '/servers/detail');
						} else {
							const limit = this.getNodeParameter('limit', i);
							responseData = await rackspaceApiRequest.call(
								this,
								'GET',
								`/servers/detail?limit=${limit}`,
							);
						}

						returnData.push(...responseData.servers.map((server: any, index: number) => ({
							json: server,
							pairedItem: { item: i },
						})));
					} else if (operation === 'delete') {
						const serverId = this.getNodeParameter('serverId', i) as string;
						await rackspaceApiRequest.call(this, 'DELETE', `/servers/${serverId}`);
						returnData.push({
							json: { success: true, serverId },
							pairedItem: { item: i },
						});
					} else if (operation === 'update') {
						const serverId = this.getNodeParameter('serverId', i) as string;
						// Add update logic here when needed
						throw new NodeOperationError(
							this.getNode(),
							`The operation "${operation}" is not implemented yet`,
							{ itemIndex: i },
						);
					}
				}
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: error.message },
						pairedItem: { item: i },
					});
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}