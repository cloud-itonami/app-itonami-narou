import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWork = defineObject({
  apiName: "Work",
  displayName: "Work",
  pluralDisplayName: "Works",
  description: "A published or in-progress literary work (novel or manga) managed on the narou platform, identified by a DID-based work identifier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workId: str(),
    title: str(),
    genre: str(),
    isicCode: str(),
    chapterCount: int(),
    wordCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChapter = defineObject({
  apiName: "Chapter",
  displayName: "Chapter",
  pluralDisplayName: "Chapters",
  description: "An individual chapter of a work, generated through the AI pipeline and subject to audit and publication workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chapterNumber: int(),
    title: str(),
    wordCount: int(),
    contentDigest: str(),
    generationStatus: str(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorPersona = defineObject({
  apiName: "AuthorPersona",
  displayName: "Author Persona",
  pluralDisplayName: "Author Personas",
  description: "An AI-generated author persona associated with a Work, identified by a DID and governing the stylistic and narrative parameters of chapter generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaDid: str(),
    personaName: str(),
    writingStyle: str(),
    toneProfile: str(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationWorkflow = defineObject({
  apiName: "GenerationWorkflow",
  displayName: "Generation Workflow",
  pluralDisplayName: "Generation Workflows",
  description: "A BPMN2-driven workflow instance that orchestrates the AI chapter generation pipeline from prompt to publication.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentBundle = defineObject({
  apiName: "ContentBundle",
  displayName: "Content Bundle",
  pluralDisplayName: "Content Bundles",
  description: "A generated JSON-LD content bundle aggregating chapters and metadata for distribution via the content pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleId: str(),
    bundleDigest: str(),
    chapterCount: int(),
    totalWordCount: int(),
    generatedAt: ts(),
    isCurrent: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditRecord = defineObject({
  apiName: "AuditRecord",
  displayName: "Audit Record",
  pluralDisplayName: "Audit Records",
  description: "An immutable audit log entry recording governance actions, validation results, and compliance checks within the generation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditDigest: str(),
    actionType: str(),
    outcome: str(),
    complianceScore: dbl(),
    isCompliant: bool(),
    recordedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkWorkHasAuthorPersona = defineLink({
  apiName: "workHasAuthorPersona",
  one: {
    object: objWork,
    metadata: {
      apiName: "authorPersonas",
      displayName: "authorPersonas",
      pluralDisplayName: "authorPersonas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorPersona,
    metadata: {
      apiName: "parentWork",
      displayName: "parentWork",
      pluralDisplayName: "parentWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGenerationWorkflowProducesChapter = defineLink({
  apiName: "generationWorkflowProducesChapter",
  one: {
    object: objGenerationWorkflow,
    metadata: {
      apiName: "producedChapters",
      displayName: "producedChapters",
      pluralDisplayName: "producedChapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChapter,
    metadata: {
      apiName: "sourceWorkflow",
      displayName: "sourceWorkflow",
      pluralDisplayName: "sourceWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContentBundleAggregatesChapter = defineLink({
  apiName: "contentBundleAggregatesChapter",
  one: {
    object: objContentBundle,
    metadata: {
      apiName: "bundledChapters",
      displayName: "bundledChapters",
      pluralDisplayName: "bundledChapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChapter,
    metadata: {
      apiName: "sourceBundle",
      displayName: "sourceBundle",
      pluralDisplayName: "sourceBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditRecordCoversWorkflow = defineLink({
  apiName: "auditRecordCoversWorkflow",
  one: {
    object: objAuditRecord,
    metadata: {
      apiName: "auditedWorkflows",
      displayName: "auditedWorkflows",
      pluralDisplayName: "auditedWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationWorkflow,
    metadata: {
      apiName: "sourceAuditRecord",
      displayName: "sourceAuditRecord",
      pluralDisplayName: "sourceAuditRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "narouGenerationPlatformToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "narouGenerationPlatformGovernedRecords",
      displayName: "narouGenerationPlatformGovernedRecords",
      pluralDisplayName: "narouGenerationPlatformGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWork,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "narouGenerationPlatformToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "narouGenerationPlatformDomainItems",
      displayName: "narouGenerationPlatformDomainItems",
      pluralDisplayName: "narouGenerationPlatformDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWork,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateAuthorPersona = defineCreateObjectAction({
  objectType: objAuthorPersona,
  apiName: "activate-author-persona",
  displayName: "Activate Author Persona",
  description: "Activates an AI author persona for a Work, enabling chapter generation under that persona's stylistic parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personaDid: reqStr(),
    personaName: reqStr(),
    writingStyle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateChapter = defineCreateObjectAction({
  objectType: objChapter,
  apiName: "generate-chapter",
  displayName: "Generate Chapter",
  description: "Triggers AI-driven chapter generation for a Work using the associated AuthorPersona, producing a draft chapter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    title: reqStr(),
    wordCount: reqInt(),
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
  description: "Promotes a generated chapter from draft status to published, making it available in the ContentBundle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    title: reqStr(),
    wordCount: reqInt(),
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
  description: "Executes the scheduled audit cron job to validate compliance and integrity across all active Works and Chapters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditDigest: reqStr(),
    actionType: reqStr(),
    outcome: reqStr(),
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
  description: "Initiates a new BPMN2-driven generation workflow for a Work, orchestrating the full pipeline from prompt to publication.",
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
