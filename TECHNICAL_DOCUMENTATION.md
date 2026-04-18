# FITLIFE - TECHNICAL DOCUMENTATION REPORT

---

## 1. PROJECT TITLE

**FitLife: Personalized Fitness & Diet Recommendation System**

A cross-platform mobile and web application designed to provide personalized fitness guidance, workout plans, diet recommendations, and progress tracking based on individual user metrics and fitness objectives.

---

## 2. PROJECT OBJECTIVE

The primary objective of FitLife is to democratize personalized fitness guidance by creating an intelligent, user-friendly application that:

- Provides customized workout recommendations based on user fitness goals and activity levels
- Generates personalized diet plans aligned with user preferences and caloric requirements
- Enables accurate health metrics tracking through Body Mass Index (BMI) calculations
- Facilitates progress monitoring and data visualization over time
- Ensures secure user authentication and data privacy
- Delivers a responsive cross-platform experience (web and Android)

The application aims to serve individuals seeking structured fitness programs without the cost of personal trainers or nutritionists.

---

## 3. PROBLEM STATEMENT

### Identified Problems:

1. **Lack of Personalization**: Generic fitness programs often fail to consider individual characteristics like age, gender, height, weight, and activity level, resulting in sub-optimal results.

2. **Inconsistent Guidance**: Users struggle to find unified, consistent sources for both workout and diet recommendations tailored to their specific goals (weight loss, muscle gain, maintenance).

3. **Progress Tracking Difficulty**: Most applications lack intuitive interfaces for tracking and visualizing fitness progress over extended periods.

4. **Cost Barriers**: Professional fitness coaching and nutritional guidance are expensive, making personalized fitness advice inaccessible to many users.

5. **Goal-Aligned Planning**: Users cannot easily align their dietary intake with their fitness objectives because recommendations don't consider their specific goals.

### Solution Approach:

FitLife addresses these problems by:
- Collecting comprehensive user metrics during onboarding
- Employing fitness calculation algorithms (BMI, TDEE, caloric adjustments)
- Generating dynamic recommendations based on multiple parameters
- Providing progress tracking with data visualization
- Delivering a zero-cost, accessible solution via web and mobile platforms

---

## 4. TECHNOLOGIES USED

### **Frontend Technologies:**

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18.3.1 | UI library and core framework |
| **TypeScript** | 5.8.3 | Static typing and development safety |
| **Vite** | 5.4.19 | Fast build tool and dev server |
| **React Router DOM** | 6.30.1 | Client-side routing and navigation |
| **Tailwind CSS** | 3.4.17 | Utility-first CSS framework for styling |
| **shadcn/ui** | Latest | Component library built on Radix UI primitives |
| **Radix UI** | v1.x | Headless UI components for accessibility |
| **React Hook Form** | 7.61.1 | Efficient form state management |
| **Zod** | 3.25.76 | Schema validation and type safety |
| **Recharts** | 2.15.4 | Data visualization and charts |
| **TanStack React Query** | 5.83.0 | Data fetching and caching |
| **Next Themes** | 0.3.0 | Light/dark theme management |
| **Lucide React** | 0.462.0 | Icon library |
| **Sonner** | 1.7.4 | Toast notifications |

### **Backend & Database Technologies:**

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Supabase** | 2.93.3 | Backend-as-a-Service platform |
| **PostgreSQL** | 14.1 | Relational database (via Supabase) |
| **Supabase Auth** | Built-in | Authentication service |
| **Row Level Security (RLS)** | PostgreSQL native | Data access control |

### **Mobile Framework:**

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Capacitor** | 8.0.2 | Cross-platform mobile framework |
| **Capacitor Android** | 8.0.2 | Android platform support |

### **Development & Testing Tools:**

| Tool | Version | Purpose |
|------|---------|---------|
| **Vitest** | 3.2.4 | Unit testing framework |
| **ESLint** | 9.32.0 | Code quality and linting |
| **PostCSS** | 8.5.6 | CSS transformation |
| **Autoprefixer** | 10.4.21 | Browser vendor prefixes |

---

## 5. SYSTEM ARCHITECTURE EXPLANATION

### **Architecture Overview:**

FitLife employs a **three-tier architecture** with separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
│  (React/TypeScript Components, UI State Management)          │
│  ├─ Pages (Auth, Dashboard, ProfileSetup, Index)           │
│  ├─ Components (Reusable UI elements)                       │
│  └─ Hooks (Custom logic containers)                         │
└──────────────────────────────────────┬──────────────────────┘
                                       │
                    ┌──────────────────┴──────────────────┐
                    │                                      │
                    ▼                                      ▼
        ┌─────────────────────┐            ┌──────────────────────┐
        │ STATE MANAGEMENT    │            │   UTILITIES & LIBS   │
        │ (React Query,       │            │ (Fitness Algorithms, │
        │  Context API)       │            │  Data Processing)    │
        └─────────────────────┘            └──────────────────────┘
                    │                                      │
                    └──────────────────┬──────────────────┘
                                       │
┌──────────────────────────────────────┴─────────────────────────────┐
│                     API INTEGRATION LAYER                           │
│  (Supabase Client SDK, REST API Calls)                            │
└──────────────────────────────────────┬─────────────────────────────┘
                                       │
