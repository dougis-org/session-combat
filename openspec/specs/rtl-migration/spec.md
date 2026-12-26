# rtl-migration Specification

## Purpose

Defines accessibility attributes for `TextInputField` and `CampaignEditor` chapter controls, as well as unit test coverage requirements for `LoginPage`, `EncountersPage`, and `EncounterEditor`.

## Requirements

### Requirement: TextInputField generates accessible id from label

The system SHALL derive a stable `id` attribute for `TextInputField`'s `<input>` element from the `label` prop when no explicit `id` is supplied, by lowercasing, replacing non-alphanumeric character runs with `-`, and stripping leading/trailing hyphens.

#### Scenario: Auto-generated id links label to input

- **Given** a `TextInputField` rendered with `label="Campaign Name *"` and no `id` prop
- **When** the DOM is inspected
- **Then** the `<input>` has `id="campaign-name"` and the associated `<label>` has `for="campaign-name"`

#### Scenario: Explicit id overrides auto-generation

- **Given** a `TextInputField` rendered with `label="Campaign Name *"` and `id="my-custom-id"`
- **When** the DOM is inspected
- **Then** the `<input>` has `id="my-custom-id"` and the `<label>` has `for="my-custom-id"`

#### Scenario: RTL resolves input by accessible name

- **Given** `CampaignEditor` rendered with `campaign.name = "Test Campaign"`
- **When** `screen.getByRole('textbox', { name: /campaign name/i })` is called
- **Then** it returns the name input without throwing

### Requirement: Chapter title inputs have accessible names

The system SHALL render each chapter title `<input>` with `aria-label="Chapter N title"` where N is the 1-based position of the chapter in the list.

#### Scenario: Single chapter input is named

- **Given** `CampaignEditor` rendered with one chapter and the chapters accordion open
- **When** `screen.getByRole('textbox', { name: /chapter 1 title/i })` is called
- **Then** it returns the chapter title input without throwing

#### Scenario: Multiple chapter inputs are individually named

- **Given** `CampaignEditor` rendered with three chapters and the accordion open
- **When** `screen.getAllByRole('textbox', { name: /chapter \d+ title/i })` is called
- **Then** it returns an array of exactly 3 elements

### Requirement: Chapter remove button has accessible name

The system SHALL render each chapter's remove button with `aria-label="Remove <title>"` when the chapter has a non-empty title, or `aria-label="Remove chapter N"` when the title is empty.

#### Scenario: Remove button named by chapter title

- **Given** `CampaignEditor` rendered with a chapter titled "Arrival" and the accordion open
- **When** `screen.getByRole('button', { name: /remove arrival/i })` is called
- **Then** it returns the remove button without throwing

#### Scenario: Remove button named by ordinal when title is empty

- **Given** `CampaignEditor` rendered with an untitled (just-added) chapter and the accordion open
- **When** `screen.getByRole('button', { name: /remove chapter 1/i })` is called
- **Then** it returns the remove button without throwing

### Requirement: LoginPage unit test coverage

The system SHALL have unit tests for `LoginPage` covering rendering, client-side validation, submission behavior, error display, and authenticated redirect.

#### Scenario: Renders form fields and submit button

- **Given** `LoginPage` is rendered with `isAuthenticated: false`
- **When** the component mounts
- **Then** an email input, a password input, and a submit button are present in the DOM

#### Scenario: Blocks submission and shows error when email is empty

- **Given** the form is submitted with no email entered
- **When** the user submits the form
- **Then** `login` is not called and an "Email is required" error message is displayed

#### Scenario: Blocks submission and shows error when password is empty

- **Given** an email has been typed but no password
- **When** the form is submitted
- **Then** `login` is not called and a "Password is required" error message is displayed

#### Scenario: Blocks submission and shows error when email format is invalid

- **Given** an email like "notanemail" is typed
- **When** the form is submitted (using `fireEvent.submit` to bypass HTML5 native email validation)
- **Then** `login` is not called and a "valid email address" error message is displayed

#### Scenario: Calls login with credentials on valid submit

- **Given** a valid email and password are entered
- **When** the form is submitted
- **Then** `login` is called exactly once with the entered email and password

#### Scenario: Redirects to /campaigns on successful login

- **Given** `login` returns `true`
- **When** the form is submitted with valid credentials
- **Then** `router.replace('/campaigns')` is called

#### Scenario: Shows error message on failed login

- **Given** `login` returns `false` and `error` is set on `useAuth`
- **When** the form is submitted
- **Then** the error string from `useAuth` is displayed in the DOM

#### Scenario: Redirects immediately when already authenticated

- **Given** `isAuthenticated` is `true` on `useAuth`
- **When** the component mounts
- **Then** `router.replace('/campaigns')` is called without user interaction

### Requirement: EncountersPage unit test coverage

The system SHALL have unit tests for `EncountersContent` covering fetch-on-mount, list rendering, empty state, error handling, the Add button, and the delete flow.

`EncountersContent` SHALL be a named export from `app/encounters/page.tsx`.

#### Scenario: Renders encounter list after successful fetch

- **Given** `fetch('/api/encounters')` returns an array of encounters
- **When** `EncountersContent` mounts
- **Then** each encounter's name is visible in the DOM

#### Scenario: Shows empty state when no encounters exist

- **Given** `fetch('/api/encounters')` returns an empty array
- **When** `EncountersContent` mounts
- **Then** a message indicating no encounters are present is displayed

#### Scenario: Renders "Add New Encounter" button

- **Given** `EncountersContent` has mounted and the fetch has resolved
- **When** the user views the page
- **Then** a button labeled "Add New Encounter" is present

#### Scenario: Handles fetch error gracefully

- **Given** `fetch('/api/encounters')` throws or returns a non-OK response
- **When** `EncountersContent` mounts
- **Then** an error message is displayed and the page does not crash

#### Scenario: Delete opens confirm dialog, sends DELETE request, and refreshes list

- **Given** a delete button is visible for an encounter
- **When** the user clicks the delete button and confirms the delete dialog
- **Then** a DELETE request is sent and the list is re-fetched

#### Scenario: Delete is cancelled when user dismisses confirm dialog

- **Given** a delete button is visible for an encounter
- **When** the user clicks the delete button and cancels the delete dialog
- **Then** no DELETE request is made

### Requirement: EncounterEditor extraction and unit test coverage

`EncounterEditor` SHALL be extracted from `app/encounters/page.tsx` into `app/encounters/EncounterEditor.tsx` as a named export. A shared dependency (`MonsterEditor`) is extracted into `app/encounters/MonsterEditor.tsx` to break a circular import between `page.tsx` and `EncounterEditor.tsx`. Unit tests SHALL cover rendering, field pre-population, save/cancel callbacks, monster list display, and monster interactions.

#### Scenario: Named import resolves correctly

- **Given** `import { EncounterEditor } from '@/app/encounters/EncounterEditor'`
- **When** the module is resolved
- **Then** `EncounterEditor` is a renderable React component

#### Scenario: EncounterEditor does not import from page.tsx

- **Given** `EncounterEditor.tsx` needs `MonsterEditor`
- **When** `MonsterEditor` is in its own file `app/encounters/MonsterEditor.tsx`
- **Then** `EncounterEditor.tsx` imports `MonsterEditor` from `./MonsterEditor`, not from `./page` — eliminating the circular dependency

#### Scenario: Delete removes monster from list

- **Given** `EncounterEditor` is rendered with one monster in the list
- **When** the user clicks the Delete button for that monster
- **Then** the monster is removed from the DOM and "No monsters added yet." is shown
