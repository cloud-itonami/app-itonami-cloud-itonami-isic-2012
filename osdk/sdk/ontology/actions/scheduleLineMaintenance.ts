import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleLineMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hazardClassification: {
      displayName: 'HazardClassification';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastMaintenanceDate: {
      displayName: 'LastMaintenanceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    lineName: {
      displayName: 'LineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nextScheduledMaintenance: {
      displayName: 'NextScheduledMaintenance';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Sets or updates the next scheduled maintenance date for a synthesis or granulation line.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardClassification?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastMaintenanceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly lineName: ActionParam.PrimitiveType<'string'>;

    readonly nextScheduledMaintenance?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationalStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets or updates the next scheduled maintenance date for a synthesis or granulation line.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleLineMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleLineMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets or updates the next scheduled maintenance date for a synthesis or granulation line.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hazardClassification]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceDate
 * @param {ActionParam.PrimitiveType<"string">} lineName
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextScheduledMaintenance]
 * @param {ActionParam.PrimitiveType<"string">} operationalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleLineMaintenance extends ActionDefinition<scheduleLineMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleLineMaintenance';
    description: 'Sets or updates the next scheduled maintenance date for a synthesis or granulation line.';
    displayName: 'Schedule Line Maintenance';
    modifiedEntities: {
      SynthesisLine: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleLineMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-line-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-line-maintenance';

    signatures: scheduleLineMaintenance.Signatures;
  };
  apiName: 'scheduleLineMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-line-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleLineMaintenance: scheduleLineMaintenance = {
  apiName: 'scheduleLineMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-line-maintenance',
  osdkMetadata: $osdkMetadata,
};