┌──────────────────────────────────────┴─────────────────────────────┐
│                    BACKEND & DATABASE LAYER                        │
│  (Supabase: Auth, PostgreSQL, RLS Policies)                       │
│  ├─ Authentication (JWT-based)                                    │
│  ├─ User Profiles Table                                           │
│  ├─ Progress Entries Table                                        │
│  └─ Row Level Security Policies                                   │
└───────────────────────────────────────────────────────────────────┘
```

### **Data Flow:**

1. **User Interaction** → React Components capture user input
2. **Form Validation** → Zod schemas validate data client-side
3. **State Update** → React state management through hooks
4. **API Calls** → Supabase client executes authenticated requests
5. **Backend Processing** → PostgreSQL executes with RLS enforcement
6. **Response Handling** → React Query manages cache and updates UI
7. **UI Re-render** → Components reflect latest state

### **Security Architecture:**

- **Authentication**: Supabase Auth (JWT tokens)
- **Session Management**: Non-persistent sessions (cleared on app close)
- **Data Access Control**: Row Level Security (RLS) policies enforce user isolation
- **Data Validation**: Zod schemas on client-side + database constraints
- **Type Safety**: Full TypeScript coverage prevents runtime errors

---

## 6. MODULES DESCRIPTION

### **6.1 Authentication Module** (`src/hooks/useAuth.tsx`)

**Purpose**: Manages user authentication state and operations.

**Key Functions**:
- `signUp(email, password, fullName)`: User registration with validation
- `signIn(email, password)`: User login with credentials
- `signOut()`: Secure logout and session termination
- `AuthProvider`: Context wrapper for global auth state

**Features**:
- Real-time auth state listener
- Automatic session detection
- Error handling for rate limiting
- Session cleanup on app exit (security measure)

---

### **6.2 Profile Management Module** (`src/hooks/useProfile.tsx`)

**Purpose**: Handles user profile data operations.

**Key Functions**:
- `fetchProfile()`: Retrieve user profile data from database
- `updateProfile(updates)`: Persist profile modifications
- `refetch()`: Force profile data refresh

**Managed Data**:
- Personal metrics (age, height, weight, gender)
- Fitness preferences (goals, activity level, diet type)
- Profile completion status

---

### **6.3 Fitness Calculation Module** (`src/lib/fitness-utils.ts`)

**Purpose**: Core fitness algorithm implementations (453 lines).

**Key Algorithms**:

#### **BMI Calculation**
- Formula: `BMI = weight(kg) / height(m)²`
- Categorization: Underweight, Normal, Overweight, Obese
- Returns: Numeric value with category description

#### **TDEE (Total Daily Energy Expenditure)**
- Method: Mifflin-St Jeor Equation
- Components:
  - Basal Metabolic Rate (BMR) calculation
  - Activity multiplier adjustment (5 levels)
  - Returns: Daily caloric requirement

#### **Goal-Based Caloric Adjustment**
- Weight Loss: TDEE - 500 kcal/day (deficit)
- Muscle Gain: TDEE + 300 kcal/day (surplus)
- Maintenance: TDEE (neutral)

#### **Workout Plan Generation**
- Input: Fitness goal + Activity level
- Output: 7-day personalized workout schedule
- Includes: Exercise names, duration, intensity

#### **Diet Plan Generation**
- Input: Fitness goal + Diet preference + Caloric target
- Output: Customized nutrition recommendations
- Includes: Macro distribution, food suggestions

---

### **6.4 Authentication Page Module** (`src/pages/Auth.tsx`)

**Purpose**: User login and registration interface.

**Components**:
- Login form with email/password input
- Signup form with name/email/password
- Tab-based UI for switching between modes
- Form validation using Zod schemas
- Error messaging and feedback
- Rate-limit handling (60-second cooldown)

**Validations**:
- Email format validation
- Password minimum 6 characters
- Name minimum 2 characters

---

### **6.5 Profile Setup Module** (`src/pages/ProfileSetup.tsx`)

**Purpose**: Initial user onboarding with multi-step form.

**Process Flow** (3 Steps):

1. **Step 1 - Demographics**
   - Age (13-120 range)
   - Gender selection
   - Validation: All fields required

2. **Step 2 - Body Metrics**
   - Height (cm)
   - Weight (kg)
   - Validation: Positive numeric values

3. **Step 3 - Preferences**
   - Activity level (5 options)
   - Fitness goal (3 options)
   - Diet preference (2 options)

**Features**:
- Progressive multi-step UI with navigation
- Real-time validation per step
- Visual progress indication
- Auto-redirect if profile already complete

---

### **6.6 Dashboard Module** (`src/pages/Dashboard.tsx`)

**Purpose**: Main user application hub with personalized content.

**Features**:
- **Overview Tab**: Quick stats (BMI, TDEE, Goal Calories)
- **Workout Tab**: Weekly exercise recommendations
- **Diet Tab**: Nutritional guidance and meal plans
- **Profile Tab**: Edit fitness metrics or preferences
- **Theme Toggle**: Light/dark mode switching
- **Logout**: Secure session termination

**Real-Time Calculations**:
- All fitness metrics computed based on current profile
- Dynamic recommendation generation

---

### **6.7 Landing Page Module** (`src/pages/Index.tsx`)

**Purpose**: Public-facing homepage for non-authenticated users.

**Sections**:
- Hero section with value proposition
- Feature highlights (3 main benefits)
- "How it Works" walkthrough (4-step process)
- Call-to-action buttons
- Decorative UI elements with animations

---

### **6.8 Component Library** (`src/components/`)

**Custom Components**:

| Component | Purpose |
|-----------|---------|
| `BMICard.tsx` | Display BMI calculation and category |
| `WorkoutCard.tsx` | Show workout exercise details |
| `DietCard.tsx` | Display diet recommendations |
| `ProgressTracker.tsx` | Visualize fitness progress over time |
| `ProfileEditor.tsx` | Edit user profile information |
| `ThemeToggle.tsx` | Switch between light/dark themes |
| `NavLink.tsx` | Navigation link with active state |

**UI Components** (`src/components/ui/`):
- Standard shadcn/ui components (25+)
- Chart components (Recharts integration)
- Form components with validation
- Modal, accordion, and navigation components

---

## 7. DATABASE STRUCTURE (ENTITIES AND RELATIONSHIPS)

### **Database Schema:**

#### **Entity 1: Profiles Table**

```sql
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id),
    full_name TEXT,
    age INTEGER,
    gender public.gender ENUM,
    height_cm NUMERIC(5,2),
    weight_kg NUMERIC(5,2),
    activity_level public.activity_level ENUM,
    fitness_goal public.fitness_goal ENUM,
    diet_preference public.diet_preference ENUM,
    profile_completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now()
);
```

**Purpose**: Stores immutable user identity and fitness profile data.

**Key Attributes**:
- `user_id`: Foreign key linking to Supabase auth.users table
- `height_cm`, `weight_kg`: Body metrics (numeric precision 5,2)
- ENUMs: Prevent invalid data entry using database constraints
- `profile_completed`: Tracks onboarding status
- Timestamps: Automatic creation/update tracking

**Relationships**:
- One-to-One with `auth.users` (via user_id)
- One-to-Many with `progress_entries` (conceptual)

---

#### **Entity 2: Progress Entries Table**

```sql
CREATE TABLE public.progress_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id),
    weight_kg NUMERIC(5,2) NOT NULL,
    notes TEXT,
    recorded_at TIMESTAMP DEFAULT now(),
    created_at TIMESTAMP DEFAULT now()
);
```

**Purpose**: Tracks user weight changes over time for progress visualization.

**Key Attributes**:
- `user_id`: Links to user for data isolation
- `weight_kg`: Weight measurement
- `recorded_at`: Date of measurement
- `notes`: Optional user comments
- `created_at`: Database record timestamp

**Relationships**:
- Many-to-One with `auth.users` (via user_id)
- Conceptually related to `profiles` through user_id

---

#### **ENUM Types**

```sql
CREATE TYPE activity_level AS ENUM 
    ('sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extra_active');

