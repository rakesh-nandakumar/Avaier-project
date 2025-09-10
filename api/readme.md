# API Documentation

This folder contains the API documentation and mock data for the DemoApp dashboard.

## Endpoints

The application uses the following API endpoints (currently mocked in `/src/services/api.ts`):

### 1. Get Borrower Pipeline

- **Method**: GET
- **URL**: `/api/borrowers/pipeline`
- **Description**: Returns borrowers categorized by status
- **Response**: Object with `new`, `in_review`, and `approved` arrays

### 2. Get Borrower Detail

- **Method**: GET
- **URL**: `/api/borrowers/{id}`
- **Description**: Returns detailed information for a specific borrower
- **Response**: Complete borrower object with financial details

### 3. Request Documents

- **Method**: POST
- **URL**: `/api/borrowers/{id}/request-documents`
- **Description**: Triggers document request for a borrower
- **Response**: Success/failure message

### 4. Send to Valuer

- **Method**: POST
- **URL**: `/api/borrowers/{id}/send-valuer`
- **Description**: Notifies valuer about a borrower
- **Response**: Success/failure message

### 5. Approve Loan

- **Method**: POST
- **URL**: `/api/borrowers/{id}/approve`
- **Description**: Approves a borrower's loan
- **Response**: Success/failure message

### 6. Escalate to Credit Committee

- **Method**: POST
- **URL**: `/api/borrowers/{id}/escalate`
- **Description**: Escalates borrower to credit committee
- **Response**: Success/failure message

### 7. Get Broker Info

- **Method**: GET
- **URL**: `/api/broker/{id}`
- **Description**: Returns broker information and statistics
- **Response**: Broker object with deals, approval rate, pending amount

### 8. Get Onboarding Workflow

- **Method**: GET
- **URL**: `/api/onboarding/workflow`
- **Description**: Returns the workflow steps for onboarding
- **Response**: Object with steps array

## Mock Implementation

The current implementation uses mock data in `/src/services/api.ts` with simulated delays to mimic real API behavior. All API calls return promises and include error handling.

To integrate with a real backend:

1. Replace the mock functions in `apiService` with actual HTTP calls
2. Update the base URL configuration
3. Add proper authentication headers
4. Handle real error responses

## Data Types

See `/src/types/index.ts` for TypeScript interfaces defining the data structures used by the API.
