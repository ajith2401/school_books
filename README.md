# TNPSC & SSC Education App 🎓

> Complete exam preparation platform for Tamil Nadu Public Service Commission (TNPSC) and Staff Selection Commission (SSC) exams.

**தமிழ்நாடு பொது சேவை தேர்வுகளுக்கான முழுமையான தயாரிப்பு மையம்**

## 🌟 Features

### Core Functionality
- ✅ **40,000+ Questions** - Comprehensive question bank covering all subjects
- ✅ **Bilingual Support** - Complete content in Tamil & English (இருமொழி ஆதரவு)
- ✅ **Mock Tests** - Real exam simulation with timer and instant results
- ✅ **Progress Tracking** - Detailed analytics and performance insights
- ✅ **Study Materials** - PDFs, notes, and comprehensive study resources
- ✅ **Current Affairs** - Daily updates on important current events

### Exam Coverage
- TNPSC Group 1, 2, 2A, 4
- VAO (Village Administrative Officer)
- SSC CGL (Combined Graduate Level)
- SSC CHSL (Combined Higher Secondary Level)
- Previous year question papers

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17 or later
- npm or yarn
- Supabase account (free tier: https://supabase.com)

### Installation

1. **Clone and install**
   ```bash
   git clone https://github.com/ajith2401/school_books.git
   cd school_books
   npm install
   ```

2. **Set up Supabase Database**
   - Create a new project at https://supabase.com
   - Go to SQL Editor
   - Copy and run the contents of `supabase/schema.sql`

3. **Configure environment**
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Run the app**
   ```bash
   npm run dev
   ```

   Open http://localhost:3000

## 📁 Project Structure

```
school_books/
├── app/                      # Next.js App Router
│   ├── auth/                # Authentication (login/signup)
│   ├── dashboard/           # User dashboard
│   ├── tests/               # Tests browsing & taking
│   ├── study/               # Study materials
│   └── page.tsx             # Landing page
├── lib/
│   ├── supabase/            # Supabase client setup
│   ├── store/               # State management
│   └── utils.ts             # Helper functions
├── types/
│   └── database.ts          # TypeScript types
├── supabase/
│   └── schema.sql           # Database schema
└── .env.local               # Environment variables
```

## 🗄️ Database Setup

The database schema (`supabase/schema.sql`) includes:
- **User profiles** with role management
- **Exam categories** (Group 1, 2, 4, etc.)
- **Questions** with bilingual support
- **Tests** with timer and scoring
- **Progress tracking** and analytics
- **Study materials** management
- **Current affairs** section

Run the schema in your Supabase SQL editor to set up all tables.

## 🎯 Key Features

### For Students
- Browse tests by category and type
- Take timed tests with instant results
- Track progress with detailed analytics
- Access study materials (PDFs)
- Stay updated with current affairs
- Switch between Tamil and English

### For Admins
- Add/edit questions and tests
- Manage exam categories
- Upload study materials
- View platform analytics
- User management

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Then deploy on Vercel
# 1. Go to vercel.com
# 2. Import your repository
# 3. Add environment variables
# 4. Deploy!
```

## 📊 Market Opportunity

- **15.88 lakh** candidates for TNPSC Group 4
- **81.3 lakh** job seekers in Tamil Nadu
- Growing EdTech market in India
- Bilingual support for Tamil-speaking students

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React, TypeScript
- **Backend**: Next.js API Routes, Supabase
- **Database**: PostgreSQL (Supabase)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **State**: Zustand

## 📚 Adding Content

### Add Questions via Supabase Dashboard

```sql
INSERT INTO questions (
  category_id, subject_id,
  question_tamil, question_english,
  option_a_tamil, option_a_english,
  option_b_tamil, option_b_english,
  option_c_tamil, option_c_english,
  option_d_tamil, option_d_english,
  correct_answer,
  explanation_tamil, explanation_english,
  difficulty
) VALUES (...);
```

## 🔒 Security

- Row Level Security (RLS) enabled
- Authentication required for protected routes
- SQL injection protection
- Input validation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License

## 👨‍💻 Author

**Ajith Kumar**
- GitHub: [@ajith2401](https://github.com/ajith2401)

---

**வெற்றி பெறுக! நல்வாழ்த்துக்கள்!** 🎓

Made with ❤️ for Tamil Nadu students preparing for government exams
