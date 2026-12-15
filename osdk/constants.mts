export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cpc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cpc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cpcproductclassification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCpc" as const;
export const ONTOLOGY_DISPLAY_NAME = "UN CPC Product Classification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing UN Central Product Classification Ver.2.1 product categories, sections, divisions, groups, and their concordance mappings to ISIC industrial classifications." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cpc-product-classification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CpcSection": "entityId",
  "CpcDivision": "entityId",
  "CpcGroup": "entityId",
  "CpcSubclass": "entityId",
  "IscicConcordanceEntry": "entityId",
  "CpcVersionSnapshot": "entityId"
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
  "link-iscic-concordance": {
    "objectType": "IscicConcordanceEntry",
    "primaryKey": "entityId"
  },
  "publish-version-snapshot": {
    "objectType": "CpcVersionSnapshot",
    "primaryKey": "entityId"
  },
  "deprecate-cpc-subclass": {
    "objectType": "CpcSubclass",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
