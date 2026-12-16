export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cpc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cpc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cpcproductclassification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCpc" as const;
export const ONTOLOGY_DISPLAY_NAME = "UN CPC Ver.2.1 Product Classification" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing the UN Central Product Classification (CPC Ver.2.1) hierarchy, ISIC concordance mappings, and version governance for product classification artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "cpcProductClassificationToRepositoryAnchor",
    "fromObject": "CpcDivision",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "cpcProductClassificationToCanonicalParent",
    "fromObject": "CpcDivision",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/cpc-product-classification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CpcDivision": "entityId",
  "CpcSection": "entityId",
  "CpcSubclass": "entityId",
  "CpcGroup": "entityId",
  "CpcVersionSnapshot": "entityId",
  "IscicConcordanceEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cpc-section": {
    "objectType": "CpcSection",
    "primaryKey": "entityId"
  },
  "promote-cpc-division": {
    "objectType": "CpcDivision",
    "primaryKey": "entityId"
  },
  "deprecate-cpc-subclass": {
    "objectType": "CpcSubclass",
    "primaryKey": "entityId"
  },
  "publish-version-snapshot": {
    "objectType": "CpcVersionSnapshot",
    "primaryKey": "entityId"
  },
  "link-iscic-concordance": {
    "objectType": "IscicConcordanceEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
