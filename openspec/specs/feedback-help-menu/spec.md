# feedback-help-menu Specification

## Purpose

Provide authenticated users with a NavBar help trigger, account-menu feedback modal, feedback form, and Mailtrap-backed `POST /api/feedback` endpoint with IP rate limiting, auto-context formatting, security sanitization, and resilient error handling.

## Requirements

### Requirement: NavBar help button — auth-gated

The system SHALL render a `?` button on the right side of the NavBar if and only if the user is authenticated.

#### Scenario: Help button visible when authenticated

- **Given** a user is logged in and the NavBar is rendered
- **When** the NavBar mounts
- **Then** a `?` button is visible on the right side of the nav, adjacent to the account menu trigger (the `?` opens the HelpDrawer; see `help-entry-points`)

#### Scenario: Help button absent when unauthenticated

- **Given** a user is not logged in and the NavBar is rendered
- **When** the NavBar mounts
- **Then** no `?` button is present in the DOM

#### Scenario: Help button absent while auth is loading

- **Given** the auth state is still loading
- **When** the NavBar mounts
- **Then** no `?` button is rendered (same guard as Logout)

### Requirement: FeedbackModal opens from the account menu

The system SHALL open a feedback modal when the authenticated user activates Send Feedback in the account menu (or the HelpDrawer footer). The NavBar `?` button opens the HelpDrawer, not the modal (see `help-entry-points`).

#### Scenario: Modal opens on click

- **Given** the user is authenticated and the account menu is open
- **When** the user activates Send Feedback
- **Then** the `FeedbackModal` opens, displaying the `FeedbackForm`

#### Scenario: Modal closes on cancel

- **Given** the `FeedbackModal` is open
- **When** the user clicks Cancel
- **Then** the modal closes and focus returns to the control that opened it: the account menu trigger when opened from the account menu, or the originating control when opened from the HelpDrawer footer (see `help-entry-points`)

### Requirement: FeedbackForm — type toggle, title, description

The system SHALL provide a form with a type toggle (Bug Report / Feature Request), a title field, and a description field.

#### Scenario: Default type is Bug Report

- **Given** the `FeedbackModal` is opened
- **When** the form renders for the first time
- **Then** the Bug Report option is selected by default

#### Scenario: Toggle switches to Feature Request

- **Given** the FeedbackForm is displayed with Bug Report selected
- **When** the user clicks Feature Request
- **Then** the Feature Request option becomes selected and Bug Report is deselected

#### Scenario: Submit is disabled when title is empty

- **Given** the FeedbackForm is displayed
- **When** the title field is empty
- **Then** the Submit button is disabled

#### Scenario: Submit is enabled when title is non-empty

- **Given** the FeedbackForm is displayed
- **When** the user types a non-empty title
- **Then** the Submit button becomes enabled

#### Scenario: Description enforces character limit

- **Given** the FeedbackForm is displayed
- **When** the user types more than 2000 characters in the description field
- **Then** input beyond 2000 characters is rejected (field enforces maxLength)

### Requirement: POST /api/feedback — sends feedback email

