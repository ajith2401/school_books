-- TNPSC/SSC Education App Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USER PROFILES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
  preferred_language TEXT DEFAULT 'tamil' CHECK (preferred_language IN ('tamil', 'english')),
  subscription_type TEXT DEFAULT 'free' CHECK (subscription_type IN ('free', 'basic', 'premium')),
  subscription_expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- EXAM CATEGORIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS exam_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_tamil TEXT NOT NULL,
  name_english TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description_tamil TEXT,
  description_english TEXT,
  icon TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- SUBJECTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID REFERENCES exam_categories(id) ON DELETE CASCADE,
  name_tamil TEXT NOT NULL,
  name_english TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description_tamil TEXT,
  description_english TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TOPICS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS topics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  name_tamil TEXT NOT NULL,
  name_english TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description_tamil TEXT,
  description_english TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- QUESTIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID REFERENCES exam_categories(id) ON DELETE CASCADE,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
  question_tamil TEXT NOT NULL,
  question_english TEXT NOT NULL,
  option_a_tamil TEXT NOT NULL,
  option_a_english TEXT NOT NULL,
  option_b_tamil TEXT NOT NULL,
  option_b_english TEXT NOT NULL,
  option_c_tamil TEXT NOT NULL,
  option_c_english TEXT NOT NULL,
  option_d_tamil TEXT NOT NULL,
  option_d_english TEXT NOT NULL,
  correct_answer TEXT NOT NULL CHECK (correct_answer IN ('A', 'B', 'C', 'D')),
  explanation_tamil TEXT,
  explanation_english TEXT,
  difficulty TEXT DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  marks INTEGER DEFAULT 1,
  negative_marks DECIMAL(3,2) DEFAULT 0.25,
  year INTEGER,
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TESTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS tests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_tamil TEXT NOT NULL,
  title_english TEXT NOT NULL,
  description_tamil TEXT,
  description_english TEXT,
  category_id UUID REFERENCES exam_categories(id) ON DELETE CASCADE,
  subject_id UUID REFERENCES subjects(id) ON DELETE SET NULL,
  test_type TEXT DEFAULT 'practice' CHECK (test_type IN ('practice', 'mock', 'previous_year', 'custom')),
  duration_minutes INTEGER NOT NULL,
  total_marks INTEGER NOT NULL,
  passing_marks INTEGER,
  total_questions INTEGER NOT NULL,
  is_published BOOLEAN DEFAULT FALSE,
  show_answers BOOLEAN DEFAULT TRUE,
  shuffle_questions BOOLEAN DEFAULT FALSE,
  shuffle_options BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TEST QUESTIONS JUNCTION TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS test_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  test_id UUID REFERENCES tests(id) ON DELETE CASCADE,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(test_id, question_id)
);

-- ============================================
-- USER TEST ATTEMPTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS test_attempts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  test_id UUID REFERENCES tests(id) ON DELETE CASCADE,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  submitted_at TIMESTAMP WITH TIME ZONE,
  duration_seconds INTEGER,
  total_questions INTEGER NOT NULL,
  attempted_questions INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  wrong_answers INTEGER DEFAULT 0,
  skipped_questions INTEGER DEFAULT 0,
  score DECIMAL(5,2) DEFAULT 0,
  percentage DECIMAL(5,2) DEFAULT 0,
  status TEXT DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- USER ANSWERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  attempt_id UUID REFERENCES test_attempts(id) ON DELETE CASCADE,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  selected_answer TEXT CHECK (selected_answer IN ('A', 'B', 'C', 'D', NULL)),
  is_correct BOOLEAN,
  marks_obtained DECIMAL(4,2) DEFAULT 0,
  time_spent_seconds INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(attempt_id, question_id)
);

