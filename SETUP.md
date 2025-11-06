# 📖 TNPSC/SSC App - Complete Setup Guide

This guide will walk you through setting up the TNPSC/SSC Education App from scratch.

## 📋 Prerequisites

Before starting, make sure you have:
- ✅ Computer with internet connection
- ✅ Basic knowledge of command line/terminal
- ✅ Text editor (VS Code recommended)

## 🔧 Step 1: Install Required Software

### 1.1 Install Node.js

**Windows/Mac:**
1. Go to https://nodejs.org
2. Download the LTS version (18.17 or higher)
3. Run the installer
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

**Ubuntu/Linux:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 1.2 Install Git (if not already installed)

**Windows:**
- Download from https://git-scm.com/download/win
- Run installer with default settings

**Mac:**
```bash
brew install git
```

**Linux:**
```bash
sudo apt-get install git
```

## 🗄️ Step 2: Set Up Supabase Database

### 2.1 Create Supabase Account

1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub or email

### 2.2 Create New Project

1. Click "New Project"
2. Fill in details:
   - **Name**: TNPSC Education App
   - **Database Password**: Create strong password (SAVE THIS!)
   - **Region**: Select "Mumbai" (closest to India)
3. Click "Create new project"
4. Wait 2-3 minutes for setup to complete

### 2.3 Run Database Schema

1. In Supabase dashboard, click "SQL Editor" (left sidebar)
2. Click "New query"
3. Open the file `supabase/schema.sql` from the project
4. Copy ALL the contents
5. Paste into the Supabase SQL editor
6. Click "Run" (or press Ctrl+Enter)
7. You should see: "Success. No rows returned"

### 2.4 Get Your API Credentials

1. Go to "Settings" (left sidebar)
2. Click "API"
3. Copy and save these values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

Keep these safe! You'll need them in Step 4.

## 💻 Step 3: Download and Install the App

### 3.1 Clone the Repository

Open terminal/command prompt and run:

```bash
# Clone the repository
git clone https://github.com/ajith2401/school_books.git

# Navigate into the folder
cd school_books

# Install dependencies (this may take 2-3 minutes)
npm install
```

### 3.2 Verify Installation

After installation completes, you should see a message like:
```
added 387 packages
```

## ⚙️ Step 4: Configure Environment Variables

### 4.1 Create Environment File

In the `school_books` folder:

**Windows:**
```bash
copy .env.local.example .env.local
```

**Mac/Linux:**
```bash
cp .env.local.example .env.local
```

### 4.2 Add Your Supabase Credentials

1. Open `.env.local` in your text editor
2. Replace the placeholder values:

```env
# Replace these with YOUR actual values from Step 2.4
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# These can stay as-is
NEXT_PUBLIC_APP_NAME=TNPSC SSC Education App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Save the file

## 🚀 Step 5: Run the Application

### 5.1 Start Development Server

In terminal, run:

```bash
npm run dev
```

You should see:
```
✓ Ready in 2.1s
○ Local:        http://localhost:3000
```

### 5.2 Open in Browser

1. Open your web browser
2. Go to: http://localhost:3000
3. You should see the TNPSC/SSC Education App homepage!

## ✅ Step 6: Test the Application

### 6.1 Create an Account

1. Click "Get Started" or "Sign Up"
2. Fill in:
   - Full Name
   - Email
   - Password (minimum 6 characters)
   - Preferred Language (Tamil or English)
3. Click "Create Account"
4. Check your email for verification (if required)

### 6.2 Explore the App

After logging in, you should see:
- ✅ Dashboard with stats
- ✅ Exam categories
- ✅ Tests section
- ✅ Study materials (empty for now)

## 📚 Step 7: Add Sample Content (Optional)

### 7.1 Add Sample Exam Category

1. Go to your Supabase dashboard
2. Click "Table Editor"
3. Select `exam_categories` table
4. Click "Insert row"
5. Add sample data (already included in schema)

### 7.2 Add Sample Questions

Run this SQL in Supabase SQL Editor:

```sql
-- Add a sample question
INSERT INTO questions (
  category_id,
  subject_id,
  question_tamil,
  question_english,
  option_a_tamil,
  option_a_english,
  option_b_tamil,
  option_b_english,
  option_c_tamil,
  option_c_english,
  option_d_tamil,
  option_d_english,
  correct_answer,
  explanation_tamil,
  explanation_english,
  difficulty
) VALUES (
  (SELECT id FROM exam_categories WHERE slug = 'group-4' LIMIT 1),
  (SELECT id FROM subjects WHERE slug = 'general-tamil' LIMIT 1),
  'தமிழ்நாட்டின் தலைநகர் எது?',
  'What is the capital of Tamil Nadu?',
  'சென்னை',
  'Chennai',
  'மதுரை',
  'Madurai',
  'கோவை',
  'Coimbatore',
  'திருச்சி',
  'Trichy',
  'A',
  'சென்னை தமிழ்நாட்டின் தலைநகரம் ஆகும்.',
  'Chennai is the capital city of Tamil Nadu.',
  'easy'
);
```

## 🐛 Troubleshooting

### Problem: "Cannot find module" error

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Problem: "Supabase connection failed"

**Solution:**
1. Check your `.env.local` file
2. Verify the URL and key are correct
3. Make sure there are no extra spaces
4. Restart the dev server (Ctrl+C and `npm run dev`)

### Problem: "Database table does not exist"

**Solution:**
1. Go to Supabase SQL Editor
2. Run the `supabase/schema.sql` file again
3. Check if all tables were created successfully

### Problem: Port 3000 already in use

**Solution:**
```bash
# Use a different port
PORT=3001 npm run dev
```

### Problem: Build errors during npm install

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete package-lock.json
rm package-lock.json

# Reinstall
npm install
```

## 🔐 Security Best Practices

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Use strong passwords** for your Supabase project
3. **Enable Row Level Security** (already configured in schema)
4. **Keep dependencies updated**:
   ```bash
   npm outdated
   npm update
   ```

## 🚀 Next Steps

Now that your app is running:

1. **Add Your Content**
   - Upload your collected school books to Supabase Storage
   - Add TNPSC answer keys as study materials
   - Create questions from your collected data

2. **Customize the App**
   - Change colors in `app/globals.css`
   - Update app name in `.env.local`
   - Add your logo to `public/` folder

3. **Deploy to Production**
   - See [README.md](README.md) for deployment instructions
   - Deploy to Vercel (free and easy)

## 📞 Getting Help

If you encounter issues:

1. **Check the error message** - It usually tells you what's wrong
2. **Google the error** - Most issues have solutions online
3. **Check the logs** - Look in terminal for detailed errors
4. **Restart everything**:
   ```bash
   # Stop the server (Ctrl+C)
   # Close terminal
   # Open new terminal
   npm run dev
   ```

## ✨ Success!

Congratulations! 🎉 Your TNPSC/SSC Education App is now running!

You have successfully:
- ✅ Installed all required software
- ✅ Set up Supabase database
- ✅ Configured the application
- ✅ Run the app locally
- ✅ Created a test account

**வெற்றி பெறுக! நல்வாழ்த்துக்கள்!** 🎓

---

**Need more help?**
- Read the full [README.md](README.md)
- Check the database schema in `supabase/schema.sql`
- Review the code in `app/` folder
