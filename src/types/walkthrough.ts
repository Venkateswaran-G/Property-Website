export type WalkthroughDirection = 'left' | 'right' | 'straight' | 'back';

export interface WalkthroughNode {
  nodeId: string;
  propertyId: string;
  floorId: string;
  floorLabel: string;
  roomId: string;
  displayName: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  cameraPan?: 'pan-left' | 'pan-right' | 'dolly-in' | 'dolly-out';
}

export interface WalkthroughEdge {
  sourceNodeId: string;
  destinationNodeId: string;
  direction: WalkthroughDirection;
  buttonLabel: string;
}

export interface WalkthroughGraph {
  propertyId: string;
  propertyName: string;
  initialNodeId: string;
  nodes: WalkthroughNode[];
  edges: WalkthroughEdge[];
}
