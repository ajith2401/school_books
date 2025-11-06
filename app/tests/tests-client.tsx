'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Test, ExamCategory } from '@/types/database'

interface Props {
  tests: (Test & { category?: ExamCategory })[]
  categories: ExamCategory[]
  user: any
}

export default function TestsClient({ tests, categories, user }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedType, setSelectedType] = useState<string>('all')
  const [language, setLanguage] = useState<'tamil' | 'english'>('tamil')
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  // Filter tests
  const filteredTests = tests.filter(test => {
    if (selectedCategory !== 'all' && test.category_id !== selectedCategory) return false
    if (selectedType !== 'all' && test.test_type !== selectedType) return false
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <div>
                <h1 className="font-bold text-lg text-gray-900">TNPSC & SSC</h1>
                <p className="text-xs text-gray-600">Education App</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 transition">Dashboard</Link>
              <Link href="/tests" className="text-blue-600 font-medium">Tests</Link>
              <Link href="/study" className="text-gray-600 hover:text-blue-600 transition">Study Materials</Link>
              <Link href="/current-affairs" className="text-gray-600 hover:text-blue-600 transition">Current Affairs</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLanguage(prev => prev === 'tamil' ? 'english' : 'tamil')}
                className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
              >
                {language === 'tamil' ? 'த' : 'EN'}
              </button>
              <button onClick={handleLogout} className="text-sm text-gray-600 hover:text-red-600">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {language === 'tamil' ? 'தேர்வுகள்' : 'Available Tests'}
          </h2>
          <p className="text-gray-600">
            {language === 'tamil'
              ? 'உங்கள் தயாரிப்பைத் தொடங்குங்கள்'
              : 'Choose a test and start your preparation'}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'tamil' ? 'தேர்வு வகை' : 'Exam Category'}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {language === 'tamil' ? cat.name_tamil : cat.name_english}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'tamil' ? 'சோதனை வகை' : 'Test Type'}
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="practice">Practice Tests</option>
                <option value="mock">Mock Exams</option>
                <option value="previous_year">Previous Year</option>
                <option value="custom">Custom Tests</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tests Grid */}
        {filteredTests.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTests.map((test) => (
              <div key={test.id} className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-2">
                        {test.test_type.replace('_', ' ').toUpperCase()}
                      </span>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">
                        {language === 'tamil' ? test.title_tamil : test.title_english}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {language === 'tamil'
                          ? test.category?.name_tamil
                          : test.category?.name_english}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-gray-500">Questions</p>
                      <p className="text-lg font-bold text-gray-900">{test.total_questions}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Duration</p>
                      <p className="text-lg font-bold text-gray-900">{test.duration_minutes}m</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Marks</p>
                      <p className="text-lg font-bold text-gray-900">{test.total_marks}</p>
                    </div>
                  </div>

                  <Link
                    href={`/tests/${test.id}`}
                    className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    {language === 'tamil' ? 'தொடங்கு' : 'Start Test'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Tests Available</h3>
            <p className="text-gray-600 mb-6">
              {language === 'tamil'
                ? 'இந்த வகையில் தேர்வுகள் எதுவும் கிடைக்கவில்லை'
                : 'No tests match your current filters'}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all')
                setSelectedType('all')
              }}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
