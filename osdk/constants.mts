export const REPO_FULL_NAME = "cloud-itonami/app-itonami-narou" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-narou-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.narougenerationplatform" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNarou" as const;
export const ONTOLOGY_DISPLAY_NAME = "Narou Web Fiction Generation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the narou web novel and manga auto-generation platform, governing works, chapters, author personas, generation workflows, content bundles, and audit records through a BPMN-driven AI pipel" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "narouGenerationPlatformToRepositoryAnchor",
    "fromObject": "Work",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "narouGenerationPlatformToCanonicalParent",
    "fromObject": "Work",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/narou-generation-platform-osdk/1" as const;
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
  "ContentBundle": "entityId",
  "AuditRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-author-persona": {
    "objectType": "AuthorPersona",
    "primaryKey": "entityId"
  },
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
  "start-generation-workflow": {
    "objectType": "GenerationWorkflow",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
