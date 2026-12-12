## ADDED Requirements

### Requirement: HelpTip degrades gracefully without HelpProvider

The system SHALL expose `useOptionalHelp()` from `lib/components/help/helpContext.ts` and render nothing (`null`) from `HelpTip` when mounted outside a `HelpProvider`, without throwing an error, while `useHelp()` continues to throw for strict consumers.

#### Scenario: HelpTip outside HelpProvider renders nothing

- **Given** a component tree containing `<HelpTip>` with no ancestor `HelpProvider`
- **When** the component renders
- **Then** rendering completes without throwing and no HelpTip trigger button is in the DOM

#### Scenario: Strict useHelp still throws outside HelpProvider

- **Given** a component calling `useHelp()` with no ancestor `HelpProvider`
- **When** the component renders
- **Then** it throws an error stating `useHelp must be used within a HelpProvider`
