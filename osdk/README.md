<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/cloud-kotoba-dds — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-cloud-kotoba-dds-v1`
- **Display Name**: Cloud Kotoba DDS Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cloudKotobaDdsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cloudKotobaDdsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 15 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DesignToken` (PK: `entityId`) — A single design token (HIG contract variable) used across the Kotoba app design system.
- `UiComponent` (PK: `entityId`) — A reusable UI component in the Kotoba design system (chat, shell, graph, code, etc.).
- `InteractionContract` (PK: `entityId`) — A machine-readable contract defining permitted user interactions and their preconditions.
- `ThemeProfile` (PK: `entityId`) — A theme profile (light, dark, system) that maps design tokens to visual presentation.
- `BotWorkspace` (PK: `entityId`) — A workspace configuration for a Kotoba bot, including component bindings and interaction rules.
- `DesignRule` (PK: `entityId`) — A governance rule constraining design decisions within the DDS (e.g. no duplicate display, prioritize primary task).
