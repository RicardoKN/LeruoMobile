### 3. Frontend Mobile Application (`3-FRONTEND_EXPO_APP.md`)
```md
# Frontend Architecture (React Native + Expo)

## 1. Tech Stack
*   **Framework:** React Native via Expo (using Expo Router for file-based routing).
*   **State Management:** Zustand (for global UI state and JWT token storage).
*   **Data Fetching:** TanStack Query (React Query) for caching, pagination, and invalidation.
*   **UI Library:** NativeWind (Tailwind for React Native) or Restyle.

## 2. Directory Structure
```text
/frontend
  /app                 # Expo Router file-based screens
    /(auth)            # Login/Signup flow
    /(customer-tabs)   # Customer main interface
    /(company-tabs)    # Rental company main interface
  /components          # Reusable UI (Buttons, Cards, Trust Badges)
  /services            # Axios/API calls grouped by domain
  /store               # Zustand stores