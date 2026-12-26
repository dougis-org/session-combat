# campaign-editor Specification

## Purpose

To be written (TOOLS-16 task 7).

## Requirements

### Requirement: RTL render pattern

The system SHALL render `CampaignEditor` in tests using `render` from `@testing-library/react` via a local `renderEditor(overrides?)` helper, with no `createReactRoot`, `container`, or `root` variables.

#### Scenario: Render with defaults

- **Given** `BASE_CAMPAIGN` and stub callbacks
- **When** `renderEditor()` is called with no overrides
- **Then** the component is mounted with no `document.body` container manipulation required by the test

#### Scenario: Render with overrides

- **Given** a partial campaign object (e.g. `{ name: '' }`)
- **When** `renderEditor({ campaign: { ...BASE_CAMPAIGN, name: '' } })` is called
- **Then** the component renders with the overridden props

### Requirement: Accessible button queries

The system SHALL locate buttons using `screen.getByRole('button', { name: ... })`.

#### Scenario: Save Campaign button found by name

- **Given** the component is rendered with `canSave=true`
- **When** `screen.getByRole('button', { name: 'Save Campaign' })` is called
- **Then** the element is found and not disabled

#### Scenario: Save Campaign button is disabled when name is empty

- **Given** the component is rendered with `campaign.name = ''`
- **When** `screen.getByRole('button', { name: 'Save Campaign' })` is queried
- **Then** `expect(button).toBeDisabled()` passes

#### Scenario: Chapters accordion button matched by regex

- **Given** the component is rendered (button text is `📖 Chapters (N) ▼`)
- **When** `screen.getByRole('button', { name: /chapters/i })` is called
- **Then** the accordion toggle button is found

### Requirement: Label-based input queries

The system SHALL locate Campaign Name and Module/Adventure inputs using `screen.getByLabelText(...)`.

#### Scenario: Campaign Name input found by label

- **Given** `TextInputField` renders `<label htmlFor={id}>Campaign Name *</label>` and `<input id={id} />`
- **When** `screen.getByLabelText('Campaign Name *')` is called
- **Then** the correct input element is returned

#### Scenario: Module/Adventure input found by label

- **Given** `TextInputField` renders `<label htmlFor={id}>Module / Adventure</label>` and `<input id={id} />`
- **When** `screen.getByLabelText('Module / Adventure')` is called
- **Then** the correct input element is returned

### Requirement: testId-based queries for unlabelled controls

The system SHALL locate status select, notes textarea, chapter controls, and current-chapter select using `screen.getByTestId(...)` / `screen.getAllByTestId(...)`.

#### Scenario: Status select found by testId

- **Given** the component is rendered
- **When** `screen.getByTestId('status-select')` is called
- **Then** the `<select>` element is returned

#### Scenario: Notes textarea found by testId

- **Given** the component is rendered
- **When** `screen.getByTestId('notes-textarea')` is called
- **Then** the `<textarea>` element is returned

#### Scenario: Chapter title inputs found by testId (plural)

- **Given** the component is rendered with `chapters` having N items and the accordion is expanded
- **When** `screen.getAllByTestId('chapter-title-input')` is called
- **Then** an array of N input elements is returned

### Requirement: userEvent.setup() interaction pattern

The system SHALL drive all user interactions via a `userEvent.setup()` instance created per test.

#### Scenario: Button click via user.click

- **Given** a `user` instance from `userEvent.setup()`
- **When** `await user.click(screen.getByRole('button', { name: 'Save Campaign' }))` is called
- **Then** `onSave` is called once with the current campaign state

#### Scenario: Select change via user.selectOptions

- **Given** a `user` instance and the status select is in the DOM
- **When** `await user.selectOptions(screen.getByTestId('status-select'), 'completed')` is called
- **Then** the select reflects the new value and `onSave` includes `status: 'completed'` when Save is clicked

#### Scenario: Text input change via user.type

- **Given** a `user` instance and a chapter title input is in the DOM
- **When** `await user.clear(input); await user.type(input, 'New Arrival')` is called
- **Then** `expect(input).toHaveValue('New Arrival')`

### Requirement: openChapters helper

The system SHALL provide an `openChapters()` async helper that expands the chapters accordion only when it is currently collapsed.

#### Scenario: Chapters collapsed on empty campaign

- **Given** `BASE_CAMPAIGN` with `chapters: []` (accordion starts collapsed)
- **When** `await openChapters()` is called
- **Then** `screen.queryByText('+ Add Chapter')` returns a DOM element

#### Scenario: Chapters already open when campaign has chapters

- **Given** a campaign with existing chapters (accordion starts expanded due to `chaptersExpanded = true`)
- **When** `await openChapters()` is called
- **Then** the accordion is not clicked a second time (no double-toggle)

### Requirement: Chapter display assertion uses input values

The system SHALL assert chapter titles via `screen.getByDisplayValue(title)` rather than `container.textContent`.

#### Scenario: Chapter title visible in input

- **Given** a campaign with `chapters: [{ title: 'Arrival', ... }, ...]` (accordion auto-expanded)
- **When** `screen.getByDisplayValue('Arrival')` is called
- **Then** the chapter title input with value `'Arrival'` is found

### Requirement: CampaignEditor test setup/teardown

The system SHALL NOT use `beforeEach` / `afterEach` blocks for mounting or unmounting. RTL handles cleanup automatically via its own `afterEach(cleanup)`.

#### Scenario: No manual DOM teardown

- **Given** a test that renders `CampaignEditor`
- **When** the test completes
- **Then** RTL's automatic cleanup unmounts the component without explicit `unmountReactRoot` calls

### Requirement: Reliability

#### Scenario: Test suite passes consistently

- **Given** the migrated test file
- **When** `npm test -- --testPathPattern=CampaignEditor` is run three times in succession
- **Then** all 25 test cases pass each time with no flakiness

### Requirement: No legacy imports

#### Scenario: reactRoot import absent

- **Given** the migrated file
- **When** `grep "reactRoot" tests/unit/components/CampaignEditor.test.tsx` is run
- **Then** the command returns no output (exit code 1)