CREATE TYPE fitness_goal AS ENUM 
    ('weight_loss', 'muscle_gain', 'maintenance');

CREATE TYPE diet_preference AS ENUM 
    ('vegetarian', 'non_vegetarian');

CREATE TYPE gender AS ENUM 
    ('male', 'female', 'other');
```

**Purpose**: Define valid enumeration values, enforcing data integrity at database level.

---

### **Entity-Relationship Diagram (ERM):**

```
┌────────────────────────────────────────┐
│         auth.users (Supabase)          │
│  ────────────────────────────────────  │
│  • id (UUID) PRIMARY KEY              │
│  • email                               │
│  • password_hash                       │
│  • created_at                          │
└────────────────┬───────────────────────┘
                 │ 1 (ONE)
                 │ REFERENCES (ON DELETE CASCADE)
                 │
                 │ M (MANY)
┌────────────────┴───────────────────────┐
│           profiles Table                │
│  ────────────────────────────────────  │
│  • id (UUID) PRIMARY KEY              │
│  • user_id (UUID) UNIQUE FK           │
│  • full_name, age, gender             │
│  • height_cm, weight_kg               │
│  • activity_level, fitness_goal       │
│  • diet_preference                     │
│  • profile_completed                   │
│  • created_at, updated_at             │
└────────────────┬───────────────────────┘
                 │ 1 (ONE)
                 │ (Conceptual Parent)
                 │
                 │ M (MANY)
