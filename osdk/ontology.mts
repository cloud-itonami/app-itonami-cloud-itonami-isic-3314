import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3314 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRepairWorkOrder = defineObject({
  apiName: "RepairWorkOrder",
  displayName: "Repair Work Order",
  pluralDisplayName: "Repair Work Orders",
  description: "A work order tracking the lifecycle of an electrical equipment repair job from intake through completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderId: str(),
    status: str(),
    priority: str(),
    estimatedHours: dbl(),
    actualHours: dbl(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentIntake = defineObject({
  apiName: "EquipmentIntake",
  displayName: "Equipment Intake Record",
  pluralDisplayName: "Equipment Intake Records",
  description: "Record of electrical equipment received at the repair shop including type, condition, and customer information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intakeId: str(),
    equipmentType: str(),
    manufacturer: str(),
    modelNumber: str(),
    voltageRating: int(),
    initialCondition: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyInspection = defineObject({
  apiName: "SafetyInspection",
  displayName: "Safety Inspection",
  pluralDisplayName: "Safety Inspections",
  description: "Safety inspection record for electrical equipment covering arc-flash hazards, stored voltage, and compliance checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionId: str(),
    inspectionType: str(),
    hazardsIdentified: str(),
    arcFlashRisk: bool(),
    residualVoltagePresent: bool(),
    inspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnicianSchedule = defineObject({
  apiName: "TechnicianSchedule",
  displayName: "Technician Schedule",
  pluralDisplayName: "Technician Schedules",
  description: "Scheduling record assigning a licensed repair technician to a work order with time allocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleId: str(),
    technicianName: str(),
    licenseNumber: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    assigned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLogEntry = defineObject({
  apiName: "AuditLogEntry",
  displayName: "Audit Log Entry",
  pluralDisplayName: "Audit Log Entrys",
  description: "Immutable audit record of governance decisions, proposals, and operational events in the repair shop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    eventType: str(),
    actorId: str(),
    governorDecision: str(),
    legalBasis: str(),
    timestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairAdvisorProposal = defineObject({
  apiName: "RepairAdvisorProposal",
  displayName: "Repair Advisor Proposal",
  pluralDisplayName: "Repair Advisor Proposals",
  description: "LLM-generated proposal for repair actions, scheduling, or safety flags that requires governor and human gate approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    proposalType: str(),
    confidence: dbl(),
    governorStatus: str(),
    humanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkOrderHasIntake = defineLink({
  apiName: "workOrderHasIntake",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentIntake,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeHasInspection = defineLink({
  apiName: "intakeHasInspection",
  one: {
    object: objEquipmentIntake,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyInspection,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkOrderAssignedTo = defineLink({
  apiName: "workOrderAssignedTo",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "scheduleRecords",
      displayName: "scheduleRecords",
      pluralDisplayName: "scheduleRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnicianSchedule,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalTriggersAudit = defineLink({
  apiName: "proposalTriggersAudit",
  one: {
    object: objRepairAdvisorProposal,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLogEntry,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionLinkedToProposal = defineLink({
  apiName: "inspectionLinkedToProposal",
  one: {
    object: objSafetyInspection,
    metadata: {
      apiName: "relatedProposals",
      displayName: "relatedProposals",
      pluralDisplayName: "relatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairAdvisorProposal,
    metadata: {
      apiName: "inspection",
      displayName: "inspection",
      pluralDisplayName: "inspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateRepairWorkOrder = defineCreateObjectAction({
  objectType: objRepairWorkOrder,
  apiName: "create-repair-work-order",
  displayName: "Create Repair Work Order",
  description: "Create a new repair work order for an electrical equipment repair job, linking it to an equipment intake record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderId: reqStr(),
    status: reqStr(),
    priority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSafetyInspection = defineCreateObjectAction({
  objectType: objSafetyInspection,
  apiName: "submit-safety-inspection",
  displayName: "Submit Safety Inspection",
  description: "Record a safety inspection for equipment, flagging arc-flash hazards, residual voltage, and compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionId: reqStr(),
    inspectionType: reqStr(),
    hazardsIdentified: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignTechnician = defineCreateObjectAction({
  objectType: objTechnicianSchedule,
  apiName: "assign-technician",
  displayName: "Assign Technician",
  description: "Assign a licensed repair technician to a work order with a scheduled time window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleId: reqStr(),
    technicianName: reqStr(),
    licenseNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisorProposal = defineCreateObjectAction({
  objectType: objRepairAdvisorProposal,
  apiName: "generate-advisor-proposal",
  displayName: "Generate Advisor Proposal",
  description: "Generate an LLM proposal for repair actions or safety flags that requires governor and human gate approval before execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    proposalType: reqStr(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogGovernanceDecision = defineCreateObjectAction({
  objectType: objAuditLogEntry,
  apiName: "log-governance-decision",
  displayName: "Log Governance Decision",
  description: "Record an immutable audit entry for a governor decision, approval, rejection, or unresolved-concern flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
