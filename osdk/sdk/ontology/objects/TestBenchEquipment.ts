import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TestBenchEquipment {
  export type PropertyKeys =
    | 'batchId'
    | 'benchId'
    | 'benchName'
    | 'calibrationStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastCalibratedAt'
    | 'requiresHydraulicCheck'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly testBench: $SingleLinkAccessor<ProductionBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BenchId'
     */
    readonly benchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BenchName'
     */
    readonly benchName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CalibrationStatus'
     */
    readonly calibrationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibratedAt'
     */
    readonly lastCalibratedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHydraulicCheck'
     */
    readonly requiresHydraulicCheck: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TestBenchEquipment, TestBenchEquipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestBenchEquipment.Props = keyof TestBenchEquipment.Props,
  > = $Osdk.Instance<TestBenchEquipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestBenchEquipment.Props = keyof TestBenchEquipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TestBenchEquipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TestBenchEquipment';
  primaryKeyApiName: 'benchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TestBenchEquipment.ObjectSet;
    props: TestBenchEquipment.Props;
    linksType: TestBenchEquipment.Links;
    strictProps: TestBenchEquipment.StrictProps;
    requiredProps: 'benchId';
    apiName: 'TestBenchEquipment';
    description: 'A test bench used to validate assembled machinery before shipment, including hydraulic and mechanical safety checks.';
    displayName: 'Test Bench Equipment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      testBench: $ObjectMetadata.Link<ProductionBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'benchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BenchId'
       */
      benchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BenchName'
       */
      benchName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CalibrationStatus'
       */
      calibrationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibratedAt'
       */
      lastCalibratedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHydraulicCheck'
       */
      requiresHydraulicCheck: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TestBenchEquipment';
    status: 'ACTIVE';
    titleProperty: 'benchId';
    type: 'object';
    visibility: undefined;
  };
}

export const TestBenchEquipment = {
  type: 'object',
  apiName: 'TestBenchEquipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'benchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TestBenchEquipment',
  },
} satisfies TestBenchEquipment & { internalDoNotUseMetadata: { rid: string } } as TestBenchEquipment;