The system SHALL send one email via Mailtrap to `FEEDBACK_TO_EMAIL` (from `MAILTRAP_FROM_EMAIL` or `noreply@session-combat.app`, with `reply_to` set to the submitter's email, a sanitized 200-char `[Bug] ` or `[Feature] ` subject, and submitter auto-context plus description in the body) for each valid authenticated `POST /api/feedback` request within the rate limit, returning HTTP 201 with `{ "ok": true }`.

#### Scenario: Successful bug report submission

- **Given** an authenticated user submits the form with type `"bug"`, a title, and a description
- **And** `FEEDBACK_TO_EMAIL` and `MAILTRAP_TOKEN` are configured
- **When** `POST /api/feedback` is called
- **Then** one email is sent to `FEEDBACK_TO_EMAIL` with subject `[Bug] <title>`, `reply_to` equal to the submitter's email, and a body containing the description and auto-context
- **And** no request is made to `api.github.com`
- **And** the API returns HTTP 201 with body `{ "ok": true }`

#### Scenario: Successful feature request submission

- **Given** an authenticated user submits the form with type `"feature"` and a title
- **When** `POST /api/feedback` is called
- **Then** one email is sent with subject `[Feature] <title>`
- **And** the API returns HTTP 201 with body `{ "ok": true }`

#### Scenario: Subject line is sanitized and truncated

- **Given** an authenticated user submits type `"bug"` with a title containing newline characters, Markdown control characters (`> @ # [ ] * _`), and more than 200 characters total
- **When** `POST /api/feedback` is called
- **Then** the email subject is `[Bug] ` followed by the title with newlines and control characters removed, truncated so the full subject is at most 200 characters

#### Scenario: Feedback unavailable when email is not configured

- **Given** either `FEEDBACK_TO_EMAIL` or `MAILTRAP_TOKEN` is not set
- **When** `POST /api/feedback` is called with an otherwise valid submission
- **Then** no email is sent
- **And** the route logs a server-side error
- **And** the API returns HTTP 503 with a user-readable "Feedback is not available." message

#### Scenario: Modal shows error state on send failure

- **Given** the Mailtrap send call rejects (network error, API error, or unverified sender)
- **When** `POST /api/feedback` processes the failure
- **Then** the route catches the error, logs it server-side, and returns HTTP 502 with a user-readable "Failed to send feedback. Please try again later." message — no unhandled exception occurs
- **And** the modal displays the returned error message with a retry affordance

#### Scenario: Modal shows success state after submission

- **Given** `POST /api/feedback` returns HTTP 201
- **When** the submit response is received
- **Then** the modal displays a success message confirming the feedback was sent
- **And** the success message does not mention GitHub or a created issue
- **And** the form is no longer editable

### Requirement: IP rate limiting — 12 submissions per hour

The system SHALL reject feedback submissions from an IP address that has exceeded 12 submissions in the current one-hour window, and SHALL NOT send a feedback email for a rejected submission.

#### Scenario: Submission accepted within rate limit

- **Given** an IP address has submitted fewer than 12 times in the current hour
- **When** `POST /api/feedback` is called
- **Then** the submission is processed normally and a feedback email is sent

#### Scenario: Submission rejected at rate limit

- **Given** an IP address has submitted 12 times in the current hour
- **When** `POST /api/feedback` is called a 13th time
- **Then** the API returns HTTP 429 with a rate limit error message
- **And** no feedback email is sent

#### Scenario: Rate limit window resets after one hour

- **Given** an IP address hit the rate limit in a previous one-hour window
- **When** one hour has elapsed and the TTL document has expired
- **Then** the next submission from that IP is accepted (count resets to 1)

### Requirement: Auto-context in feedback email

The system SHALL include submitter context in the body of every feedback email.

#### Scenario: Email body includes submitter, page URL, user-agent, description

- **Given** an authenticated user with username `username` and email `email@example.com` submits feedback from page `/combat/abc123` with a description
- **When** the feedback email is sent
- **Then** the email text body contains, before the description:
  - `**Submitted by:** @username (email@example.com)`
  - `**Page:** https://…/combat/abc123`
  - `**User-Agent:** <sanitized request User-Agent header value>`
- **And** the description text follows, separated by a `---` line

#### Scenario: Email body with no description is context-only

- **Given** an authenticated user submits feedback with a title but an empty description
- **When** the feedback email is sent
- **Then** the email body contains only the `Submitted by` / `Page` / `User-Agent` context block and no trailing separator or description

#### Scenario: Non-https, non-same-origin page URL is excluded

- **Given** a submission whose `pageUrl` is `//evil.example`, `http://evil.example`, or `javascript:alert(1)`
- **When** the feedback email is built
- **Then** the `**Page:**` line is empty (the untrusted URL is not included)

### Requirement: NavBar — authenticated nav element set

The NavBar SHALL include a `?` button (help trigger) as an authenticated-only element, positioned on the right side before the account menu trigger.

#### Scenario: NavBar right side includes help button when authenticated

- **Given** the user is authenticated
- **When** the NavBar renders
- **Then** the right side contains `[?] [account menu]` in that order

### Requirement: Feedback endpoint security

The system SHALL keep `MAILTRAP_TOKEN` and `FEEDBACK_TO_EMAIL` out of client bundles, SHALL reject unauthenticated `POST /api/feedback` requests with HTTP 401 before rate-limit or send logic, and SHALL prevent untrusted submission text from injecting email headers.

#### Scenario: Mailtrap token not present in client bundle

- **Given** the Next.js production build is generated
- **When** the client-side JavaScript bundle is inspected
- **Then** the strings `MAILTRAP_TOKEN` and `FEEDBACK_TO_EMAIL` and their values do not appear in any client bundle file

#### Scenario: Unauthenticated POST rejected

- **Given** a request is made to `POST /api/feedback` without a valid session
- **When** the route handler executes
- **Then** the route returns HTTP 401 before any rate limit check or email send

#### Scenario: Untrusted submission text does not reach email headers

- **Given** a submission whose title and description contain newline and control characters
- **When** the feedback email is constructed
- **Then** the only header derived from user input is the subject, which is sanitized and length-clamped; all other user text appears only in the message body and `reply_to` is a validated email address

### Requirement: Feedback outbound email count

The system SHALL make exactly one Mailtrap send call per accepted `POST /api/feedback` submission and SHALL perform no other outbound network request.

#### Scenario: One outbound email per accepted submission

- **Given** an accepted feedback submission
- **When** `POST /api/feedback` completes
- **Then** exactly one Mailtrap send call is made and the handler performs no other outbound network request

### Requirement: Feedback route error handling reliability

The feedback route SHALL map every failure mode to a defined HTTP status and SHALL never raise an unhandled exception or promise rejection.

#### Scenario: Email send error does not cause unhandled exception

- **Given** the Mailtrap send call throws or rejects
- **When** `POST /api/feedback` processes the failure
- **Then** the route catches the error, logs it server-side, and returns HTTP 502 with a user-readable message — no unhandled promise rejection occurs

#### Scenario: Missing email configuration does not cause unhandled exception

- **Given** `MAILTRAP_TOKEN` is unset so the Mailtrap client cannot be constructed
- **When** `POST /api/feedback` is called
- **Then** the route returns HTTP 503 with a user-readable message — the client-construction error does not propagate as an unhandled exception

#### Scenario: Recovery after a transient send failure

- **Given** a submission that received HTTP 502 because the Mailtrap send failed transiently
- **When** the user retries from the modal and the send succeeds
- **Then** the retry returns HTTP 201 and one email is delivered

### Requirement: Feedback rate-limit TTL and configuration diagnostics

The system SHALL maintain a MongoDB TTL index on `feedbackRateLimits.windowResetAt` with `expireAfterSeconds: 0`, log missing `FEEDBACK_TO_EMAIL` or `MAILTRAP_TOKEN` variables on submission attempts, and document `FEEDBACK_TO_EMAIL` in `.env.example`.

#### Scenario: MongoDB rate limit collection has TTL index

- **Given** the `feedbackRateLimits` collection is initialized
- **When** the MongoDB index list for that collection is inspected
- **Then** a TTL index on `windowResetAt` with `expireAfterSeconds: 0` is present

#### Scenario: Misconfiguration is diagnosable from server logs

- **Given** `FEEDBACK_TO_EMAIL` or `MAILTRAP_TOKEN` is unset in the deployed environment
- **When** a feedback submission is attempted
- **Then** the server logs an error naming the missing configuration
- **And** `.env.example` documents `FEEDBACK_TO_EMAIL` as required for the feedback form
