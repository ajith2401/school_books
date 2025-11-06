import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xqvnntpgpcnggcyispcc.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhxdm5udHBncGNuZ2djeWlzcGNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NTcxNTgsImV4cCI6MjA3ODAzMzE1OH0.lH-6aaIiRX8wMbt3zArbzO3JYapw7FdK0z4zb2YvJQI'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  console.log('🔍 Testing Supabase connection...\n')

  try {
    // Test 1: Check if we can connect
    console.log('1. Testing connection to Supabase...')
    const { data, error } = await supabase.from('exam_categories').select('count')

    if (error) {
      if (error.message.includes('does not exist')) {
        console.log('❌ Database tables not found!')
        console.log('📋 Action Required: Run the database schema in Supabase SQL Editor')
        console.log('   File: supabase/schema.sql\n')
        return
      }
      throw error
    }

    console.log('✅ Connection successful!\n')

    // Test 2: Check exam categories
    console.log('2. Checking exam categories...')
    const { data: categories, error: catError } = await supabase
      .from('exam_categories')
      .select('*')
      .limit(5)

    if (catError) throw catError

    if (categories && categories.length > 0) {
      console.log(`✅ Found ${categories.length} exam categories:`)
      categories.forEach(cat => {
        console.log(`   - ${cat.name_english} (${cat.name_tamil})`)
      })
    } else {
      console.log('⚠️  No exam categories found (this is normal for new setup)')
    }
    console.log('')

    // Test 3: Check subjects
    console.log('3. Checking subjects...')
    const { data: subjects, error: subError } = await supabase
      .from('subjects')
      .select('*')
      .limit(5)

    if (subError) throw subError

    if (subjects && subjects.length > 0) {
      console.log(`✅ Found ${subjects.length} subjects:`)
      subjects.forEach(sub => {
        console.log(`   - ${sub.name_english} (${sub.name_tamil})`)
      })
    } else {
      console.log('⚠️  No subjects found (this is normal for new setup)')
    }
    console.log('')

    // Test 4: Check questions
    console.log('4. Checking questions...')
    const { data: questions, error: qError } = await supabase
      .from('questions')
      .select('count')

    if (qError) throw qError

    console.log(`✅ Database is ready! Questions in database: ${questions?.length || 0}\n`)

    console.log('🎉 All tests passed! Your app is ready to use.\n')
    console.log('Next steps:')
    console.log('1. Run: npm run dev')
    console.log('2. Open: http://localhost:3000')
    console.log('3. Create an account and start using the app!\n')

  } catch (error) {
    console.error('❌ Error:', error.message)
    console.log('\n📋 Troubleshooting:')
    console.log('1. Make sure you ran supabase/schema.sql in Supabase SQL Editor')
    console.log('2. Check your .env.local file has correct credentials')
    console.log('3. Verify your Supabase project is active\n')
  }
}

testConnection()
