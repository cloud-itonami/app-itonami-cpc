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

export const objCpcDivision = defineObject({
  apiName: "CpcDivision",
  displayName: "CPC Division",
  pluralDisplayName: "CPC Divisions",
  description: "Top-level division of the UN Central Product Classification Ver.2.1, representing a broad product category (e.g., 1-99).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    divisionCode: str(),
    divisionLabelEn: str(),
    divisionLabelJa: str(),
    isDeprecated: bool(),
    lastModifiedAt: ts(),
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

export const objCpcSection = defineObject({
  apiName: "CpcSection",
  displayName: "CPC Section",
  pluralDisplayName: "CPC Sections",
  description: "Mid-level section within a CPC Division, providing finer granularity to product classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionCode: str(),
    sectionLabelEn: str(),
    sectionLabelJa: str(),
    isDeprecated: bool(),
    lastModifiedAt: ts(),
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

export const objCpcSubclass = defineObject({
  apiName: "CpcSubclass",
  displayName: "CPC Subclass",
  pluralDisplayName: "CPC Subclasses",
  description: "Leaf-level subclass within a CPC Section, representing the most granular product classification unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subclassCode: str(),
    subclassLabelEn: str(),
    subclassLabelJa: str(),
    isDeprecated: bool(),
    lastModifiedAt: ts(),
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

export const objCpcGroup = defineObject({
  apiName: "CpcGroup",
  displayName: "CPC Group",
  pluralDisplayName: "CPC Groups",
  description: "Intermediate grouping level between Division and Section, used for organizational aggregation in CPC Ver.2.1.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupCode: str(),
    groupLabelEn: str(),
    groupLabelJa: str(),
    isDeprecated: bool(),
    lastModifiedAt: ts(),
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

export const objCpcVersionSnapshot = defineObject({
  apiName: "CpcVersionSnapshot",
  displayName: "CPC Version Snapshot",
  pluralDisplayName: "CPC Version Snapshots",
  description: "Immutable point-in-time snapshot of the CPC classification tree, used for version governance and audit trails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotVersion: str(),
    snapshotTimestamp: ts(),
    totalEntries: int(),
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

export const objIscicConcordanceEntry = defineObject({
  apiName: "IscicConcordanceEntry",
  displayName: "ISIC-CPC Concordance Entry",
  pluralDisplayName: "ISIC-CPC Concordance Entrys",
  description: "Mapping record linking an ISIC Rev.5 industry classification code to one or more CPC product classification codes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    cpcCode: str(),
    concordanceType: str(),
    confidenceScore: dbl(),
    lastModifiedAt: ts(),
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

export const linkDivisionContainsSection = defineLink({
  apiName: "divisionContainsSection",
  one: {
    object: objCpcDivision,
    metadata: {
      apiName: "childSections",
      displayName: "childSections",
      pluralDisplayName: "childSections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcSection,
    metadata: {
      apiName: "parentDivision",
      displayName: "parentDivision",
      pluralDisplayName: "parentDivision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSectionContainsSubclass = defineLink({
  apiName: "sectionContainsSubclass",
  one: {
    object: objCpcSection,
    metadata: {
      apiName: "childSubclasses",
      displayName: "childSubclasses",
      pluralDisplayName: "childSubclasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcSubclass,
    metadata: {
      apiName: "parentSection",
      displayName: "parentSection",
      pluralDisplayName: "parentSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDivisionContainsGroup = defineLink({
  apiName: "divisionContainsGroup",
  one: {
    object: objCpcDivision,
    metadata: {
      apiName: "childGroups",
      displayName: "childGroups",
      pluralDisplayName: "childGroups",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcGroup,
    metadata: {
      apiName: "parentDivision",
      displayName: "parentDivision",
      pluralDisplayName: "parentDivision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcordanceMapsToSubclass = defineLink({
  apiName: "concordanceMapsToSubclass",
  one: {
    object: objIscicConcordanceEntry,
    metadata: {
      apiName: "mappedSubclasses",
      displayName: "mappedSubclasses",
      pluralDisplayName: "mappedSubclasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcSubclass,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotCoversDivision = defineLink({
  apiName: "snapshotCoversDivision",
  one: {
    object: objCpcVersionSnapshot,
    metadata: {
      apiName: "coveredDivisions",
      displayName: "coveredDivisions",
      pluralDisplayName: "coveredDivisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcDivision,
    metadata: {
      apiName: "sourceSnapshot",
      displayName: "sourceSnapshot",
      pluralDisplayName: "sourceSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cpcProductClassificationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cpcProductClassificationGovernedRecords",
      displayName: "cpcProductClassificationGovernedRecords",
      pluralDisplayName: "cpcProductClassificationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcDivision,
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
  apiName: "cpcProductClassificationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cpcProductClassificationDomainItems",
      displayName: "cpcProductClassificationDomainItems",
      pluralDisplayName: "cpcProductClassificationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcDivision,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCpcSection = defineCreateObjectAction({
  objectType: objCpcSection,
  apiName: "register-cpc-section",
  displayName: "Register CPC Section",
  description: "Registers a new CPC Section under a parent Division, validating code format and uniqueness constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionCode: reqStr(),
    sectionLabelEn: reqStr(),
    sectionLabelJa: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteCpcDivision = defineCreateObjectAction({
  objectType: objCpcDivision,
  apiName: "promote-cpc-division",
  displayName: "Promote CPC Division",
  description: "Promotes a draft Division to active status, triggering validation of all child Sections and Subclasses.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    divisionCode: reqStr(),
    divisionLabelEn: reqStr(),
    divisionLabelJa: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateCpcSubclass = defineCreateObjectAction({
  objectType: objCpcSubclass,
  apiName: "deprecate-cpc-subclass",
  displayName: "Deprecate CPC Subclass",
  description: "Marks a Subclass as deprecated, propagating the deprecation flag to linked ISIC concordance entries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subclassCode: reqStr(),
    subclassLabelEn: reqStr(),
    subclassLabelJa: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishVersionSnapshot = defineCreateObjectAction({
  objectType: objCpcVersionSnapshot,
  apiName: "publish-version-snapshot",
  displayName: "Publish Version Snapshot",
  description: "Publishes an immutable version snapshot of the CPC classification tree for downstream consumption.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotVersion: reqStr(),
    snapshotTimestamp: reqTs(),
    totalEntries: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkIscicConcordance = defineCreateObjectAction({
  objectType: objIscicConcordanceEntry,
  apiName: "link-iscic-concordance",
  displayName: "Link ISIC Concordance",
  description: "Creates or updates a concordance mapping between an ISIC Rev.5 code and a CPC Subclass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    cpcCode: reqStr(),
    concordanceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
