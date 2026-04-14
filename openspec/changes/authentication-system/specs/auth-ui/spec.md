## ADDED Requirements

### Requirement: Login form
The system SHALL provide a login form UI for users to enter their credentials.

#### Scenario: Render login form
- **WHEN** the login page is accessed
- **THEN** the system displays fields for username and password and a submit button

### Requirement: Registration form
The system SHALL provide a registration form UI for new users.

#### Scenario: Render registration form
- **WHEN** the registration page is accessed
- **THEN** the system displays fields for username, password, and a submit button

### Requirement: Auth state feedback
The system SHALL display authentication state (e.g., logged in/out) and error messages to the user.

#### Scenario: Show error on failed login
- **WHEN** login fails
- **THEN** the system displays an error message to the user
