import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import TestsClient from './tests-client'

export default async function TestsPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch all published tests with categories and subjects
  const { data: tests } = await supabase
    .from('tests')
    .select(`
      *,
      category:exam_categories(*),
      subject:subjects(*)
    `)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  // Fetch categories for filtering
  const { data: categories } = await supabase
    .from('exam_categories')
    .select('*')
    .eq('is_active', true)
    .order('order_index')

  return (
    <TestsClient
      tests={tests || []}
      categories={categories || []}
      user={user}
    />
  )
}
