
export interface SchemaResult {
  json: any;
  description: string;
  metadata: {
    schemaType: string;
    nodeCount: number;
    depth: number;
  };
}

export type ConversionMode = 'schema-to-json' | 'json-to-schema' | 'sample-data';

export interface TreeDataNode {
  name: string;
  children?: TreeDataNode[];
  value?: any;
  type?: string;
}
