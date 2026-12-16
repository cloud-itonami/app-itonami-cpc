<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cpc — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cpc-v1`
- **Display Name**: UN CPC Ver.2.1 Product Classification
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cpcProductClassificationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cpcProductClassificationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CpcDivision` (PK: `entityId`) — Top-level division of the UN Central Product Classification Ver.2.1, representing a broad product category (e.g., 1-99).
- `CpcSection` (PK: `entityId`) — Mid-level section within a CPC Division, providing finer granularity to product classification.
- `CpcSubclass` (PK: `entityId`) — Leaf-level subclass within a CPC Section, representing the most granular product classification unit.
- `CpcGroup` (PK: `entityId`) — Intermediate grouping level between Division and Section, used for organizational aggregation in CPC Ver.2.1.
- `CpcVersionSnapshot` (PK: `entityId`) — Immutable point-in-time snapshot of the CPC classification tree, used for version governance and audit trails.
- `IscicConcordanceEntry` (PK: `entityId`) — Mapping record linking an ISIC Rev.5 industry classification code to one or more CPC product classification codes.
