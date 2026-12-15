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
  description: "Common governed interface for network-awai/cloud-kotoba-dds under ADR-2608130100 and ADR-0093.",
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

export const objUiComponent = defineObject({
  apiName: "UiComponent",
  displayName: "UI Component",
  pluralDisplayName: "UI Components",
  description: "A reusable conversational or shell UI component defined in the cloud-kotoba-dds design system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    sourcePath: str(),
    isDeprecated: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignToken = defineObject({
  apiName: "DesignToken",
  displayName: "Design Token",
  pluralDisplayName: "Design Tokens",
  description: "A single design token in the --hig-* contract used across light, dark, and system themes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenName: str(),
    tokenValue: str(),
    themeScope: str(),
    isBridgeToken: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInteractionContract = defineObject({
  apiName: "InteractionContract",
  displayName: "Interaction Contract",
  pluralDisplayName: "Interaction Contracts",
  description: "A machine-readable contract defining user interaction rules and state transitions for a component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    actionCount: int(),
    isEnforced: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThemeProfile = defineObject({
  apiName: "ThemeProfile",
  displayName: "Theme Profile",
  pluralDisplayName: "Theme Profiles",
  description: "A complete theme configuration including token overrides, stylesheet, and script bundle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    tokenCount: int(),
    isActive: bool(),
    releasedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotWorkspace = defineObject({
  apiName: "BotWorkspace",
  displayName: "Bot Workspace",
  pluralDisplayName: "Bot Workspaces",
  description: "A workspace configuration for composing and managing bot interactions within the Kotoba app.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    botCount: int(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignRule = defineObject({
  apiName: "DesignRule",
  displayName: "Design Rule",
  pluralDisplayName: "Design Rules",
  description: "A single design rule from the design-rules.md specification governing UI behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleText: str(),
    ruleCategory: str(),
    isMandatory: bool(),
    enforcedSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkComponentUsesToken = defineLink({
  apiName: "componentUsesToken",
  one: {
    object: objUiComponent,
    metadata: {
      apiName: "usedTokens",
      displayName: "usedTokens",
      pluralDisplayName: "usedTokens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignToken,
    metadata: {
      apiName: "usedByComponents",
      displayName: "usedByComponents",
      pluralDisplayName: "usedByComponents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractGovernsComponent = defineLink({
  apiName: "contractGovernsComponent",
  one: {
    object: objInteractionContract,
    metadata: {
      apiName: "governedComponents",
      displayName: "governedComponents",
      pluralDisplayName: "governedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUiComponent,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThemeDefinesToken = defineLink({
  apiName: "themeDefinesToken",
  one: {
    object: objThemeProfile,
    metadata: {
      apiName: "definedTokens",
      displayName: "definedTokens",
      pluralDisplayName: "definedTokens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignToken,
    metadata: {
      apiName: "definedByThemes",
      displayName: "definedByThemes",
      pluralDisplayName: "definedByThemes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkspaceContainsBot = defineLink({
  apiName: "workspaceContainsBot",
  one: {
    object: objBotWorkspace,
    metadata: {
      apiName: "botComponents",
      displayName: "botComponents",
      pluralDisplayName: "botComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUiComponent,
    metadata: {
      apiName: "hostWorkspace",
      displayName: "hostWorkspace",
      pluralDisplayName: "hostWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleAppliesToComponent = defineLink({
  apiName: "ruleAppliesToComponent",
  one: {
    object: objDesignRule,
    metadata: {
      apiName: "applicableComponents",
      displayName: "applicableComponents",
      pluralDisplayName: "applicableComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUiComponent,
    metadata: {
      apiName: "governedRules",
      displayName: "governedRules",
      pluralDisplayName: "governedRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromoteComponentVersion = defineCreateObjectAction({
  objectType: objUiComponent,
  apiName: "promote-component-version",
  displayName: "Promote Component Version",
  description: "Promote a component to the latest stable version and mark the previous as deprecated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    sourcePath: reqStr(),
    isDeprecated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateThemeProfile = defineCreateObjectAction({
  objectType: objThemeProfile,
  apiName: "activate-theme-profile",
  displayName: "Activate Theme Profile",
  description: "Set a theme profile as the active default, deactivating the current one.",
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

export const actionEnforceInteractionContract = defineCreateObjectAction({
  objectType: objInteractionContract,
  apiName: "enforce-interaction-contract",
  displayName: "Enforce Interaction Contract",
  description: "Toggle runtime enforcement of an interaction contract on or off.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractName: reqStr(),
    actionCount: reqInt(),
    isEnforced: reqBool(),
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
  description: "Publish a bot workspace to make it available to end users.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceName: reqStr(),
    botCount: reqInt(),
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
  description: "Mark a design token as retired and schedule removal from all theme profiles.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tokenName: reqStr(),
    tokenValue: reqStr(),
    themeScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
