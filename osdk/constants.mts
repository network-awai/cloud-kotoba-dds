export const REPO_FULL_NAME = "network-awai/cloud-kotoba-dds" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-cloud-kotoba-dds-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.cloudkotobadds" as const;
export const ONTOLOGY_API_NAME = "networkAwaiCloudKotobaDds" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cloud Kotoba DDS Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kotoba conversational app design system, covering UI components, interaction contracts, design tokens, and theme management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-kotoba-dds-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "UiComponent": "entityId",
  "DesignToken": "entityId",
  "InteractionContract": "entityId",
  "ThemeProfile": "entityId",
  "BotWorkspace": "entityId",
  "DesignRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-component-version": {
    "objectType": "UiComponent",
    "primaryKey": "entityId"
  },
  "activate-theme-profile": {
    "objectType": "ThemeProfile",
    "primaryKey": "entityId"
  },
  "enforce-interaction-contract": {
    "objectType": "InteractionContract",
    "primaryKey": "entityId"
  },
  "publish-bot-workspace": {
    "objectType": "BotWorkspace",
    "primaryKey": "entityId"
  },
  "retire-design-token": {
    "objectType": "DesignToken",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