┌────────────────┴───────────────────────┐
│      progress_entries Table             │
│  ────────────────────────────────────  │
│  • id (UUID) PRIMARY KEY              │
│  • user_id (UUID) FK                  │
│  • weight_kg (NUMERIC)                │
│  • notes (TEXT)                       │
│  • recorded_at, created_at            │
└─────────────────────────────────────────┘
```

**Relationships Summary**:
- `auth.users` ──(1:M)──> `profiles` (Unique)
- `auth.users` ──(1:M)──> `progress_entries` (Multiple)
- `profiles` ──(1:M)──> `progress_entries` (Implicit through user_id)

---

### **Row Level Security (RLS) Policies:**

**Policy 1: Profiles - SELECT**
```sql
CREATE POLICY "Users can view their own profile" 
ON public.profiles FOR SELECT 
USING (auth.uid() = user_id);
```
- Users can only view their own profile data

**Policy 2: Profiles - INSERT**
```sql
CREATE POLICY "Users can insert their own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (auth.uid() = user_id);
```
- Users can only create profiles for themselves

**Policy 3: Profiles - UPDATE**
```sql
CREATE POLICY "Users can update their own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = user_id);
```
- Users can only modify their own profile

**Policy 4: Progress Entries - SELECT, INSERT, UPDATE, DELETE**
```sql
CREATE POLICY "Users can [verb] their own progress" 
ON public.progress_entries FOR [SELECT|INSERT|UPDATE|DELETE] 
USING (auth.uid() = user_id);
```
- Full CRUD operations limited to own data

**Security Impact**: RLS policies enforce tenant isolation at database level, preventing cross-user data access regardless of application logic.

---

### **Database Triggers & Functions:**

**Trigger 1: Automatic Timestamp Updates**
```sql
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();
```
- Automatically updates `updated_at` on profile modifications

**Trigger 2: Auto-Create Profile on Signup**
```sql
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (user_id)
    VALUES (NEW.id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();
```
- Automatically creates empty profile record when user registers

---

## 8. API ENDPOINTS USED (WITH HTTP METHODS)

### **Supabase REST API Endpoints:**

#### **Authentication Endpoints:**

| Endpoint | Method | Purpose | Authentication |
|----------|--------|---------|-----------------|
| `/auth/v1/signup` | POST | User registration | Public |
| `/auth/v1/token` | POST | Login (password flow) | Public |
| `/auth/v1/user` | GET | Get current user | JWT Token |
| `/auth/v1/logout` | POST | Logout | JWT Token |
| `/auth/v1/sessions` | GET | Get sessions | JWT Token |

**Example Request (Signup):**
```http
POST https://xfmtautvyprsyzfkwvhc.supabase.co/auth/v1/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "data": {
    "full_name": "John Doe"
  }
}
```

**Response (Success):**
```json
{
  "user": {
    "id": "uuid-string",
    "email": "user@example.com",
    "created_at": "2026-02-11T10:30:00Z"
  },
  "session": {
    "access_token": "jwt-token-string",
    "token_type": "bearer",
    "expires_in": 3600
  }
}
```

---

#### **Profiles Table Endpoints:**

| Endpoint | Method | Purpose | Authentication |
|----------|--------|---------|-----------------|
| `/rest/v1/profiles?select=*` | GET | Fetch user profiles | JWT (RLS) |
| `/rest/v1/profiles` | POST | Insert new profile | JWT (RLS) |
| `/rest/v1/profiles?id=eq.{id}` | PATCH | Update profile | JWT (RLS) |
| `/rest/v1/profiles?user_id=eq.{user_id}` | DELETE | Delete profile | JWT (RLS) |

**Example Request (Get Profile):**
```http
GET /rest/v1/profiles?user_id=eq.{user_id}&select=*
Authorization: Bearer {jwt_token}
```

**Response:**
```json
[
  {
    "id": "profile-uuid",
    "user_id": "user-uuid",
    "full_name": "John Doe",
    "age": 28,
    "gender": "male",
    "height_cm": 180,
    "weight_kg": 75,
    "activity_level": "moderately_active",
    "fitness_goal": "muscle_gain",
    "diet_preference": "non_vegetarian",
    "profile_completed": true,
    "created_at": "2026-02-10T15:20:00Z",
    "updated_at": "2026-02-11T10:30:00Z"
  }
]
```

**Example Request (Update Profile):**
```http
PATCH /rest/v1/profiles?user_id=eq.{user_id}
Authorization: Bearer {jwt_token}
Content-Type: application/json

{
  "weight_kg": 78,
  "profile_completed": true
}
```

---

#### **Progress Entries Endpoints:**

| Endpoint | Method | Purpose | Authentication |
|----------|--------|---------|-----------------|
| `/rest/v1/progress_entries?select=*` | GET | Fetch progress history | JWT (RLS) |
| `/rest/v1/progress_entries` | POST | Add new progress entry | JWT (RLS) |
| `/rest/v1/progress_entries?id=eq.{id}` | PATCH | Update entry | JWT (RLS) |
| `/rest/v1/progress_entries?id=eq.{id}` | DELETE | Delete entry | JWT (RLS) |

**Example Request (Insert Progress):**
```http
POST /rest/v1/progress_entries
Authorization: Bearer {jwt_token}
Content-Type: application/json

{
  "user_id": "user-uuid",
  "weight_kg": 77.5,
  "recorded_at": "2026-02-11T00:00:00Z",
  "notes": "Good progress this week"
}
```

---

### **Query Parameters & Filters:**

| Parameter | Value | Purpose |
|-----------|-------|---------|
| `select` | `*` or column names | Specify columns to return |
| `eq` | `column=value` | Exact match filter |
| `gt`, `lt`, `gte`, `lte` | `column=value` | Comparison operators |
| `order` | `column.asc` or `desc` | Sort results |
| `limit` | Number | Limit result count |

---

## 9. AUTHENTICATION METHOD

### **Authentication Mechanism: JWT-Based (JSON Web Tokens)**

#### **Overview:**

FitLife implements JWT-based authentication via Supabase Authentication service, providing stateless, scalable user verification without server-side session storage.

#### **Flow Diagram:**

```
User Input ─────────────────────► Auth Service ──────────────────► Database
    │                                  │                             │
    │ (1) signup/signin             │ (2) Verify                  │
    │     credentials                │     credentials             │
    │                                │                             │
    └─► Validate → Generate JWT ─────► Return Token ─────────────► Store User
             │          │
             │          └─► Access Token (3600s)
             │          └─► Refresh Token (7d)
             │
             └──► Store in Memory (NOT localStorage)
```

#### **JWT Token Structure:**

```
Header.Payload.Signature

Example:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJzdWIiOiJ1c2VyLWlkIiwiaWF0IjoxNjc0NTQ2NDAwLCJleHAiOjE2NzQ1NTAwMDB9.
{signature}

