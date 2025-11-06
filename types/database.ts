// Database Types for TNPSC/SSC Education App

export type UserRole = 'student' | 'teacher' | 'admin'
export type Language = 'tamil' | 'english'
export type SubscriptionType = 'free' | 'basic' | 'premium'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type TestType = 'practice' | 'mock' | 'previous_year' | 'custom'
export type Answer = 'A' | 'B' | 'C' | 'D'
export type AttemptStatus = 'in_progress' | 'completed' | 'abandoned'
export type MaterialType = 'pdf' | 'video' | 'article' | 'notes' | 'ebook'
export type CurrentAffairsCategory = 'national' | 'international' | 'sports' | 'science' | 'economy' | 'awards' | 'books_authors' | 'other'

export interface Profile {
  id: string
  email: string
  full_name?: string
  phone?: string
  avatar_url?: string
  role: UserRole
  preferred_language: Language
  subscription_type: SubscriptionType
  subscription_expires_at?: string
  created_at: string
  updated_at: string
}

export interface ExamCategory {
  id: string
  name_tamil: string
  name_english: string
  slug: string
  description_tamil?: string
  description_english?: string
  icon?: string
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Subject {
  id: string
  category_id: string
  name_tamil: string
  name_english: string
  slug: string
  description_tamil?: string
  description_english?: string
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
  category?: ExamCategory
}

export interface Topic {
  id: string
  subject_id: string
  name_tamil: string
  name_english: string
  slug: string
  description_tamil?: string
  description_english?: string
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
  subject?: Subject
}

export interface Question {
  id: string
  category_id: string
  subject_id: string
  topic_id?: string
  question_tamil: string
  question_english: string
  option_a_tamil: string
  option_a_english: string
  option_b_tamil: string
  option_b_english: string
  option_c_tamil: string
  option_c_english: string
  option_d_tamil: string
  option_d_english: string
  correct_answer: Answer
  explanation_tamil?: string
  explanation_english?: string
  difficulty: Difficulty
  marks: number
  negative_marks: number
  year?: number
  is_active: boolean
  created_by?: string
  created_at: string
  updated_at: string
  category?: ExamCategory
  subject?: Subject
  topic?: Topic
}

export interface Test {
  id: string
  title_tamil: string
  title_english: string
  description_tamil?: string
  description_english?: string
  category_id: string
  subject_id?: string
  test_type: TestType
  duration_minutes: number
  total_marks: number
  passing_marks?: number
  total_questions: number
  is_published: boolean
  show_answers: boolean
  shuffle_questions: boolean
  shuffle_options: boolean
  created_by?: string
  created_at: string
  updated_at: string
  category?: ExamCategory
  subject?: Subject
  questions?: Question[]
}

export interface TestAttempt {
  id: string
  user_id: string
  test_id: string
  started_at: string
  submitted_at?: string
  duration_seconds?: number
  total_questions: number
  attempted_questions: number
  correct_answers: number
  wrong_answers: number
  skipped_questions: number
  score: number
  percentage: number
  status: AttemptStatus
  created_at: string
  test?: Test
  user_answers?: UserAnswer[]
}

export interface UserAnswer {
  id: string
  attempt_id: string
  question_id: string
  selected_answer?: Answer
  is_correct?: boolean
  marks_obtained: number
  time_spent_seconds: number
  created_at: string
  question?: Question
}

export interface StudyMaterial {
  id: string
  category_id: string
  subject_id: string
  topic_id?: string
  title_tamil: string
  title_english: string
  description_tamil?: string
  description_english?: string
  material_type: MaterialType
  file_url?: string
  file_size?: number
  thumbnail_url?: string
  is_free: boolean
  download_count: number
  view_count: number
  created_by?: string
  is_active: boolean
  created_at: string
  updated_at: string
  category?: ExamCategory
  subject?: Subject
  topic?: Topic
}

export interface CurrentAffair {
  id: string
  title_tamil: string
  title_english: string
  content_tamil: string
  content_english: string
  category: CurrentAffairsCategory
  date: string
  source_url?: string
  image_url?: string
  is_important: boolean
  created_by?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface UserProgress {
  id: string
  user_id: string
  subject_id: string
  topic_id: string
  total_questions_attempted: number
  correct_answers: number
  accuracy_percentage: number
  time_spent_minutes: number
  last_practiced_at?: string
  created_at: string
  updated_at: string
  subject?: Subject
  topic?: Topic
}

export interface UserBookmark {
  id: string
  user_id: string
  question_id: string
  notes?: string
  created_at: string
  question?: Question
}
