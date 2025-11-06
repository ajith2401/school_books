# 🚀 Quick Start Guide - Your App is Ready!

Your TNPSC/SSC Education App is configured and ready to use!

## ✅ What's Already Done

- ✅ Supabase credentials configured
- ✅ Environment variables set up
- ✅ Application built successfully
- ✅ Ready to run locally

## 📋 Next Steps

### Step 1: Set Up Your Database (IMPORTANT!)

Before running the app, you MUST set up the database tables:

1. **Go to your Supabase Dashboard**
   - Open: https://supabase.co/dashboard
   - Select your project: `xqvnntpgpcnggcyispcc`

2. **Run the Database Schema**
   - Click **"SQL Editor"** in the left sidebar
   - Click **"New query"** button
   - Open the file `supabase/schema.sql` from this project
   - Copy ALL the contents (it's a long file!)
   - Paste into the SQL editor
   - Click **"Run"** (or press Ctrl+Enter)
   - Wait for it to complete (~10 seconds)

3. **Verify Success**
   - You should see: "Success. No rows returned"
   - Go to **"Table Editor"** and you should see tables like:
     - `profiles`
     - `exam_categories`
     - `questions`
     - `tests`
     - `study_materials`
     - etc.

### Step 2: Test Database Connection

```bash
# Run the database connection test
npm run test:db
```

You should see output like:
```
🔍 Testing Supabase connection...

1. Testing connection to Supabase...
✅ Connection successful!

2. Checking exam categories...
✅ Found 7 exam categories:
   - Group 1 (குரூப் 1)
   - Group 2 (குரூப் 2)
   ...

🎉 All tests passed! Your app is ready to use.
```

### Step 3: Run the Application

```bash
# Start the development server
npm run dev
```

The app will be available at: **http://localhost:3000**

### Step 4: Create Your First Account

1. Open http://localhost:3000 in your browser
2. Click **"Get Started"** or **"Sign Up"**
3. Fill in:
   - Full Name: Your name
   - Email: your@email.com
   - Password: (minimum 6 characters)
   - Language: Tamil or English
4. Click **"Create Account"**
5. You'll be redirected to the dashboard!

## 📚 Adding Your School Books and Answer Keys

You mentioned you have school books and TNPSC answer keys. Here's how to add them:

### Option 1: Via Supabase Dashboard (Easiest)

**Upload Files:**
1. Go to Supabase Dashboard → **Storage**
2. Create a new bucket called `study-materials`
3. Set it to **Public** (for easy access)
4. Upload your PDF files (school books, answer keys)

**Add to Database:**
1. Go to **Table Editor** → `study_materials`
2. Click **"Insert row"**
3. Fill in:
   - `category_id`: Select from exam_categories (e.g., Group 4)
   - `subject_id`: Select relevant subject
   - `title_tamil`: Book name in Tamil
   - `title_english`: Book name in English
   - `material_type`: Select `pdf`
   - `file_url`: Copy the public URL from Storage
   - `is_free`: Check if free or premium
4. Click **"Save"**

### Option 2: Bulk Upload via SQL

```sql
-- Example: Add a study material
INSERT INTO study_materials (
  category_id,
  subject_id,
  title_tamil,
  title_english,
  description_tamil,
  description_english,
  material_type,
  file_url,
  is_free
) VALUES (
  (SELECT id FROM exam_categories WHERE slug = 'group-4' LIMIT 1),
  (SELECT id FROM subjects WHERE slug = 'general-tamil' LIMIT 1),
  '6th வகுப்பு தமிழ்',
  '6th Standard Tamil',
  'Complete textbook with all chapters',
  'Complete textbook with all chapters',
  'pdf',
  'https://xqvnntpgpcnggcyispcc.supabase.co/storage/v1/object/public/study-materials/6th-tamil.pdf',
  true
);
```

## 📝 Adding Questions from Answer Keys

### Method 1: Manual Entry (Via Dashboard)

1. Go to **Table Editor** → `questions`
2. Click **"Insert row"**
3. Fill in all fields:
   - Category, Subject, Topic
   - Question in Tamil & English
   - Options A, B, C, D in both languages
   - Correct Answer (A, B, C, or D)
   - Explanation in both languages
   - Difficulty level

### Method 2: Bulk Import (Recommended for many questions)

Create a CSV or Excel file with your questions:

```csv
category,subject,question_tamil,question_english,option_a_tamil,option_a_english,option_b_tamil,option_b_english,option_c_tamil,option_c_english,option_d_tamil,option_d_english,correct_answer,explanation_tamil,explanation_english
group-4,general-tamil,தமிழ்நாட்டின் தலைநகர்?,What is the capital of Tamil Nadu?,சென்னை,Chennai,மதுரை,Madurai,கோவை,Coimbatore,திருச்சி,Trichy,A,சென்னை தமிழ்நாட்டின் தலைநகரம்,Chennai is the capital
```

Then import via Supabase Dashboard → Table Editor → Import CSV

## 🎯 Creating Tests

### Create a Test via SQL:

```sql
-- 1. Create a new test
INSERT INTO tests (
  title_tamil,
  title_english,
  description_tamil,
  description_english,
  category_id,
  test_type,
  duration_minutes,
  total_marks,
  total_questions,
  is_published
) VALUES (
  'குரூப் 4 மாதிரி தேர்வு 1',
  'Group 4 Mock Test 1',
  'முழுமையான மாதிரி தேர்வு',
  'Complete mock test',
  (SELECT id FROM exam_categories WHERE slug = 'group-4'),
  'mock',
  120,
  100,
  100,
  true
) RETURNING id;

-- 2. Add questions to the test
-- Copy the test ID from above, then:
INSERT INTO test_questions (test_id, question_id, order_index)
SELECT
  'test-id-from-above',
  id,
  ROW_NUMBER() OVER (ORDER BY created_at)
FROM questions
WHERE category_id = (SELECT id FROM exam_categories WHERE slug = 'group-4')
LIMIT 100;
```

## 🚀 What You Can Do Now

1. **Browse the App**
   - Explore the beautiful landing page
   - Check out the dashboard
   - See exam categories

2. **Add Content**
   - Upload your school books to Supabase Storage
   - Add questions from your answer keys
   - Create mock tests

3. **Customize**
   - Change colors in `app/globals.css`
   - Update app name in `.env.local`
   - Add your logo

4. **Deploy**
   - Deploy to Vercel (it's free!)
   - Share with students
   - Start collecting users!

## 📊 Sample Data Already Included

The schema includes sample data:
- ✅ 7 Exam Categories (Group 1, 2, 2A, 4, VAO, SSC CGL, SSC CHSL)
- ✅ 5 Sample Subjects for Group 4
- ✅ Database structure ready for 40,000+ questions

## 🐛 Troubleshooting

**Issue: "Table does not exist"**
- Solution: You forgot to run `supabase/schema.sql`. Go back to Step 1!

**Issue: "Connection failed"**
- Solution: Check your internet connection and Supabase project status

**Issue: "Build errors"**
- Solution: Run `rm -rf .next && npm run build`

## 📞 Need Help?

1. Check `README.md` for detailed documentation
2. Check `SETUP.md` for step-by-step setup guide
3. Run `npm run test:db` to diagnose database issues

## 🎉 Success Checklist

- [ ] Database schema installed (Step 1)
- [ ] Database connection test passed (Step 2)
- [ ] App running at http://localhost:3000 (Step 3)
- [ ] Created a test account (Step 4)
- [ ] Can see dashboard
- [ ] Exam categories are visible
- [ ] Ready to add content!

---

**வெற்றி பெறுக! நல்வாழ்த்துக்கள்!** 🎓

Your app is ready to serve 15.88 lakh+ TNPSC candidates!

**Next:** Start adding your collected school books and answer keys! 📚
