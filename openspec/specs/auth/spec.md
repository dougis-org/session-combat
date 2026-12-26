# auth Specification

## Purpose

Defines password reset request handling in `/api/auth/password/forgot`, including missing Mailtrap configuration logging, awaited email dispatch, anti-enumeration timing protection, and case-insensitive email lookup.

## Requirements

### Requirement: Missing Configuration Logging

The system SHALL log a warning when `MAILTRAP_TOKEN` is missing, but MUST NOT fail the request.

#### Scenario: Mailtrap config missing

- **Given** a valid user requests a password reset
- **And** the `MAILTRAP_TOKEN` environment variable is not set
- **When** the server processes the request
- **Then** the server MUST log a warning message about the missing token
- **And** the server MUST return a 200 OK generic message

### Requirement: Guaranteed Execution of Background Email Promise

The system SHALL await the token generation and email sending promises before completing the HTTP request.

#### Scenario: Valid password reset request

- **Given** an existing user email address
- **When** the user submits the forgot password form
- **Then** the system MUST successfully insert the reset token in the DB
- **And** the system MUST successfully send the email to the Mailtrap API
- **And** the API MUST return a 200 OK only *after* these background tasks complete

### Requirement: Anti-Enumeration Dummy Delay

The system SHALL perform a dummy hash and delay operation for non-existent users to match the response time of existing users.

#### Scenario: Non-existent user request

- **Given** a non-existent email address is provided
- **When** the user submits the forgot password form
- **Then** the API MUST perform a dummy hashing operation
- **And** the API MUST return a 200 OK response with a timing indistinguishable from a successful request

### Requirement: Case-Insensitive Email Lookup

The system SHALL lookup user emails case-insensitively during password reset requests.

#### Scenario: Mismatched casing

- **Given** a user is registered with `TestUser@example.com`
- **When** they request a password reset for `testuser@example.com`
- **Then** the system MUST find the user and send the password reset email

### Requirement: Performance

The forgot-password endpoint SHALL complete 95th percentile requests within 1500ms, including dummy delay or email dispatch.

#### Scenario: Response Latency Budget

- **Given** the forgot password route is being called
- **When** the server processes the request (including the dummy delay or real email send)
- **Then** the 95th percentile latency MUST remain under 1500ms to avoid Heroku/Vercel timeout limits

### Requirement: Security

The forgot-password endpoint SHALL prevent account enumeration by returning the same generic 200 OK response and timing profile for both existing and non-existent email addresses.

#### Scenario: Anti-enumeration

- **Given** a password reset request for an email address that does not exist
- **When** the server processes the request
- **Then** the server executes a dummy hash and randomized delay and returns the same generic 200 OK response as for an existing user

### Requirement: Reliability

The forgot-password endpoint SHALL catch and log Mailtrap delivery errors and still return 200 OK without leaking 500 errors.

#### Scenario: Mailtrap Service Down

- **Given** Mailtrap is returning 5xx errors
- **When** a valid user requests a password reset
- **Then** the system MUST catch the error and log it
- **And** the system MUST still return a 200 OK to the user (preventing 500 error leakage)
