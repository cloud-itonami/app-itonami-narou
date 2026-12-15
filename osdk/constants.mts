export const REPO_FULL_NAME = "cloud-itonami/app-itonami-narou" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-narou-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.narounovelmangageneration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNarou" as const;
export const ONTOLOGY_DISPLAY_NAME = "Narou Web Fiction Generation Platform" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the narou platform that orchestrates AI-driven web novel and manga generation workflows using Matrix protocol, BPMN2, and DID-based author personas." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/narou-novel-manga-generation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Work": "entityId",
  "Chapter": "entityId",
  "AuthorPersona": "entityId",
  "GenerationWorkflow": "entityId",
  "AuditRecord": "entityId",
  "ContentBundle": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-chapter": {
    "objectType": "Chapter",
    "primaryKey": "entityId"
  },
  "publish-chapter": {
    "objectType": "Chapter",
    "primaryKey": "entityId"
  },
  "run-audit-cron": {
    "objectType": "AuditRecord",
    "primaryKey": "entityId"
  },
  "activate-author-persona": {
    "objectType": "AuthorPersona",
    "primaryKey": "entityId"
  },
  "start-generation-workflow": {
    "objectType": "GenerationWorkflow",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
