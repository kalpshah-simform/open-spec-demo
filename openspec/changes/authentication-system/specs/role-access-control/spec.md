## ADDED Requirements

### Requirement: User roles
The system SHALL support user roles (user, admin) for access control. The system SHALL be extensible to support additional roles in the future.

#### Scenario: Assign role on registration
- **WHEN** a user registers
- **THEN** the system assigns a default role (e.g., user)

### Requirement: Action-level permissions
The system SHALL restrict access to protected resources based on user roles and action-level permissions, not just route-level. Permissions MUST be configurable for future extensibility.

#### Scenario: Access denied for insufficient role
- **WHEN** a user without the required role attempts to access a protected resource
- **THEN** the system denies access and returns an error message

#### Scenario: Access granted for sufficient role
- **WHEN** a user with the required role accesses a protected resource
- **THEN** the system allows access
