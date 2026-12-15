import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSafetyInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arcFlashRisk: {
      displayName: 'ArcFlashRisk';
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
    hazardsIdentified: {
      displayName: 'HazardsIdentified';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    residualVoltagePresent: {
      displayName: 'ResidualVoltagePresent';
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
   * Record a safety inspection for equipment, flagging arc-flash hazards, residual voltage, and compliance status.
   */
  export interface Params {
    readonly arcFlashRisk?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardsIdentified: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly residualVoltagePresent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a safety inspection for equipment, flagging arc-flash hazards, residual voltage, and compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSafetyInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSafetyInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a safety inspection for equipment, flagging arc-flash hazards, residual voltage, and compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [arcFlashRisk]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardsIdentified
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"boolean">} [residualVoltagePresent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSafetyInspection extends ActionDefinition<submitSafetyInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSafetyInspection';
    description: 'Record a safety inspection for equipment, flagging arc-flash hazards, residual voltage, and compliance status.';
    displayName: 'Submit Safety Inspection';
    modifiedEntities: {
      SafetyInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSafetyInspection.ParamsDefinition;
    rid: 'ri.action.submit-safety-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-safety-inspection';

    signatures: submitSafetyInspection.Signatures;
  };
  apiName: 'submitSafetyInspection';
  type: 'action';
  unsanitizedApiName: 'submit-safety-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSafetyInspection: submitSafetyInspection = {
  apiName: 'submitSafetyInspection',
  type: 'action',
  unsanitizedApiName: 'submit-safety-inspection',
  osdkMetadata: $osdkMetadata,
};
