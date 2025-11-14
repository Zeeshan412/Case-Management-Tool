# Case Management Tool (CMT)

A mini Case Management Tool application built with React and TypeScript that implements role-based access control (RBAC) and clearance levels. The UI and routes dynamically change based on the signed-in user's role and clearance level.

## Features

- **Mock Authentication**: User selection from predefined users (no real authentication)
- **Role-Based Access Control (RBAC)**: Five user roles with different permissions
- **Clearance Levels**: Four-tier clearance system (1-4) for sensitive data access
- **Dynamic UI**: Navigation links and pages adapt based on user permissions
- **Route Guards**: Protected routes that block unauthorized access with 403 messages
- **Field Masking**: Sensitive fields (SSN, address, risk rating, RFI emails, investigation notes) are masked for low-clearance users
- **Local Persistence**: User role and clearance changes are saved to localStorage

## Seeded Users

| Name | Role | Clearance Level |
|------|------|----------------|
| Ali Khan | NewEmployee | 1 |
| Muneeb Khan | Investigator | 2 |
| Ayesha | Auditor | 2 |
| Salman | Manager | 3 |
| System Admin | Admin | 4 |

## Pages & Access Control

### Dashboard (`/`)
- **Access**: All authenticated users
- **Description**: Overview with case statistics and recent activity

### Case List (`/cases`)
- **Access**: All authenticated users
- **Description**: List of all cases with basic information

### Case Detail (`/cases/:id`)
- **Access**: All authenticated users
- **Sensitive Data Masking**:
  - **SSN**: Masked for clearance < 3 (shows `***-**-XXXX` or `*** RESTRICTED ***`)
  - **Address**: Hidden for clearance < 3 (shows `*** RESTRICTED ***`)
  - **Risk Rating**: Masked for clearance < 3 (shows `*** RESTRICTED ***`)
  - **RFI Email Addresses**: Masked in activity details for clearance < 3
  - **Sensitive Investigation Notes**: Masked if containing keywords (PEP, investigation, screening, risk, flag)
- **Features**: Case information and activity timeline

### User Access Manager (`/access`)
- **Access**: Manager and Admin only
- **Features**: Edit user roles and clearance levels (persisted to localStorage)

### Access Request (`/request-access`)
- **Access**: NewEmployee only
- **Features**: Submit requests for role and clearance upgrades

---

## Setup Instructions

### Prerequisites
- **Node.js**: Version 18 or higher (recommended)
- **Package Manager**: npm or yarn

### Step-by-Step Installation

1. **Extract/Clone the Project**
   ```bash
   # If you have the project as a ZIP, extract it to your desired location
   # If cloning from a repository:
   git clone <repository-url>
   cd "case management tool"
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   
   This will install all required packages including:
   - React 18
   - TypeScript
   - React Router DOM
   - Vite
   - Tailwind CSS
   - Lucide React (for icons)

3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   
   The application will start on `http://localhost:5173` (or the next available port)

4. **Access the Application**
   - Open your browser and navigate to `http://localhost:5173`
   - You will be redirected to the sign-in page (`/signin`)
   - Select one of the predefined users to sign in

5. **Build for Production** (Optional)
   ```bash
   npm run build
   ```
   
   The production build will be created in the `dist` directory.

### Troubleshooting

- **Port Already in Use**: If port 5173 is busy, Vite will automatically use the next available port
- **Dependencies Issues**: Delete `node_modules` and `package-lock.json`, then run `npm install` again
- **TypeScript Errors**: Ensure you have TypeScript 5.2+ installed globally or via the project

---

## RBAC / Route Guard Logic

### Overview
The application implements a two-tier access control system:
1. **Role-Based Access Control (RBAC)**: Controls which pages users can access based on their role
2. **Clearance Level System**: Controls which sensitive data users can view based on their clearance level (1-4)

### Authentication Context (`AuthContext`)

The authentication state is managed using React Context API:

**Location**: `src/contexts/AuthContext.tsx`

**Key Features**:
- Stores current user in React state (memory)
- Persists user data to localStorage
- Provides authentication methods: `signIn`, `signOut`, `updateUser`
- Loads users from localStorage on app initialization
- Falls back to seeded users if localStorage is empty

**Usage**:
```tsx
import { useAuth } from '../contexts/AuthContext';

const { user, users, signIn, signOut, updateUser } = useAuth();
```

### ProtectedRoute Component

**Location**: `src/components/ProtectedRoute.tsx`

The `ProtectedRoute` component acts as a route guard that enforces access control before rendering protected pages.

#### How It Works

