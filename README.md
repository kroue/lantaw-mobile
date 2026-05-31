# Lantaw — React Native (Expo + NativeWind)

High-fidelity recreation of the Lantaw mobile app from the provided screenshots.

## Stack
- **Expo SDK 51** + **Expo Router** (file-based routing)
- **React Native 0.74** + TypeScript
- **NativeWind v4** (Tailwind CSS for RN)
- **lucide-react-native** icons

## Run
```bash
npm install            # or: bun install / pnpm install
npx expo start         # then press i (iOS) or a (Android), or scan QR with Expo Go
```

## Pages identified & navigation flow

```
/                              Onboarding (Home splash)
  ├─ /auth/login               Log In
  └─ /auth/signup              Sign Up
        ↓
  /(tabs)
    ├─ index                   Home (advertiser feed)
    ├─ ads                     Ads viewer (vertical reel)
    ├─ create                  Create Ads (plan picker)
    │    ├─ /create-ads/payment        Payment Methods
    │    │     └─ /create-ads/add-card  Add New Card
    │    └─ /create-ads/details         Create AD details
    ├─ rewards                 Rewards list
    │    ├─ /rewards/[id]              Single Reward Page
    │    └─ /rewards/redeem            Redeem Rewards form
    └─ profile                 Profile
          └─ /more             More Options
                ├─ /more/affiliation   Affiliation
                ├─ /more/wallet        Wallet / payout
                └─ /analytics          Analytics list
                      └─ /analytics/[id]  Analytics detail
```

## Folder structure

```
app/
  _layout.tsx          Root Stack + SafeAreaProvider + NativeWind CSS
  index.tsx            Onboarding
  auth/                Login + Sign Up
  (tabs)/              Bottom tab navigator (Home, Ads, Create, Rewards, Profile)
  ads/[id].tsx
  create-ads/          Payment, Add Card, Details
  rewards/             [id] detail + redeem
  more/                index, affiliation, wallet
  analytics/           index + [id]
components/
  Brand.tsx            LANTAW logo + tagline
  AuthHero.tsx         Hero image header for auth screens
  FormField.tsx        Themed text input with label
  PrimaryButton.tsx    Red / outline / light / ghost variants
  ScreenHeader.tsx     Back-arrow + title
constants/theme.ts     Color tokens
tailwind.config.js     `brand.red`, `brand.black`, etc. design tokens
```

## Design tokens
- **Primary red:** `#FF0000` (CTA buttons, accents, "AVAIL")
- **Black:** `#0A0A0A` (text, bottom tab bar)
- **Background:** `#F4F4F5` (page surface)
- **Card:** `#FFFFFF`
- **Border:** `#E5E7EB`, **Muted text:** `#6B7280`

All screens use `SafeAreaView` from `react-native-safe-area-context` and responsive Tailwind classes (`flex-1`, `px-5`, `gap-*`).