Decoded Payload:
{
  "sub": "user-uuid",
  "iat": 1674546400,
  "exp": 1674550000,
  "aud": "authenticated",
  "email": "user@example.com"
}
```

#### **Session Management Details:**

**Non-Persistent Sessions** (Security Feature):
- Sessions are **NOT** stored in localStorage
- Sessions are **NOT** persisted to disk
- Sessions are cleared on app close/reload
- User must re-login after closing the app
- Prevents unauthorized access on shared devices

**Configuration Code:**
```typescript
export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: false,        // Disable persistence
    autoRefreshToken: false,      // Manual refresh only
  }
});
```

#### **Login Flow (SignIn):**

1. User enters email and password in Auth page
2. Client submits to Supabase Auth endpoint
3. Supabase verifies credentials against auth.users table
4. On success:
   - Returns JWT access token (3600s validity)
   - Returns refresh token (7-day validity)
   - Sets auth context in React
5. On failure:
   - Returns error message
   - User remains on login page
6. With valid token:
   - Supabase client auto-includes token in subsequent requests
   - RLS policies check `auth.uid()` against user_id
   - Only user's own data is returned

#### **Signup Flow (SignUp):**

1. User enters email, password, and full name
2. Client validates inputs with Zod schema
3. Client submits to Supabase Auth signup endpoint
4. Supabase creates new auth.users row
5. Database trigger auto-creates profiles row
6. Email verification email sent to user
7. User must click link to verify email
8. After verification, user can log in

#### **Token Refresh Mechanism:**

```typescript
// Automatic on request if token near expiration
// OR manual refresh when needed

const { data, error } = await supabase.auth.refreshSession();

// Returns new access token
// Maintains user session validity
```

#### **Logout Flow (SignOut):**

```typescript
await supabase.auth.signOut();
// Clears local token
// Clears auth state
// App redirects to home page
```

#### **Security Measures:**

| Measure | Implementation | Benefit |
|---------|-----------------|---------|
| HTTPS Only | Supabase enforces | Tokens in transit encrypted |
| JWT Expiration | 3600 seconds | Limits token misuse window |
| No Refresh | autoRefreshToken: false | Forces explicit re-login |
| No Persistence | persistSession: false | Prevents device compromise |
| Row Level Security | Database policies | Server-side data access control |
| Password Hashing | Supabase default | Passwords never stored plain-text |
| Email Verification | Required flow | Prevents fake accounts |

#### **Auth Context API** (React Context):

```typescript
interface AuthContextType {
  user: User | null;           // Current authenticated user
  session: Session | null;     // Current session details
  loading: boolean;            // Auth state loading flag
  signUp: (email, password, fullName) => Promise<{error}>;
  signIn: (email, password) => Promise<{error}>;
  signOut: () => Promise<void>;
}