-- ============================================
-- STUDY MATERIALS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS study_materials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID REFERENCES exam_categories(id) ON DELETE CASCADE,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
  title_tamil TEXT NOT NULL,
  title_english TEXT NOT NULL,
  description_tamil TEXT,
  description_english TEXT,
  material_type TEXT CHECK (material_type IN ('pdf', 'video', 'article', 'notes', 'ebook')),
  file_url TEXT,
  file_size INTEGER,
  thumbnail_url TEXT,
  is_free BOOLEAN DEFAULT TRUE,
  download_count INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  created_by UUID REFERENCES profiles(id),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- CURRENT AFFAIRS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS current_affairs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_tamil TEXT NOT NULL,
  title_english TEXT NOT NULL,
  content_tamil TEXT NOT NULL,
  content_english TEXT NOT NULL,
  category TEXT CHECK (category IN ('national', 'international', 'sports', 'science', 'economy', 'awards', 'books_authors', 'other')),
  date DATE NOT NULL,
  source_url TEXT,
  image_url TEXT,
  is_important BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES profiles(id),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- USER PROGRESS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  topic_id UUID REFERENCES topics(id) ON DELETE CASCADE,
  total_questions_attempted INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  accuracy_percentage DECIMAL(5,2) DEFAULT 0,
  time_spent_minutes INTEGER DEFAULT 0,
  last_practiced_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, topic_id)
);

-- ============================================
-- USER BOOKMARKS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_bookmarks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, question_id)
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX IF NOT EXISTS idx_questions_category ON questions(category_id);
CREATE INDEX IF NOT EXISTS idx_questions_subject ON questions(subject_id);
CREATE INDEX IF NOT EXISTS idx_questions_topic ON questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty);
CREATE INDEX IF NOT EXISTS idx_test_attempts_user ON test_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_test_attempts_test ON test_attempts(test_id);
CREATE INDEX IF NOT EXISTS idx_user_answers_attempt ON user_answers(attempt_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_user ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_study_materials_category ON study_materials(category_id);
CREATE INDEX IF NOT EXISTS idx_study_materials_subject ON study_materials(subject_id);
CREATE INDEX IF NOT EXISTS idx_current_affairs_date ON current_affairs(date);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE current_affairs ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_bookmarks ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can view and update their own profile
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Public read access for exam categories, subjects, topics
CREATE POLICY "Anyone can view exam categories" ON exam_categories FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Anyone can view subjects" ON subjects FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Anyone can view topics" ON topics FOR SELECT USING (is_active = TRUE);

-- Questions: Public read for active questions
CREATE POLICY "Anyone can view active questions" ON questions FOR SELECT USING (is_active = TRUE);

-- Tests: Public read for published tests
CREATE POLICY "Anyone can view published tests" ON tests FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Anyone can view test questions" ON test_questions FOR SELECT USING (TRUE);

-- Test attempts: Users can manage their own attempts
CREATE POLICY "Users can view own attempts" ON test_attempts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own attempts" ON test_attempts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own attempts" ON test_attempts FOR UPDATE USING (auth.uid() = user_id);

-- User answers: Users can manage their own answers
CREATE POLICY "Users can view own answers" ON user_answers FOR SELECT USING (
  EXISTS (SELECT 1 FROM test_attempts WHERE test_attempts.id = user_answers.attempt_id AND test_attempts.user_id = auth.uid())
);
CREATE POLICY "Users can insert own answers" ON user_answers FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM test_attempts WHERE test_attempts.id = user_answers.attempt_id AND test_attempts.user_id = auth.uid())
);
CREATE POLICY "Users can update own answers" ON user_answers FOR UPDATE USING (
  EXISTS (SELECT 1 FROM test_attempts WHERE test_attempts.id = user_answers.attempt_id AND test_attempts.user_id = auth.uid())
);

-- Study materials: Public read for active materials
CREATE POLICY "Anyone can view active study materials" ON study_materials FOR SELECT USING (is_active = TRUE);

