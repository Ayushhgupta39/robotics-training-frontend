# Robotics Training Frontend

Next.js-based frontend application for the robotics training job management system. Provides an intuitive interface for submitting training jobs and monitoring their progress.

## Tech Stack

- **Next.js**: React framework with Page Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Component library
- **Clerk**: Authentication
- **Supabase**: Database integration

## Project Structure
```
pages/
├── _app.tsx              # Next.js app wrapper
├── _document.tsx         # HTML document structure
├── index.tsx             # Landing page
├── dashboard.tsx         # Job monitoring dashboard
├── submit.tsx            # Job submission form
├── sign-in/              # Authentication pages
└── sign-up/

components/
└── ui/                   # shadcn/ui components
    ├── button.tsx
    ├── card.tsx
    ├── form.tsx
    ├── input.tsx
    ├── table.tsx
    └── ...

lib/
├── supabase.ts          # Supabase client configuration
└── utils.ts             # Utility functions
```

## Setup

1. **Install dependencies**:
```bash
npm install
```

2. **Environment variables** (.env.local):
```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000 (For development)
```

3. **Run development server**:
```bash
npm run dev
```

## Features

### Job Submission
- Form-based job creation with validation
- Support for multiple training configurations
- Real-time form validation
- Success/error notifications

### Dashboard
- Job Monitoring: Real-time status tracking (Pending → Training → Completed/Failed)
- Job History: View all submitted jobs (filtered for each user) with timestamps
- Status Indicators: Visual status badges and progress tracking


### Authentication
- Clerk Integration: Secure user authentication
- Protected Routes: Authenticated access to dashboard and submission
- User Management: Sign-up, sign-in, and profile management
- Supports both Email/Password and Sign-in with Google

## Pages
- `/` - Landing page with project overview
- `/submit` - Job submission form
- `/dashboard` - Job monitoring dashboard
- `/sign-in` - User authentication
- `/sign-up` - User registration

## Deployment
The backend is deployed on AWS ECS and is accessible at http://3.83.245.157:8000/health.

- Visit the `/health` endpoint to verify.

## Development
The application uses Next.js Page Router with TypeScript for type safety. Components are built using shadcn/ui for consistent styling and Tailwind CSS for custom designs.