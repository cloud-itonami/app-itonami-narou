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
  description: "Common governed interface for cloud-itonami/app-itonami-narou under ADR-2608130100 and ADR-0093.",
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

export const objWork = defineObject({
  apiName: "Work",
  displayName: "Work",
  pluralDisplayName: "Works",
  description: "A generated web novel or manga title managed on the narou platform, identified by a DID-based author persona.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workId: str(),
    title: str(),
    genre: str(),
    isManga: bool(),
    wordCount: int(),
    qualityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChapter = defineObject({
  apiName: "Chapter",
  displayName: "Chapter",
  pluralDisplayName: "Chapters",
  description: "A single chapter within a work, containing generated prose or manga panels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chapterNumber: int(),
    title: str(),
    contentBundleRef: str(),
    isPublished: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorPersona = defineObject({
  apiName: "AuthorPersona",
  displayName: "Author Persona",
  pluralDisplayName: "Author Personas",
  description: "An AI author persona identified by a DID, governing the stylistic and narrative generation of works.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    did: str(),
    personaName: str(),
    writingStyle: str(),
    isActive: bool(),
    activatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationWorkflow = defineObject({
  apiName: "GenerationWorkflow",
  displayName: "Generation Workflow",
  pluralDisplayName: "Generation Workflows",
  description: "A BPMN2-defined workflow instance that orchestrates the AI generation pipeline for a work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowId: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditRecord = defineObject({
  apiName: "AuditRecord",
  displayName: "Audit Record",
  pluralDisplayName: "Audit Records",
  description: "An audit log entry produced by the lg_narou/audit.kotoba cron pipeline for quality and compliance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditType: str(),
    passed: bool(),
    findings: str(),
    auditedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentBundle = defineObject({
  apiName: "ContentBundle",
  displayName: "Content Bundle",
  pluralDisplayName: "Content Bundles",
  description: "A generated JSON-LD content bundle containing chapter text, metadata, and worldbuilding data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundlePath: str(),
    format: str(),
    sizeBytes: int(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkContainsChapter = defineLink({
  apiName: "workContainsChapter",
  one: {
    object: objWork,
    metadata: {
      apiName: "chapters",
      displayName: "chapters",
      pluralDisplayName: "chapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChapter,
    metadata: {
      apiName: "parentWork",
      displayName: "parentWork",
      pluralDisplayName: "parentWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkAuthoredByPersona = defineLink({
  apiName: "workAuthoredByPersona",
  one: {
    object: objWork,
    metadata: {
      apiName: "authoredWorks",
      displayName: "authoredWorks",
      pluralDisplayName: "authoredWorks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorPersona,
    metadata: {
      apiName: "authoredWork",
      displayName: "authoredWork",
      pluralDisplayName: "authoredWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkDrivenByWorkflow = defineLink({
  apiName: "workDrivenByWorkflow",
  one: {
    object: objWork,
    metadata: {
      apiName: "generationWorkflows",
      displayName: "generationWorkflows",
      pluralDisplayName: "generationWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationWorkflow,
    metadata: {
      apiName: "drivenWork",
      displayName: "drivenWork",
      pluralDisplayName: "drivenWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChapterBundledAsContent = defineLink({
  apiName: "chapterBundledAsContent",
  one: {
    object: objChapter,
    metadata: {
      apiName: "contentBundles",
      displayName: "contentBundles",
      pluralDisplayName: "contentBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentBundle,
    metadata: {
      apiName: "bundledChapter",
      displayName: "bundledChapter",
      pluralDisplayName: "bundledChapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkAuditedByRecord = defineLink({
  apiName: "workAuditedByRecord",
  one: {
    object: objWork,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditRecord,
    metadata: {
      apiName: "auditedWork",
      displayName: "auditedWork",
      pluralDisplayName: "auditedWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateChapter = defineCreateObjectAction({
  objectType: objChapter,
  apiName: "generate-chapter",
  displayName: "Generate Chapter",
  description: "Trigger AI generation of a new chapter for a work using the assigned author persona and BPMN2 workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    title: reqStr(),
    contentBundleRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishChapter = defineCreateObjectAction({
  objectType: objChapter,
  apiName: "publish-chapter",
  displayName: "Publish Chapter",
  description: "Mark a generated chapter as published and make it available through the xrpc-adapter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    title: reqStr(),
    contentBundleRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAuditCron = defineCreateObjectAction({
  objectType: objAuditRecord,
  apiName: "run-audit-cron",
  displayName: "Run Audit Cron",
  description: "Execute the lg_narou/audit.kotoba cron pipeline to produce a new audit record for a work.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditType: reqStr(),
    passed: reqBool(),
    findings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateAuthorPersona = defineCreateObjectAction({
  objectType: objAuthorPersona,
  apiName: "activate-author-persona",
  displayName: "Activate Author Persona",
  description: "Activate a DID-based author persona so it can be assigned to new work generation workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    did: reqStr(),
    personaName: reqStr(),
    writingStyle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartGenerationWorkflow = defineCreateObjectAction({
  objectType: objGenerationWorkflow,
  apiName: "start-generation-workflow",
  displayName: "Start Generation Workflow",
  description: "Initiate a BPMN2 workflow instance to orchestrate full work generation via Matrix protocol.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
