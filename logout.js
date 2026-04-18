import { supabase } from './supabase'

// Check if user is logged in
const { data: { session } } = await supabase.auth.getSession()
console.log(session?.user)

// Log out
const handleLogout = async () => {
  await supabase.auth.signOut()
  window.location.href = '/login'
}

// Listen for auth changes (great for React context)
supabase.auth.onAuthStateChange((event, session) => {
  console.log(event, session?.user)
})