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

export const objDesignToken = defineObject({
  apiName: "DesignToken",
  displayName: "Design Token",
  pluralDisplayName: "Design Tokens",
  description: "A single design token (HIG contract variable) used across the Kotoba app design system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenName: str(),
    tokenValue: str(),
    tokenCategory: str(),
    isActive: bool(),
    lastModified: ts(),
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

export const objUiComponent = defineObject({
  apiName: "UiComponent",
  displayName: "UI Component",
  pluralDisplayName: "UI Components",
  description: "A reusable UI component in the Kotoba design system (chat, shell, graph, code, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    componentVersion: str(),
    sourcePath: str(),
    isPublished: bool(),
    publishedAt: ts(),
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

export const objInteractionContract = defineObject({
  apiName: "InteractionContract",
  displayName: "Interaction Contract",
  pluralDisplayName: "Interaction Contracts",
  description: "A machine-readable contract defining permitted user interactions and their preconditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    contractType: str(),
    isEnforced: bool(),
    enforcedAt: ts(),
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

export const objThemeProfile = defineObject({
  apiName: "ThemeProfile",
  displayName: "Theme Profile",
  pluralDisplayName: "Theme Profiles",
  description: "A theme profile (light, dark, system) that maps design tokens to visual presentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    tokenCount: int(),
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

export const objBotWorkspace = defineObject({
  apiName: "BotWorkspace",
  displayName: "Bot Workspace",
  pluralDisplayName: "Bot Workspaces",
  description: "A workspace configuration for a Kotoba bot, including component bindings and interaction rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    workspaceType: str(),
    isPublished: bool(),
    publishedAt: ts(),
    componentCount: int(),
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

export const objDesignRule = defineObject({
  apiName: "DesignRule",
  displayName: "Design Rule",
  pluralDisplayName: "Design Rules",
  description: "A governance rule constraining design decisions within the DDS (e.g. no duplicate display, prioritize primary task).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleCategory: str(),
    isEnforced: bool(),
    severity: str(),
    enforcedAt: ts(),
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

export const linkComponentUsesToken = defineLink({
  apiName: "componentUsesToken",
  one: {
    object: objUiComponent,
    metadata: {
      apiName: "tokensUsed",
      displayName: "tokensUsed",
      pluralDisplayName: "tokensUsed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignToken,
    metadata: {
      apiName: "componentsUsing",
      displayName: "componentsUsing",
      pluralDisplayName: "componentsUsing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThemeProfileMapsToken = defineLink({
  apiName: "themeProfileMapsToken",
  one: {
    object: objThemeProfile,
    metadata: {
      apiName: "mappedTokens",
      displayName: "mappedTokens",
      pluralDisplayName: "mappedTokens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignToken,
    metadata: {
      apiName: "profilesMapping",
      displayName: "profilesMapping",
      pluralDisplayName: "profilesMapping",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBotWorkspaceBindsComponent = defineLink({
  apiName: "botWorkspaceBindsComponent",
  one: {
    object: objBotWorkspace,
    metadata: {
      apiName: "boundComponents",
      displayName: "boundComponents",
      pluralDisplayName: "boundComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUiComponent,
    metadata: {
      apiName: "workspacesBinding",
      displayName: "workspacesBinding",
      pluralDisplayName: "workspacesBinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInteractionContractGovernsWorkspace = defineLink({
  apiName: "interactionContractGovernsWorkspace",
  one: {
    object: objInteractionContract,
    metadata: {
      apiName: "governedWorkspaces",
      displayName: "governedWorkspaces",
      pluralDisplayName: "governedWorkspaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBotWorkspace,
    metadata: {
      apiName: "governingContracts",
      displayName: "governingContracts",
      pluralDisplayName: "governingContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignRuleConstrainsComponent = defineLink({
  apiName: "designRuleConstrainsComponent",
  one: {
    object: objDesignRule,
    metadata: {
      apiName: "constrainedComponents",
      displayName: "constrainedComponents",
      pluralDisplayName: "constrainedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUiComponent,
    metadata: {
      apiName: "constrainingRules",
      displayName: "constrainingRules",
      pluralDisplayName: "constrainingRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cloudKotobaDdsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cloudKotobaDdsGovernedRecords",
      displayName: "cloudKotobaDdsGovernedRecords",
      pluralDisplayName: "cloudKotobaDdsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignToken,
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
  apiName: "cloudKotobaDdsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cloudKotobaDdsDomainItems",
      displayName: "cloudKotobaDdsDomainItems",
      pluralDisplayName: "cloudKotobaDdsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignToken,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateThemeProfile = defineCreateObjectAction({
  objectType: objThemeProfile,
  apiName: "activate-theme-profile",
  displayName: "Activate Theme Profile",
  description: "Activates a theme profile as the current default, deactivating any previously active profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    tokenCount: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishBotWorkspace = defineCreateObjectAction({
  objectType: objBotWorkspace,
  apiName: "publish-bot-workspace",
  displayName: "Publish Bot Workspace",
  description: "Publishes a bot workspace, making its component bindings and interaction contracts available to consumers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceName: reqStr(),
    workspaceType: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireDesignToken = defineCreateObjectAction({
  objectType: objDesignToken,
  apiName: "retire-design-token",
  displayName: "Retire Design Token",
  description: "Marks a design token as inactive, preventing new components from referencing it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tokenName: reqStr(),
    tokenValue: reqStr(),
    tokenCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceInteractionContract = defineCreateObjectAction({
  objectType: objInteractionContract,
  apiName: "enforce-interaction-contract",
  displayName: "Enforce Interaction Contract",
  description: "Enables runtime enforcement of an interaction contract against bound bot workspaces.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractName: reqStr(),
    contractType: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteComponentVersion = defineCreateObjectAction({
  objectType: objUiComponent,
  apiName: "promote-component-version",
  displayName: "Promote Component Version",
  description: "Promotes a component to a new published version, updating all bound workspaces.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    componentVersion: reqStr(),
    sourcePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