// Usage in components:
const { user, signIn, loading } = useAuth();
```

**Benefits of Auth Context**:
- Global auth state accessible in any component
- No prop drilling required
- React subscription to auth state changes
- Automatic sync across browser tabs

---

## 10. FEATURES IMPLEMENTED

### **Core Features:**

#### **1. User Authentication System**
- ✅ Email-based signup with validation
- ✅ Login with email and password
- ✅ Email verification requirement
- ✅ Secure logout with session clearing
- ✅ Rate limiting protection (60-second signup cooldown)
- ✅ Error handling and user feedback
- ✅ Password strength validation (min 6 characters)

#### **2. User Profile Management**
- ✅ Multi-step onboarding form (3 steps)
- ✅ Personal data collection:
  - Name, age, gender
  - Height and weight measurements
  - Activity level selection
  - Fitness goal specification
  - Diet preference selection
- ✅ Profile completion status tracking
- ✅ Edit profile functionality
- ✅ Auto-profile creation on signup
- ✅ Timestamp tracking (created_at, updated_at)

#### **3. Fitness Metrics Calculation**
- ✅ BMI calculation with health categorization
  - Underweight (< 18.5)
  - Normal (18.5-25)
  - Overweight (25-30)
  - Obese (> 30)
- ✅ TDEE (Total Daily Energy Expenditure) calculation
  - Mifflin-St Jeor equation
  - Gender-specific BMR calculation
  - Activity level multipliers
- ✅ Goal-based caloric adjustment
  - Weight loss: TDEE - 500 kcal
  - Muscle gain: TDEE + 300 kcal
  - Maintenance: TDEE (neutral)

#### **4. Personalized Workout Recommendations**
- ✅ Goal-based workout plan generation
- ✅ 7-day weekly schedules
- ✅ Multiple workout types:
  - HIIT training
  - Cardio sessions
  - Strength training
  - Flexibility work
- ✅ Exercise recommendations with sets/reps
- ✅ Duration and intensity specifications
- ✅ Activity-level appropriate difficulty

#### **5. Personalized Diet Recommendations**
- ✅ Goal-aligned nutrition plans
- ✅ Calorie range specification
- ✅ Macro distribution (proteins, carbs, fats)
- ✅ Vegetarian/non-vegetarian options
- ✅ Food group recommendations
- ✅ Daily meal structure

#### **6. Progress Tracking**
- ✅ Weight entry recording with timestamps
- ✅ Historical data visualization
- ✅ Progress charts using Recharts
- ✅ Trend analysis over time
- ✅ Note-taking capability
- ✅ Data persistence to database

#### **7. Dashboard & User Interface**
- ✅ Personalized welcome message
- ✅ Quick stats overview
- ✅ Multi-tab navigation:
  - Overview (metrics summary)
  - Workout (exercise plans)
  - Diet (nutrition guidelines)
  - Profile (user settings)
- ✅ Real-time metric recalculation
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ User logout functionality

#### **8. Theme & Presentation**
- ✅ Light/dark mode toggle
- ✅ Theme persistence (next-themes)
- ✅ System theme detection
- ✅ Smooth transitions
- ✅ Gradient animations
- ✅ Glass-morphism effects
- ✅ Professional color scheme
- ✅ Icon library integration

#### **9. Data Validation**
- ✅ Client-side validation (Zod schemas)
- ✅ Email format validation
- ✅ Required field checks
- ✅ Numeric range validation
- ✅ Age range restriction (13-120)
- ✅ Real-time error feedback
- ✅ Form state management

#### **10. Security Features**
- ✅ Non-persistent session storage
- ✅ JWT-based authentication
- ✅ Row Level Security (RLS) policies
- ✅ Protected API endpoints
- ✅ User email verification
- ✅ Rate limiting
- ✅ Automatic session cleanup on app close
- ✅ No sensitive data in localStorage

#### **11. Cross-Platform Support**
- ✅ Web application (React + Vite)
- ✅ Android support (Capacitor)
- ✅ Responsive layout
- ✅ Touch-friendly interface
- ✅ Hardware back button handling

#### **12. User Experience**
- ✅ Toast notifications (Sonner)
- ✅ Loading states with spinners
- ✅ Smooth page transitions
- ✅ Form validation feedback
- ✅ Error messages
- ✅ Success confirmations
- ✅ Intuitive navigation
- ✅ Multi-language text labels

#### **13. Data Management**
- ✅ React Query for data fetching
- ✅ Caching mechanisms
- ✅ Background refetching
- ✅ Optimistic updates
- ✅ Error boundary handling

---

## 11. FOLDER STRUCTURE EXPLANATION

```
fitlife/
├── src/                          # Application source code
│   ├── pages/                    # Page components (routing)
│   │   ├── Index.tsx            # Homepage (non-authenticated)
│   │   ├── Auth.tsx             # Login/Signup page
│   │   ├── ProfileSetup.tsx      # Onboarding form (3-step)
│   │   ├── Dashboard.tsx         # Main app dashboard
│   │   └── NotFound.tsx          # 404 error page
│   │
│   ├── components/               # Reusable React components
│   │   ├── ui/                  # shadcn/ui component library
│   │   │   ├── button.tsx       # Button component
│   │   │   ├── card.tsx         # Card container
│   │   │   ├── input.tsx        # Input field
│   │   │   ├── form.tsx         # Form wrapper
│   │   │   ├── tabs.tsx         # Tab component
│   │   │   ├── dialog.tsx       # Modal/Dialog
│   │   │   ├── select.tsx       # Dropdown select
│   │   │   ├── chart.tsx        # Chart wrapper
│   │   │   ├── accordion.tsx    # Collapsible accordion
│   │   │   └── ...              # 20+ more ui components
│   │   │
│   │   ├── BMICard.tsx          # BMI display component
│   │   ├── WorkoutCard.tsx      # Workout plan display
│   │   ├── DietCard.tsx         # Diet recommendation display
│   │   ├── ProgressTracker.tsx  # Progress visualization
│   │   ├── ProfileEditor.tsx    # Profile edit form
│   │   ├── ThemeToggle.tsx      # Dark mode toggle
│   │   └── NavLink.tsx          # Navigation link
│   │
│   ├── hooks/                    # Custom React hooks
│   │   ├── useAuth.tsx          # Authentication state & logic
│   │   ├── useProfile.tsx       # Profile data management
│   │   ├── use-toast.ts         # Toast notification hook
│   │   └── use-mobile.tsx       # Mobile detection hook
│   │
│   ├── lib/                      # Utility functions & logic
│   │   ├── fitness-utils.ts     # BMI, TDEE, plan generation
│   │   └── utils.ts             # General utilities (clsx, etc)
│   │
│   ├── integration supabase/     # Supabase integration
│   │   ├── client.ts            # Supabase client instance
│   │   └── types.ts             # Database types (auto-generated)
│   │
│   ├── test/                     # Test files
│   │   ├── setup.ts             # Test environment setup
│   │   └── example.test.ts      # Example test
│   │
│   ├── App.tsx                  # Main app component (routing)
│   ├── App.css                  # App-wide styles
│   ├── index.css                # Global styles
│   ├── main.tsx                 # React app entry point
│   └── vite-env.d.ts            # Vite type definitions
│
├── android/                      # Android-specific files (Capacitor)
│   ├── app/                     # Android app module
│   │   ├── src/                # Android source code
│   │   ├── build.gradle        # App build configuration
│   │   └── proguard-rules.pro  # Code obfuscation rules
│   ├── build.gradle            # Root build config
│   ├── gradle.properties        # Gradle settings
│   ├── settings.gradle          # Gradle module settings
│   └── gradlew, gradlew.bat    # Gradle wrapper scripts
│
├── supabase/                     # Supabase backend files
│   ├── config.toml             # Supabase project config
│   └── migration/               # Database migrations
│       └── 20260202133102_*.sql # DB schema & RLS setup
│
├── public/                       # Static assets
│   └── robots.txt              # Web crawler configuration
│
├── Configuration Files          # Project configuration
│   ├── package.json            # NPM dependencies & scripts
│   ├── tsconfig.json           # TypeScript compilation config
│   ├── tsconfig.app.json       # App-specific TS config
│   ├── tsconfig.node.json      # Node.js TS config
│   ├── vite.config.ts          # Vite build configuration
│   ├── vitest.config.ts        # Vitest test configuration
│   ├── tailwind.config.ts      # Tailwind CSS configuration
│   ├── postcss.config.js       # PostCSS configuration
│   ├── eslint.config.js        # ESLint rules
│   ├── capacitor.config.ts     # Capacitor mobile config
│   ├── components.json         # shadcn/ui configuration
│   └── env.txt                 # Environment variables template
│
├── Documentation Files
│   ├── README.md               # Project overview
│   ├── ANDROID_SETUP.md        # Android build instructions
│   └── TECHNICAL_DOCUMENTATION.md  # This file
│
└── Build Outputs (Generated)
    ├── dist/                   # Production build output
    ├── node_modules/           # NPM packages
    ├── build/                  # Android build outputs
    └── .git/                   # Git repository (if initialized)
