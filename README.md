# MedCare - Medicine E-Commerce Application

A full-featured medicine e-commerce web application built with Next.js, React, and TypeScript.

## Features

### Customer Features
- **Product Catalog** - Browse medicines by category, search, and filter
- **Shopping Cart** - Add/remove items, update quantities
- **Wishlist** - Save products for later
- **User Authentication** - Login, register, profile management
- **Order Management** - Place orders, track order status
- **Prescription Upload** - Upload prescriptions for Rx medicines
- **AI Recommendations** - Personalized product suggestions

### Admin Features
- **Dashboard** - Overview of sales, orders, and customers
- **Product Management** - Add, edit, delete products
- **Order Management** - View and update order statuses
- **Customer Management** - View customer details
- **Reports & Analytics** - Sales reports, product performance
- **Settings** - Store, payment, shipping, and notification settings

## Tech Stack

- **Frontend**: React 19, Next.js 15, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **State Management**: React Context API
- **Styling**: Tailwind CSS v4

## Running Locally

1. Clone or download the project
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Open [http://localhost:3000](http://localhost:3000)

## Demo Credentials

- **Customer**: customer@example.com / customer123
- **Admin**: admin@medcare.com / admin123

## Connecting Real Services

### Database (Supabase/Neon/MongoDB)
1. Set up your database service
2. Add environment variables:
   \`\`\`
   DATABASE_URL=your_database_url
   \`\`\`
3. Create migration scripts in `/scripts` folder
4. Replace mock data imports with database queries

### Payment Gateway (Stripe)
1. Create a Stripe account
2. Add environment variables:
   \`\`\`
   STRIPE_SECRET_KEY=sk_live_xxx
   STRIPE_PUBLISHABLE_KEY=pk_live_xxx
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
   \`\`\`
3. Update `/app/checkout/page.tsx` to use Stripe Elements
4. Create webhook endpoint for payment confirmations

### AI Features (Vercel AI Gateway)
1. Add a credit card to your Vercel account
2. Update API routes in `/app/api/ai/` to use real AI SDK:
   \`\`\`ts
   import { generateObject } from "ai"
   const result = await generateObject({
     model: "openai/gpt-4o-mini",
     prompt: "...",
     schema: yourSchema
   })
   \`\`\`

### Email Notifications
1. Set up an email service (Resend, SendGrid, etc.)
2. Add environment variables
3. Create email templates and sending logic

## Project Structure

\`\`\`
├── app/
│   ├── admin/           # Admin dashboard pages
│   ├── api/             # API routes
│   ├── account/         # User account pages
│   ├── products/        # Product pages
│   ├── checkout/        # Checkout flow
│   └── ...
├── components/
│   ├── admin/           # Admin components
│   ├── layout/          # Header, Footer
│   ├── products/        # Product cards, etc.
│   ├── cart/            # Cart components
│   ├── ai/              # AI recommendation components
│   └── ui/              # shadcn/ui components
├── context/
│   ├── auth-context.tsx # Authentication state
│   ├── cart-context.tsx # Shopping cart state
│   ├── order-context.tsx # Orders state
│   └── wishlist-context.tsx # Wishlist state
├── lib/
│   └── data/            # Mock product data
└── scripts/             # Database migration scripts
\`\`\`

## Environment Variables

\`\`\`env
# Database
DATABASE_URL=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# AI (optional - uses Vercel AI Gateway)
# No additional keys needed if using Vercel AI Gateway

# Email (optional)
RESEND_API_KEY=
\`\`\`

## License

MIT


Implement an Update Customer UI with delivery features, and add complete vendor and rider functionalities in the admin panel, along with their own separate interfaces and login systems. Ensure the admin can fully manage all three user types—customers, vendors, and riders—without altering or removing any existing features. Add a real backend using Node.js, fully functional payment integration (Stripe or Razorpay), and connect everything to a Supabase database. Only add new features or edit where necessary, without changing or breaking any previous code. All sensitive values (keys, URLs, secrets) will be inserted later through the .env file by the user.


Implement an Update Customer UI with delivery features, and add complete vendor and rider functionalities in the admin panel, along with their own separate interfaces and login systems. Ensure the admin can fully manage all three user types—customers, vendors, and riders—without altering or removing any existing features. Add a real backend using Node.js, fully functional payment integration (Stripe or Razorpay), and connect everything to a Supabase database. Only add new features or edit where necessary, without changing or breaking any previous code. All sensitive values (keys, URLs, secrets) will be inserted later through the .env file by the user.No page at /wishlist detected, check something wrong with wishlish page rendering . And Also there are still many issues and errors from previous one's like login, wishlist and all. Enhance the mobile/andriod/iOS sizes responsiveness. Now make everything production ready with .env files also and real-world, so i can download and setup in my personal vscode and deploy. So check all the requirements and functionalities. Also 'NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlmZ2Rodmdrc3llZWZkeWNuZXp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzMDA2NTQsImV4cCI6MjA4MDg3NjY1NH0.AZX8dSnfAVDiNo-YUWcHeTUfIozENeA1bZ4OjBwvW4Q"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_lLtjvvAQsCEULCWGEm-SMg_zdWg0Ehl"
NEXT_PUBLIC_SUPABASE_URL="https://yfgdhvgksyeefdycnezv.supabase.co"
POSTGRES_DATABASE="postgres"
POSTGRES_HOST="db.yfgdhvgksyeefdycnezv.supabase.co"
POSTGRES_PASSWORD="BK6zmMlJQzl8UONJ"
POSTGRES_PRISMA_URL="postgres://postgres.yfgdhvgksyeefdycnezv:BK6zmMlJQzl8UONJ@aws-1-ap-south-1.pooler.supabase.com:6543/postgres?sslmode=require&pgbouncer=true"
POSTGRES_URL="postgres://postgres.yfgdhvgksyeefdycnezv:BK6zmMlJQzl8UONJ@aws-1-ap-south-1.pooler.supabase.com:6543/postgres?sslmode=require&supa=base-pooler.x"
POSTGRES_URL_NON_POOLING="postgres://postgres.yfgdhvgksyeefdycnezv:BK6zmMlJQzl8UONJ@aws-1-ap-south-1.pooler.supabase.com:5432/postgres?sslmode=require"
POSTGRES_USER="postgres"
SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlmZ2Rodmdrc3llZWZkeWNuZXp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzMDA2NTQsImV4cCI6MjA4MDg3NjY1NH0.AZX8dSnfAVDiNo-YUWcHeTUfIozENeA1bZ4OjBwvW4Q"
SUPABASE_JWT_SECRET="kBIZcO4b7RvksQ9J5YC59thqKFoZ1HCpIutvenCT3x24Rj5+phaI0CRZmZAtZ3No7nHdLc5ijLdX2mvVPIODkg=="
SUPABASE_PUBLISHABLE_KEY="sb_publishable_lLtjvvAQsCEULCWGEm-SMg_zdWg0Ehl"
SUPABASE_SECRET_KEY="sb_secret_5S21R5XEAY8TnfBmwMiT1g_Dq2fGds-"
SUPABASE_SERVICE_ROLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlmZ2Rodmdrc3llZWZkeWNuZXp2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NTMwMDY1NCwiZXhwIjoyMDgwODc2NjU0fQ.qs5LyaC_F49l-6clpNxFKmstd8pNuvHVbJxanr1VtQ0"
SUPABASE_URL="https://yfgdhvgksyeefdycnezv.supabase.co"'