1. **Authentication Check** (First Priority)
   ```tsx
   if (!user) {
     return <Navigate to="/signin" replace />;
   }
   ```
   - If no user is signed in, redirects to `/signin`
   - Uses React Router's `Navigate` component for programmatic navigation

2. **Role-Based Check** (Second Priority)
   ```tsx
   if (requiredRoles && !requiredRoles.includes(user.role)) {
     return <403ForbiddenPage />;
   }
   ```
   - Checks if `requiredRoles` prop is provided
   - Verifies the user's role is included in the required roles array
   - Displays a 403 Forbidden page if access is denied
   - Shows which roles are required

3. **Clearance Level Check** (Third Priority)
   ```tsx
   if (minClearance && user.clearanceLevel < minClearance) {
     return <403ForbiddenPage />;
   }
   ```
   - Checks if `minClearance` prop is provided
   - Verifies the user's clearance level meets the minimum requirement
   - Displays a 403 Forbidden page if clearance is insufficient
   - Shows required vs. current clearance level

4. **Access Granted**
   ```tsx
   return <>{children}</>;
   ```
   - If all checks pass, renders the protected content

#### Implementation Example

```tsx
// In App.tsx
<Route
  path="/access"
  element={
    <ProtectedRoute requiredRoles={['Manager', 'Admin']}>
      <>
        <Navigation />
        <AccessManager />
      </>
    </ProtectedRoute>
  }
/>
```

**Props**:
- `requiredRoles?: Role[]` - Array of roles that can access the route
- `minClearance?: ClearanceLevel` - Minimum clearance level required (1-4)
- `children: React.ReactNode` - The component to render if access is granted

#### Route Protection Examples

```tsx
// Public route (requires authentication only)
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>

// Role-restricted route
<ProtectedRoute requiredRoles={['Manager', 'Admin']}>
  <AccessManager />
</ProtectedRoute>

// Clearance-restricted route (if needed)
<ProtectedRoute minClearance={3}>
  <SensitiveDataPage />
</ProtectedRoute>

// Combined role and clearance (if needed)
<ProtectedRoute requiredRoles={['Manager']} minClearance={3}>
  <HighSecurityPage />
</ProtectedRoute>
```

### Navigation Component Logic

**Location**: `src/components/Navigation.tsx`

The Navigation component dynamically shows/hides links based on user permissions:

```tsx
const canAccessAccessManager = user.role === 'Manager' || user.role === 'Admin';
const canRequestAccess = user.role === 'NewEmployee';

// Conditionally render links
{canAccessAccessManager && (
  <Link to="/access">Access Manager</Link>
)}
```

**Link Visibility Rules**:
- **Dashboard** & **Cases**: Always visible to authenticated users
- **Access Manager**: Only visible to Manager and Admin roles
- **Request Access**: Only visible to NewEmployee role

This prevents users from seeing links they cannot access, improving UX and security.

### Access Control Flow Diagram

```
User Attempts to Access Route
         ↓
Is User Authenticated?
    No → Redirect to /signin
    Yes ↓
Does Route Require Specific Roles?
    Yes → Is User's Role in Required Roles?
        No → Show 403 Forbidden
        Yes ↓
Does Route Require Minimum Clearance?
    Yes → Is User's Clearance >= Minimum?
        No → Show 403 Forbidden
        Yes ↓
Render Protected Content
```

---

## Description of How Sensitive Fields Are Masked

### Overview
Sensitive fields are automatically masked based on the user's clearance level. Users with clearance level 3 or higher can view all sensitive data, while users with clearance level 1 or 2 see masked versions.

### Masking Functions

**Location**: `src/utils/masking.ts`

All masking functions follow the same pattern: check clearance level and return either the original value or a masked version.

#### 1. SSN Masking (`maskSSN`)

```typescript
maskSSN(ssn: string, clearanceLevel: ClearanceLevel): string
```

**Logic**:
- **Clearance >= 3**: Returns full SSN (e.g., `123-45-6789`)
- **Clearance < 3**: 
  - If SSN is valid: Returns `***-**-XXXX` (last 4 digits visible)
  - If SSN is invalid/empty: Returns `*** RESTRICTED ***`

**Example**:
```typescript
// User with clearance 1
maskSSN('123-45-6789', 1) // Returns: "***-**-6789"

// User with clearance 3
maskSSN('123-45-6789', 3) // Returns: "123-45-6789"
```

#### 2. Address Masking (`maskAddress`)

```typescript
maskAddress(address: string, clearanceLevel: ClearanceLevel): string
```

