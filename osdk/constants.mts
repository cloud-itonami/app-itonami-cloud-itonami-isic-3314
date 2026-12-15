export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3314" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.electricalequipmentrepairops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3314" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electrical Equipment Repair Shop Operations" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.5 3314 repair-shop operations covering work orders, equipment intake, safety inspections, technician scheduling, and audit logging for motors, generators, trans" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/electrical-equipment-repair-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairWorkOrder": "entityId",
  "EquipmentIntake": "entityId",
  "SafetyInspection": "entityId",
  "TechnicianSchedule": "entityId",
  "AuditLogEntry": "entityId",
  "RepairAdvisorProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-repair-work-order": {
    "objectType": "RepairWorkOrder",
    "primaryKey": "entityId"
  },
  "submit-safety-inspection": {
    "objectType": "SafetyInspection",
    "primaryKey": "entityId"
  },
  "assign-technician": {
    "objectType": "TechnicianSchedule",
    "primaryKey": "entityId"
  },
  "generate-advisor-proposal": {
    "objectType": "RepairAdvisorProposal",
    "primaryKey": "entityId"
  },
  "log-governance-decision": {
    "objectType": "AuditLogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