```

### **Directory Purpose Summary:**

| Directory | Purpose |
|-----------|---------|
| `src/pages/` | Page-level components for routing |
| `src/components/` | Reusable component library |
| `src/hooks/` | React hooks for logic abstraction |
| `src/lib/` | Pure functions and utilities |
| `src/integration supabase/` | Backend integration layer |
| `android/` | Native Android project (Capacitor) |
| `supabase/` | Backend configuration and migrations |
| `public/` | Static files served directly |

---

## 12. DEPLOYMENT DETAILS

### **Current Deployment Status:**

The project is **in development** and not yet deployed to production. However, here are the deployment-ready aspects and planned deployment strategy:

#### **Frontend Deployment Options:**

**Option 1: Lovable Platform (Recommended for this project)**
- Project generated using Lovable (development platform)
- One-click deployment via Lovable dashboard
- Automatic git integration
- Custom domain support available
- Deployment steps:
  1. Open project in Lovable dashboard
  2. Navigate to Share → Publish
  3. Wait for deployment completion
  4. Optionally connect custom domain

**Option 2: Vercel Deployment**
- Compatible with Vite + React stack
- Steps:
  ```bash
  # Install Vercel CLI
  npm i -g vercel
  
  # Deploy
  vercel
  ```
- Features: Automatic git integration, preview deployments, serverless functions
- Environment variables configured in Vercel dashboard

**Option 3: Netlify Deployment**
- Vite build process compatible
- Steps:
  ```bash
  # Build for production
  npm run build
  
  # Deploy using Netlify CLI
  netlify deploy --prod --dir=dist
  ```
- Features: Form handling, serverless functions, edge analytics

**Option 4: Docker Containerization**
```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "preview"]
```

#### **Backend Deployment (Supabase):**

**Current Setup:**
- Supabase project ID: `xfmtautvyprsyzfkwvhc`
- PostgreSQL 14.1 database
- Hosted on Supabase cloud (managed service)
- Authentication: Supabase Auth (managed)

**Database Deployment:**
- Migrations automatically applied via Supabase CLI:
  ```bash
  supabase db push
  ```
- RLS policies enforced at database level
- Real-time subscriptions enabled by default

#### **Mobile Deployment (Android):**

**Build Process:**
```bash
# Build web assets
npm run build

# Sync to Android project
npx cap sync android

# Build APK
cd android
./gradlew assembleRelease
```

**APK Output:**
- Location: `android/app/build/outputs/apk/release/app-release.apk`
- Size: ~40-50 MB (with assets)

**App Distribution:**
- Google Play Store: Requires developer account ($25 one-time)
- Direct APK distribution
- F-Droid (open-source option)

#### **Environment Variables for Deployment:**

```env
# .env.production
VITE_SUPABASE_URL=https://xfmtautvyprsyzfkwvhc.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<your-public-key>
VITE_API_URL=https://api.fitlife.example.com
```

#### **Build Configuration for Production:**

```bash
# Optimized production build
npm run build