**Logic**:
- **Clearance >= 3**: Returns full address (e.g., `12 Main Street, London, UK`)
- **Clearance < 3**: Returns `*** RESTRICTED ***`

**Example**:
```typescript
// User with clearance 2
maskAddress('12 Main Street, London, UK', 2) // Returns: "*** RESTRICTED ***"

// User with clearance 3
maskAddress('12 Main Street, London, UK', 3) // Returns: "12 Main Street, London, UK"
```

#### 3. Risk Rating Masking (`maskRiskRating`)

```typescript
maskRiskRating(riskRating: string, clearanceLevel: ClearanceLevel): string
```

**Logic**:
- **Clearance >= 3**: Returns full risk rating (e.g., `High`, `Medium`)
- **Clearance < 3**: Returns `*** RESTRICTED ***`

**Example**:
```typescript
// User with clearance 1
maskRiskRating('High', 1) // Returns: "*** RESTRICTED ***"

// User with clearance 3
maskRiskRating('High', 3) // Returns: "High"
```

#### 4. Email Address Masking (`maskEmail`)

```typescript
maskEmail(text: string, clearanceLevel: ClearanceLevel): string
```

**Logic**:
- **Clearance >= 3**: Returns text with email addresses visible
- **Clearance < 3**: Replaces all email addresses in text with `*** RESTRICTED ***`

**Implementation**:
- Uses regex pattern `/[\w.-]+@[\w.-]+\.\w+/g` to find email addresses
- Replaces all matches in the text

**Example**:
```typescript
// User with clearance 2
maskEmail('RFI sent to branch@bank.com', 2) 
// Returns: "RFI sent to *** RESTRICTED ***"

// User with clearance 3
maskEmail('RFI sent to branch@bank.com', 3) 
// Returns: "RFI sent to branch@bank.com"
```

#### 5. Sensitive Note Masking (`maskSensitiveNote`)

```typescript
maskSensitiveNote(note: string | undefined, clearanceLevel: ClearanceLevel): string
```

**Logic**:
- **Clearance >= 3**: Returns full note text
- **Clearance < 3**: 
  - Checks if note contains sensitive keywords: `PEP`, `investigation`, `screening`, `risk`, `flag`
  - If sensitive keywords found: Returns `*** RESTRICTED ***`
  - If no sensitive keywords: Returns original note

**Example**:
```typescript
// User with clearance 1
maskSensitiveNote('Customer flagged for PEP screening', 1) 
// Returns: "*** RESTRICTED ***"

maskSensitiveNote('Document uploaded successfully', 1) 
// Returns: "Document uploaded successfully"

// User with clearance 3
maskSensitiveNote('Customer flagged for PEP screening', 3) 
// Returns: "Customer flagged for PEP screening"
```

### Usage in Components

**Location**: `src/pages/CaseDetail.tsx`

The masking functions are used in the Case Detail page to conditionally display sensitive information:

```tsx
// SSN Display
<div>
  {maskSSN(case_.customer.ssn, user.clearanceLevel)}
  {!canViewSensitiveData && (
    <span>(Masked - Insufficient Clearance)</span>
  )}
</div>

// Address Display
<div>
  {maskAddress(case_.customer.address, user.clearanceLevel)}
  {!canViewSensitiveData && (
    <span>(Masked - Insufficient Clearance)</span>
  )}
</div>

// Risk Rating Display
<div>
  {maskRiskRating(case_.customer.riskRating, user.clearanceLevel)}
  {!canViewSensitiveData && (
    <span>(Masked - Insufficient Clearance)</span>
  )}
</div>

// Activity Details (RFI emails and sensitive notes)
{activity.details && (
  <div>
    {activity.type === 'RFI' 
      ? maskEmail(activity.details, user.clearanceLevel)
      : maskSensitiveNote(activity.details, user.clearanceLevel)
    }
  </div>
)}
```

### Masking Rules Summary

| Field | Clearance < 3 | Clearance >= 3 |
|-------|---------------|----------------|
| SSN | `***-**-XXXX` or `*** RESTRICTED ***` | Full SSN |
| Address | `*** RESTRICTED ***` | Full Address |
| Risk Rating | `*** RESTRICTED ***` | Full Rating |
| RFI Email Addresses | `*** RESTRICTED ***` | Full Email |
| Sensitive Notes* | `*** RESTRICTED ***` | Full Note |

*Sensitive notes are only masked if they contain keywords: PEP, investigation, screening, risk, flag

### Visual Indicators

When sensitive data is masked, the UI includes visual indicators:
- Masked values show `*** RESTRICTED ***` or partial masking
- Helper text: "(Masked - Insufficient Clearance)" appears next to masked fields
- Users can clearly see that data exists but is restricted

