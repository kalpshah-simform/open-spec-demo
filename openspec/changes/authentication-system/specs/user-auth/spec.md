## ADDED Requirements

### Requirement: User registration
The system SHALL allow new users to register with a unique username and password. Passwords MUST be securely hashed before storage. Passwords MUST be at least 8 characters and include a mix of character types.

#### Scenario: Successful registration
- **WHEN** a user submits a valid username and password
- **THEN** the system creates a new user account and stores the hashed password

#### Scenario: Duplicate username
- **WHEN** a user attempts to register with an existing username
- **THEN** the system rejects the registration with an appropriate error message

### Requirement: User login
The system SHALL allow registered users to log in with their credentials and establish an authenticated session using secure cookies. JWT-based login is out of scope for MVP.
### Requirement: Migration for existing users
If existing users are present, the system SHALL provide a password reset-based migration flow. If migration fails, a fallback mechanism SHALL be available.

#### Scenario: Successful login
- **WHEN** a user submits valid credentials
- **THEN** the system authenticates the user and starts a session

#### Scenario: Invalid credentials
- **WHEN** a user submits invalid credentials
- **THEN** the system denies access and returns an error message

### Requirement: User logout
The system SHALL allow authenticated users to log out, terminating their session.

#### Scenario: Successful logout
- **WHEN** a user initiates logout
- **THEN** the system ends the user session and redirects to the login page
