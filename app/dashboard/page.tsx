import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import DashboardClient from './dashboard-client'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Fetch exam categories
  const { data: categories } = await supabase
    .from('exam_categories')
    .select('*')
    .eq('is_active', true)
    .order('order_index')

  // Fetch recent test attempts
  const { data: recentAttempts } = await supabase
    .from('test_attempts')
    .select(`
      *,
      test:tests(*)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5)

  return (
    <DashboardClient
      user={user}
      profile={profile}
      categories={categories || []}
      recentAttempts={recentAttempts || []}
    />
  )
}
