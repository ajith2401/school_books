'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Profile, ExamCategory, TestAttempt } from '@/types/database'
import { formatDate, calculatePercentage, getGradeFromPercentage } from '@/lib/utils'

interface Props {
  user: any
  profile: Profile | null
  categories: ExamCategory[]
  recentAttempts: (TestAttempt & { test?: any })[]
}

export default function DashboardClient({ user, profile, categories, recentAttempts }: Props) {
  const [language, setLanguage] = useState<'tamil' | 'english'>(profile?.preferred_language || 'tamil')
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'tamil' ? 'english' : 'tamil')
  }

  // Calculate stats
  const totalAttempts = recentAttempts.length
  const completedTests = recentAttempts.filter(a => a.status === 'completed').length
  const averageScore = completedTests > 0
    ? recentAttempts.filter(a => a.status === 'completed').reduce((sum, a) => sum + a.percentage, 0) / completedTests
    : 0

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
              <Link href="/dashboard" className="text-blue-600 font-medium">Dashboard</Link>
              <Link href="/tests" className="text-gray-600 hover:text-blue-600 transition">Tests</Link>
              <Link href="/study" className="text-gray-600 hover:text-blue-600 transition">Study Materials</Link>
              <Link href="/current-affairs" className="text-gray-600 hover:text-blue-600 transition">Current Affairs</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <button
                onClick={toggleLanguage}
                className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
              >
                {language === 'tamil' ? 'த' : 'EN'}
              </button>
              <div className="relative group">
                <button className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border hidden group-hover:block">
                  <div className="p-3 border-b">
                    <p className="font-semibold text-gray-900">{profile?.full_name}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <div className="py-2">
                    <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      Profile Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {profile?.full_name || 'Student'}! 👋
          </h2>
          <p className="text-gray-600">
            {language === 'tamil'
              ? 'உங்கள் கற்றல் பயணத்தைத் தொடரலாம்'
              : 'Continue your learning journey'}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📝</span>
              </div>
              <span className="text-sm text-gray-500">Total</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">{completedTests}</h3>
            <p className="text-sm text-gray-600 mt-1">Tests Completed</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
              <span className="text-sm text-gray-500">Avg</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">{Math.round(averageScore)}%</h3>
            <p className="text-sm text-gray-600 mt-1">Average Score</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <span className="text-sm text-gray-500">Progress</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">0</h3>
            <p className="text-sm text-gray-600 mt-1">Questions Solved</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
              <span className="text-sm text-gray-500">Rank</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">-</h3>
            <p className="text-sm text-gray-600 mt-1">Your Rank</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Exam Categories */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl p-6 shadow-sm border mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                {language === 'tamil' ? 'தேர்வு வகைகள்' : 'Exam Categories'}
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/tests?category=${category.slug}`}
                    className="border-2 border-gray-200 rounded-xl p-4 hover:border-blue-500 hover:shadow-md transition group"
                  >
                    <h4 className="font-bold text-gray-900 mb-1 group-hover:text-blue-600">
                      {language === 'tamil' ? category.name_tamil : category.name_english}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'tamil' ? category.description_tamil : category.description_english}
                    </p>
                  </Link>
                ))}
                {categories.length === 0 && (
                  <div className="col-span-2 text-center py-8 text-gray-500">
                    No exam categories available yet
                  </div>
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                {language === 'tamil' ? 'சமீபத்திய செயல்பாடு' : 'Recent Activity'}
              </h3>
              {recentAttempts.length > 0 ? (
                <div className="space-y-4">
                  {recentAttempts.map((attempt) => {
                    const { grade, color } = getGradeFromPercentage(attempt.percentage)
                    return (
                      <div key={attempt.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">
                            {language === 'tamil' ? attempt.test?.title_tamil : attempt.test?.title_english}
                          </h4>
                          <p className="text-sm text-gray-600">{formatDate(attempt.created_at)}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${color}`}>{Math.round(attempt.percentage)}%</p>
                          <p className="text-sm text-gray-600">{grade} Grade</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <p className="mb-4">No tests taken yet</p>
                  <Link href="/tests" className="text-blue-600 hover:text-blue-700 font-semibold">
                    Browse Available Tests →
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 text-white shadow-lg">
              <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  href="/tests"
                  className="block bg-white/10 backdrop-blur-sm rounded-lg p-3 hover:bg-white/20 transition"
                >
                  <p className="font-semibold">📝 Take a Test</p>
                  <p className="text-sm text-blue-100">Start practicing now</p>
                </Link>
                <Link
                  href="/study"
                  className="block bg-white/10 backdrop-blur-sm rounded-lg p-3 hover:bg-white/20 transition"
                >
                  <p className="font-semibold">📚 Study Materials</p>
                  <p className="text-sm text-blue-100">Access PDFs & notes</p>
                </Link>
                <Link
                  href="/current-affairs"
                  className="block bg-white/10 backdrop-blur-sm rounded-lg p-3 hover:bg-white/20 transition"
                >
                  <p className="font-semibold">📰 Current Affairs</p>
                  <p className="text-sm text-blue-100">Stay updated</p>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-bold text-gray-900 mb-4">Study Streak 🔥</h3>
              <div className="text-center">
                <p className="text-4xl font-bold text-orange-500 mb-2">0</p>
                <p className="text-sm text-gray-600">Days in a row</p>
              </div>
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-600 text-center">
                  Complete a test today to start your streak!
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6">
              <h3 className="font-bold text-amber-900 mb-2">🎁 Upgrade to Premium</h3>
              <p className="text-sm text-amber-800 mb-4">
                Unlock all features and get unlimited access to all tests
              </p>
              <button className="w-full bg-amber-600 text-white py-2 rounded-lg font-semibold hover:bg-amber-700 transition">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
