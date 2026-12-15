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
  description: "Common governed interface for cloud-itonami/app-itonami-cpc under ADR-2608130100 and ADR-0093.",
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

export const objCpcSection = defineObject({
  apiName: "CpcSection",
  displayName: "CPC Section",
  pluralDisplayName: "CPC Sections",
  description: "Top-level section of the UN CPC Ver.2.1 classification, representing broad product domains such as food, textiles, or machinery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionCode: str(),
    sectionNameJa: str(),
    sectionNameEn: str(),
    isEffective: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCpcDivision = defineObject({
  apiName: "CpcDivision",
  displayName: "CPC Division",
  pluralDisplayName: "CPC Divisions",
  description: "Second-level division within a CPC section, providing finer granularity of product classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    divisionCode: str(),
    divisionNameJa: str(),
    divisionNameEn: str(),
    isEffective: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCpcGroup = defineObject({
  apiName: "CpcGroup",
  displayName: "CPC Group",
  pluralDisplayName: "CPC Groups",
  description: "Third-level group within a CPC division, offering further product category breakdown.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupCode: str(),
    groupNameJa: str(),
    groupNameEn: str(),
    isEffective: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCpcSubclass = defineObject({
  apiName: "CpcSubclass",
  displayName: "CPC Subclass",
  pluralDisplayName: "CPC Subclasses",
  description: "Fourth-level subclass providing detailed product specification within a CPC group.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subclassCode: str(),
    subclassNameJa: str(),
    subclassNameEn: str(),
    isEffective: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscicConcordanceEntry = defineObject({
  apiName: "IscicConcordanceEntry",
  displayName: "ISIC Concordance Entry",
  pluralDisplayName: "ISIC Concordance Entrys",
  description: "Mapping record linking a CPC classification level to corresponding ISIC Rev.5 industrial classification codes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cpcCode: str(),
    isicCode: str(),
    mappingType: str(),
    confidenceScore: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCpcVersionSnapshot = defineObject({
  apiName: "CpcVersionSnapshot",
  displayName: "CPC Version Snapshot",
  pluralDisplayName: "CPC Version Snapshots",
  description: "Immutable snapshot of the CPC classification at a specific point in time, used for version tracking and audit trails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionLabel: str(),
    snapshotDate: ts(),
    totalEntries: int(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSectionContainsDivision = defineLink({
  apiName: "sectionContainsDivision",
  one: {
    object: objCpcSection,
    metadata: {
      apiName: "divisions",
      displayName: "divisions",
      pluralDisplayName: "divisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcDivision,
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
      apiName: "groups",
      displayName: "groups",
      pluralDisplayName: "groups",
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

export const linkGroupContainsSubclass = defineLink({
  apiName: "groupContainsSubclass",
  one: {
    object: objCpcGroup,
    metadata: {
      apiName: "subclasses",
      displayName: "subclasses",
      pluralDisplayName: "subclasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcSubclass,
    metadata: {
      apiName: "parentGroup",
      displayName: "parentGroup",
      pluralDisplayName: "parentGroup",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubclassMappedToIscic = defineLink({
  apiName: "subclassMappedToIscic",
  one: {
    object: objCpcSubclass,
    metadata: {
      apiName: "concordanceEntries",
      displayName: "concordanceEntries",
      pluralDisplayName: "concordanceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscicConcordanceEntry,
    metadata: {
      apiName: "mappedSubclass",
      displayName: "mappedSubclass",
      pluralDisplayName: "mappedSubclass",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotCoversSection = defineLink({
  apiName: "snapshotCoversSection",
  one: {
    object: objCpcVersionSnapshot,
    metadata: {
      apiName: "coveredSections",
      displayName: "coveredSections",
      pluralDisplayName: "coveredSections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCpcSection,
    metadata: {
      apiName: "snapshotRecord",
      displayName: "snapshotRecord",
      pluralDisplayName: "snapshotRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCpcSection = defineCreateObjectAction({
  objectType: objCpcSection,
  apiName: "register-cpc-section",
  displayName: "Register CPC Section",
  description: "Create a new CPC section entry with validated section code and bilingual names.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionCode: reqStr(),
    sectionNameJa: reqStr(),
    sectionNameEn: reqStr(),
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
  description: "Create or update a CPC division under its parent section, enforcing code hierarchy validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    divisionCode: reqStr(),
    divisionNameJa: reqStr(),
    divisionNameEn: reqStr(),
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
  description: "Establish a mapping between a CPC subclass and its corresponding ISIC Rev.5 industrial classification code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cpcCode: reqStr(),
    isicCode: reqStr(),
    mappingType: reqStr(),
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
  description: "Freeze the current state of the CPC classification tree into an immutable, publishable snapshot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionLabel: reqStr(),
    snapshotDate: reqTs(),
    totalEntries: reqInt(),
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
  description: "Mark a CPC subclass as no longer effective while preserving its historical record for concordance continuity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subclassCode: reqStr(),
    subclassNameJa: reqStr(),
    subclassNameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
