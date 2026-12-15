import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignTechnician {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assigned: {
      displayName: 'Assigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    technicianName: {
      displayName: 'TechnicianName';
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
   * Assign a licensed repair technician to a work order with a scheduled time window.
   */
  export interface Params {
    readonly assigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly technicianName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a licensed repair technician to a work order with a scheduled time window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignTechnician.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignTechnician.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a licensed repair technician to a work order with a scheduled time window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [assigned]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"string">} technicianName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignTechnician extends ActionDefinition<assignTechnician.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignTechnician';
    description: 'Assign a licensed repair technician to a work order with a scheduled time window.';
    displayName: 'Assign Technician';
    modifiedEntities: {
      TechnicianSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: assignTechnician.ParamsDefinition;
    rid: 'ri.action.assign-technician';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-technician';

    signatures: assignTechnician.Signatures;
  };
  apiName: 'assignTechnician';
  type: 'action';
  unsanitizedApiName: 'assign-technician';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignTechnician: assignTechnician = {
  apiName: 'assignTechnician',
  type: 'action',
  unsanitizedApiName: 'assign-technician',
  osdkMetadata: $osdkMetadata,
};
