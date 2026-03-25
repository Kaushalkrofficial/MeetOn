# MeetOn

MeetOn is a video meeting app built with Next.js App Router, NextAuth, MongoDB, and ZEGOCLOUD. Users can sign in with Google or GitHub, create instant meetings, generate shareable meeting links, and join meetings by code or URL.

## Features

- Google and GitHub login with NextAuth
- Automatic user creation in MongoDB on first sign-in
- Protected app flow using middleware
- Create a meeting for later with a generated shareable link
- Start an instant meeting
- Join a meeting using a room code or URL
- Video meetings powered by ZEGOCLOUD
- Dark/light theme toggle
- Toast notifications and loading overlay

## Tech Stack

- Next.js 16.2.0
- React 19
- Tailwind CSS 4
- NextAuth.js
- MongoDB with Mongoose
- ZEGOCLOUD UIKit Prebuilt
- Base UI
- Lucide React

## Project Structure

```text
src/
  app/
    api/auth/[...nextauth]/route.js
    user-auth/page.jsx
    video-meeting/[roomid]/page.jsx
    components/
    layout.js
    page.js
    Provider.js
  components/ui/
  lib/
    dbConnect.js
    utils.js
  models/
    User.js
  middleware.js
```

## Requirements

Before running the project, make sure you have:

- Node.js 18.18+ or newer
- npm, pnpm, yarn, or bun
- A MongoDB database
- A Google OAuth app
- A GitHub OAuth app
- A ZEGOCLOUD app ID and server secret

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the project root.

3. Add the required environment variables:

```env
MONGOOSE_URI=mongodb://localhost:27017/meetto

GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

NEXTAUTH_SECRET=your_random_secret
NEXTAUTH_URL=http://localhost:3000

NEXT_PUBLIC_ZEGOAPP_ID=your_zego_app_id
NEXT_PUBLIC_ZEGO_SERVER_SECRET=your_zego_server_secret
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Available Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` starts the production server
- `npm run lint` runs ESLint

## Authentication

- Authentication is configured in `src/app/api/auth/[...nextauth]/route.js`
- Supported providers are Google and GitHub
- Sessions use JWT strategy
- Custom sign-in page is `/user-auth`
- On first successful sign-in, the app creates a user document in MongoDB if it does not already exist

## Route Protection

Current middleware behavior:

- Signed-out users visiting `/` are redirected to `/user-auth`
- Signed-in users visiting `/user-auth` are redirected to `/`
- The middleware matcher currently covers only `/` and `/user-auth`

Note: `/video-meeting/[roomid]` is not currently covered by the matcher in `src/middleware.js`.

## Main Routes

- `/` home page
- `/user-auth` login page
- `/video-meeting/[roomid]` meeting room page
- `/api/auth/[...nextauth]` NextAuth route

## Meeting Flow

- `New meeting` generates a random room ID with `uuid`
- Users can create a shareable link for later
- Users can start an instant meeting immediately
- Users can join by entering either a room code or a full URL
- Video meeting setup is handled in `src/app/video-meeting/[roomid]/page.jsx`

## Database

MongoDB connection logic lives in `src/lib/dbConnect.js`.

The `User` model stores:

- `name`
- `email`
- `profilePicture`
- `isVerified`
- timestamps

## OAuth Callback URLs

For local development, use these callback URLs in your provider settings:

- GitHub: `http://localhost:3000/api/auth/callback/github`
- Google: `http://localhost:3000/api/auth/callback/google`

Also add the local app origin:

- `http://localhost:3000`

## Production

Build and run the app with:

```bash
npm run build
npm run start
```

Make sure the same environment variables are configured in your deployment platform.

## Important Notes

- `.env.local` is ignored by Git and should never be committed
- The app expects `MONGOOSE_URI` for the MongoDB connection string
- The current meeting page reads `NEXT_PUBLIC_ZEGO_SERVER_SECRET` on the client side because that is how the existing implementation is written
- If login fails, check `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, provider callback URLs, and OAuth credentials
- If database connection fails, verify `MONGOOSE_URI`

## Troubleshooting

### App does not start

- Run `npm install`
- Make sure `.env.local` exists
- Make sure all required environment variables are present

### Login fails

- Check Google and GitHub OAuth credentials
- Check callback URLs
- Make sure `NEXTAUTH_URL` is correct

### MongoDB connection fails

- Make sure MongoDB is running or your cloud URI is valid
- Check database network access and credentials

### Meeting does not join

- Verify ZEGOCLOUD credentials
- Make sure the URL contains a valid `roomid`

## Dependencies

Main packages used in this project:

- `next`
- `react`
- `react-dom`
- `next-auth`
- `mongoose`
- `@zegocloud/zego-uikit-prebuilt`
- `react-toastify`
- `@base-ui/react`
- `lucide-react`
- `class-variance-authority`
- `clsx`
- `tailwind-merge`
- `uuid`