-- Current affairs: Public read for active entries
CREATE POLICY "Anyone can view active current affairs" ON current_affairs FOR SELECT USING (is_active = TRUE);

-- User progress: Users can view and update their own progress
CREATE POLICY "Users can view own progress" ON user_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own progress" ON user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own progress" ON user_progress FOR UPDATE USING (auth.uid() = user_id);

-- User bookmarks: Users can manage their own bookmarks
CREATE POLICY "Users can view own bookmarks" ON user_bookmarks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own bookmarks" ON user_bookmarks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own bookmarks" ON user_bookmarks FOR DELETE USING (auth.uid() = user_id);

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply update_updated_at trigger to relevant tables
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_exam_categories_updated_at BEFORE UPDATE ON exam_categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_subjects_updated_at BEFORE UPDATE ON subjects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_topics_updated_at BEFORE UPDATE ON topics FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_questions_updated_at BEFORE UPDATE ON questions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tests_updated_at BEFORE UPDATE ON tests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_study_materials_updated_at BEFORE UPDATE ON study_materials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_current_affairs_updated_at BEFORE UPDATE ON current_affairs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_progress_updated_at BEFORE UPDATE ON user_progress FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- SAMPLE DATA FOR TESTING
-- ============================================

-- Insert sample exam categories
INSERT INTO exam_categories (name_tamil, name_english, slug, description_tamil, description_english) VALUES
('குரூப் 1', 'Group 1', 'group-1', 'தமிழ்நாடு பொது சேவை குரூப் 1 தேர்வு', 'Tamil Nadu Public Service Group 1 Exam'),
('குரூப் 2', 'Group 2', 'group-2', 'தமிழ்நாடு பொது சேவை குரூப் 2 தேர்வு', 'Tamil Nadu Public Service Group 2 Exam'),
('குரூப் 2A', 'Group 2A', 'group-2a', 'தமிழ்நாடு பொது சேவை குரூப் 2A தேர்வு', 'Tamil Nadu Public Service Group 2A Exam'),
('குரூப் 4', 'Group 4', 'group-4', 'தமிழ்நாடு பொது சேவை குரூப் 4 தேர்வு', 'Tamil Nadu Public Service Group 4 Exam'),
('வாவ் (VAO)', 'VAO', 'vao', 'கிராம நிர்வாக அலுவலர் தேர்வு', 'Village Administrative Officer Exam'),
('SSC CGL', 'SSC CGL', 'ssc-cgl', 'பணியாளர் தேர்வாணையம் - CGL', 'Staff Selection Commission - Combined Graduate Level'),
('SSC CHSL', 'SSC CHSL', 'ssc-chsl', 'பணியாளர் தேர்வாணையம் - CHSL', 'Staff Selection Commission - Combined Higher Secondary Level');

-- Insert sample subjects
INSERT INTO subjects (category_id, name_tamil, name_english, slug)
SELECT id, 'பொது தமிழ்', 'General Tamil', 'general-tamil' FROM exam_categories WHERE slug = 'group-4';

INSERT INTO subjects (category_id, name_tamil, name_english, slug)
SELECT id, 'பொது ஆங்கிலம்', 'General English', 'general-english' FROM exam_categories WHERE slug = 'group-4';

INSERT INTO subjects (category_id, name_tamil, name_english, slug)
SELECT id, 'பொது அறிவு', 'General Knowledge', 'general-knowledge' FROM exam_categories WHERE slug = 'group-4';

INSERT INTO subjects (category_id, name_tamil, name_english, slug)
SELECT id, 'எண்கணிதம்', 'Arithmetic', 'arithmetic' FROM exam_categories WHERE slug = 'group-4';

INSERT INTO subjects (category_id, name_tamil, name_english, slug)
SELECT id, 'பகுத்தறிவு', 'Reasoning', 'reasoning' FROM exam_categories WHERE slug = 'group-4';

-- Success message
SELECT 'Database schema created successfully!' AS message;