---

## Local Persistence

### User Data Storage
- **Storage Key**: `cmt_users` (all users)
- **Storage Key**: `cmt_current_user` (currently signed-in user)

### Persistence Flow
1. On initialization, users are loaded from localStorage
2. If no stored users exist, seeded users are used
3. When roles/clearances are updated in Access Manager:
   - Users array is updated in memory
   - Changes are saved to localStorage
   - Current user is updated if they're the one being modified
4. On sign-in, current user is saved to localStorage
5. On sign-out, current user is removed from localStorage

### Storage Utilities
Located in `src/utils/storage.ts`:
- `loadUsers(fallbackUsers)`: Loads users from storage
- `saveUsers(users)`: Saves users to storage
- `getCurrentUser()`: Gets current user from storage
- `setCurrentUser(user)`: Saves/removes current user

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── ui/              # UI component library
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── card.tsx
│   │   └── separator.tsx
│   ├── Navigation.tsx   # Main navigation bar
│   ├── ProtectedRoute.tsx  # Route guard component
│   └── AuthLayout.tsx  # Authentication layout
├── contexts/            # React contexts
│   └── AuthContext.tsx  # Authentication context
├── data/                # Static data
│   └── seedData.ts      # Seeded users and sample cases
├── pages/               # Page components
│   ├── SignIn.tsx
│   ├── Dashboard.tsx
│   ├── CaseList.tsx
│   ├── CaseDetail.tsx
│   ├── AccessManager.tsx
│   └── AccessRequest.tsx
├── types/               # TypeScript type definitions
│   └── index.ts
├── utils/               # Utility functions
│   ├── masking.ts       # Field masking utilities
│   └── storage.ts       # localStorage utilities
├── assets/              # Static assets
│   └── svg/             # SVG icons
├── App.tsx              # Main app component with routing
├── main.tsx             # Application entry point
└── index.css            # Global styles with Tailwind
```

## Sample Case Data

The application includes two sample cases with:
- Case information (title, severity, status, assigned user, account ID)
- Customer information (name, SSN, address, account ID, risk rating)
- Activity timeline with mixed types:
  - Comments
  - Status Changes (with reasons)
  - Task Completions
  - RFI (Request for Information) Sent

## Testing Access Control

### Test Low Clearance User (NewEmployee - Clearance 1)
1. Sign in as "Ali Khan" (NewEmployee, Clearance 1)
2. Navigate to `/cases` and open a case
3. Verify SSN is masked: `***-**-6789` or `*** RESTRICTED ***`
4. Verify address shows: `*** RESTRICTED ***`
5. Verify risk rating shows: `*** RESTRICTED ***`
6. Verify RFI emails in activity details are masked
7. Verify sensitive notes (PEP, investigation) are masked
8. Try accessing `/access` - should see 403 error
9. Verify "Request Access" link is visible in navigation

### Test Medium Clearance User (Investigator - Clearance 2)
1. Sign in as "Muneeb Khan" (Investigator, Clearance 2)
2. Navigate to a case detail
3. Verify SSN and address are still masked
4. Verify risk rating is masked
5. Try accessing `/access` - should see 403 error

### Test High Clearance User (Manager - Clearance 3)
1. Sign in as "Salman" (Manager, Clearance 3)
2. Navigate to a case detail
3. Verify full SSN is visible
4. Verify full address is visible
5. Verify risk rating is visible
6. Verify RFI emails are visible
7. Verify all investigation notes are visible
8. Access `/access` - should work
9. Edit a user's role/clearance and verify it persists in localStorage

### Test Admin User (Admin - Clearance 4)
1. Sign in as "System Admin" (Admin, Clearance 4)
2. Verify all features are accessible
3. Test Access Manager functionality
4. Verify all sensitive data is visible

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- **React 18**: UI library with function components and hooks
- **TypeScript**: Type safety throughout the application
- **React Router DOM**: Client-side routing with route guards
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for UI icons
- **localStorage**: Client-side persistence for user data

## Best Practices Implemented

- ✅ TypeScript for type safety
- ✅ Function-based components (React.FC)
- ✅ Component-based architecture
- ✅ Context API for state management
- ✅ Separation of concerns (utilities, types, components)
- ✅ Reusable utility functions
- ✅ Clear error messages for unauthorized access
- ✅ Responsive design with Tailwind CSS
- ✅ Clean code structure
- ✅ All interfaces in a single types file
- ✅ No inline styles (all Tailwind CSS)

## License

This project is created for educational/demonstration purposes.