# Output: dist/ directory ready for deployment
# Features:
# - Minified JavaScript
# - CSS optimization
# - HTML minification
# - Source maps (optional)
```

#### **Performance Optimization:**

- Vite provides automatic code splitting
- React lazy loading for pages
- TailwindCSS purging unused styles
- Image optimization (if used)
- Gzip compression enabled on servers

#### **Deployment Checklist:**

- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] RLS policies verified
- [ ] Email verification tested
- [ ] Rate limiting confirmed
- [ ] HTTPS enabled
- [ ] CORS policies set correctly
- [ ] Database backups enabled
- [ ] Error logging configured
- [ ] Analytics enabled
- [ ] Performance monitoring active

---

## 13. FUTURE ENHANCEMENTS

### **Phase 2 Features (Planned):**

#### **1. Advanced Analytics & Reporting**
- [ ] Monthly/weekly progress reports (PDF export)
- [ ] Goal achievement statistics
- [ ] Calorie intake tracking
- [ ] Workout completion tracking
- [ ] Data comparison (planned vs actual)
- [ ] Prediction models for goal achievement dates

#### **2. Social Features**
- [ ] User communities/groups
- [ ] Friend/buddy system for accountability
- [ ] Workout sharing
- [ ] Leaderboards (opt-in)
- [ ] Progress sharing to social media
- [ ] Community challenges

#### **3. Expanded Personalization**
- [ ] AI-powered workout adaptation based on progress
- [ ] Injury prevention recommendations
- [ ] Seasonal plan adjustments
- [ ] Beginner/intermediate/advanced levels
- [ ] Multiple fitness goals simultaneously
- [ ] Preferred workout location (home/gym/outdoor)

#### **4. Nutrition Features**
- [ ] Detailed meal scheduling
- [ ] Recipe recommendations
- [ ] Grocery list generation
- [ ] Nutritional database integration
- [ ] Macro tracking
- [ ] Water intake reminders
- [ ] Supplement recommendations

#### **5. Wearable Integration**
- [ ] Smartwatch support
- [ ] Heart rate monitoring
- [ ] Sleep tracking
- [ ] Step counter integration
- [ ] Fitness device sync (Fitbit, Apple Watch)
- [ ] Real-time activity tracking

#### **6. Push Notifications & Reminders**
- [ ] Workout reminders
- [ ] Meal time notifications
- [ ] Progress milestone celebrations
- [ ] Achievement badges
- [ ] Goal-check-in reminders
- [ ] Water intake reminders

#### **7. Expert Content & Guidance**
- [ ] Video workout tutorials
- [ ] Nutrition tips and articles
- [ ] Expert Q&A section
- [ ] Blog/news feed
- [ ] Educational content library
- [ ] Webinars and live sessions

#### **8. Payment & Premium Features**
- [ ] Subscription tiers (free/pro/premium)
- [ ] Stripe payment integration
- [ ] One-time purchase options
- [ ] Premium workout library
- [ ] Advanced analytics
- [ ] Personal trainer consultations

#### **9. Backend Improvements**
- [ ] Caching layer (Redis)
- [ ] Background jobs (workout notifications)
- [ ] Data warehousing
- [ ] Machine learning models
- [ ] API rate limiting per user
- [ ] Audit logging

#### **10. iOS Support**
- [ ] Native iOS app (Capacitor iOS)
- [ ] App Store listing
- [ ] Independent iOS optimization
- [ ] iOS-specific features (Siri integration)

#### **11. Accessibility Enhancements**
- [ ] Screen reader support (ARIA labels)
- [ ] Keyboard navigation
- [ ] High contrast mode
- [ ] Font size adjustment
- [ ] Closed captions for videos
- [ ] RTL language support

#### **12. Multilingual Support**
- [ ] i18n integration
- [ ] Multiple language translations
- [ ] Region-specific recommendations
- [ ] Localized database content
- [ ] Currency support for premium features

#### **13. Advanced Tracking**
- [ ] Body measurements (waist, chest, biceps)
- [ ] Progress photos with before/after comparison
- [ ] Strength progression tracking
- [ ] Endurance metrics
- [ ] Flexibility measurements
- [ ] Exercise form analysis (AI-powered)

#### **14. Integration Possibilities**
- [ ] Google Calendar sync
- [ ] Apple Health integration
- [ ] Strava integration (running/cycling)
- [ ] MyFitnessPal API (nutrition data)
- [ ] Slack/Teams notifications
- [ ] Zapier integration

#### **15. Professional Tools**
- [ ] Trainer dashboard for managing clients
- [ ] Bulk user management
- [ ] Custom branded version
- [ ] White-label solution
- [ ] API access for third parties
- [ ] Admin analytics portal

### **Technical Debt & Improvements:**

- [ ] Implement comprehensive error boundaries
- [ ] Add end-to-end tests (Cypress/Playwright)
- [ ] Increase unit test coverage
- [ ] Optimize bundle size analysis
- [ ] Implement service workers for offline support
- [ ] Add performance profiling
- [ ] Improve TypeScript strict mode coverage
- [ ] Implement accessibility audit fixes
- [ ] Add dark mode performance optimization
- [ ] Improve mobile performance metrics

### **Security Enhancements:**

- [ ] Two-factor authentication (2FA)
- [ ] OAuth integration (Google, Apple, GitHub)
- [ ] Biometric authentication (fingerprint/face)
- [ ] Session activity logging
- [ ] IP-based login notifications
- [ ] Suspicious activity detection
- [ ] Data encryption at rest
- [ ] API rate limiting enhancement

---

## CONCLUSION

FitLife is a comprehensive, well-architected fitness application that successfully combines modern web technologies with secure backend practices. The project demonstrates strong engineering principles including:

1. **Security-First Design**: JWT authentication, RLS policies, non-persistent sessions
2. **Type Safety**: Full TypeScript coverage preventing runtime errors
3. **Scalability**: Modular component architecture supporting future growth
4. **User Experience**: Responsive design, theme support, real-time calculations
5. **Data Integrity**: Database constraints, validation at multiple layers
6. **Cross-Platform**: Web and Android support through Capacitor

The foundation is solid for deployment and future enhancement. The planned Phase 2 features would significantly expand functionality while maintaining architectural integrity.

---

**Document Version**: 1.0  
**Last Updated**: February 11, 2026  
**Project Status**: Active Development  
**Technology Stack Version**: React 18.3.1 | TypeScript 5.8.3 | Supabase 2.93.3 | Capacitor 8.0.2

---

## APPENDICES

### **A. Development Setup Instructions:**

```bash
# 1. Clone repository
git clone <repository-url>
cd fitlife

# 2. Install dependencies
npm install

# 3. Setup environment variables
# Create .env.local file with:
# VITE_SUPABASE_URL=<your-url>
# VITE_SUPABASE_PUBLISHABLE_KEY=<your-key>

# 4. Start development server
npm run dev

# 5. Open in browser
# http://localhost:8080
```

### **B. Build & Deployment:**

```bash
# Production build
npm run build

# Preview production build
npm run preview

# Run tests
npm run test
npm run test:watch

# Linting
npm run lint
```

### **C. Database Tools:**

```bash
# Supabase CLI
npm install -g supabase

# Connect to local Supabase
supabase start

# Apply migrations
supabase db push

# Seed data (if available)
supabase db seed
```

---
