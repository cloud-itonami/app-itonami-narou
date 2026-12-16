<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-narou — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-narou-v1`
- **Display Name**: Narou Web Fiction Generation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `narouGenerationPlatformToRepositoryAnchor` -> `gov.RepositoryAnchor`, `narouGenerationPlatformToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Work` (PK: `entityId`) — A published or in-progress literary work (novel or manga) managed on the narou platform, identified by a DID-based work identifier.
- `Chapter` (PK: `entityId`) — An individual chapter of a work, generated through the AI pipeline and subject to audit and publication workflows.
- `AuthorPersona` (PK: `entityId`) — An AI-generated author persona associated with a Work, identified by a DID and governing the stylistic and narrative parameters of chapter generation.
- `GenerationWorkflow` (PK: `entityId`) — A BPMN2-driven workflow instance that orchestrates the AI chapter generation pipeline from prompt to publication.
- `ContentBundle` (PK: `entityId`) — A generated JSON-LD content bundle aggregating chapters and metadata for distribution via the content pipeline.
- `AuditRecord` (PK: `entityId`) — An immutable audit log entry recording governance actions, validation results, and compliance checks within the generation pipeline.
