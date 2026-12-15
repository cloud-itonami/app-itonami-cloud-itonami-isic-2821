import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateTestBench {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    benchId: {
      displayName: 'BenchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    benchName: {
      displayName: 'BenchName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    calibrationStatus: {
      displayName: 'CalibrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCalibratedAt: {
      displayName: 'LastCalibratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresHydraulicCheck: {
      displayName: 'RequiresHydraulicCheck';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update the calibration status of a test bench and record the calibration timestamp.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly benchId: ActionParam.PrimitiveType<'string'>;

    readonly benchName: ActionParam.PrimitiveType<'string'>;

    readonly calibrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCalibratedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresHydraulicCheck?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the calibration status of a test bench and record the calibration timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateTestBench.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateTestBench.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the calibration status of a test bench and record the calibration timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} benchId
 * @param {ActionParam.PrimitiveType<"string">} benchName
 * @param {ActionParam.PrimitiveType<"string">} calibrationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibratedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHydraulicCheck]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateTestBench extends ActionDefinition<calibrateTestBench.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateTestBench';
    description: 'Update the calibration status of a test bench and record the calibration timestamp.';
    displayName: 'Calibrate Test Bench';
    modifiedEntities: {
      TestBenchEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateTestBench.ParamsDefinition;
    rid: 'ri.action.calibrate-test-bench';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-test-bench';

    signatures: calibrateTestBench.Signatures;
  };
  apiName: 'calibrateTestBench';
  type: 'action';
  unsanitizedApiName: 'calibrate-test-bench';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateTestBench: calibrateTestBench = {
  apiName: 'calibrateTestBench',
  type: 'action',
  unsanitizedApiName: 'calibrate-test-bench',
  osdkMetadata: $osdkMetadata,
};
