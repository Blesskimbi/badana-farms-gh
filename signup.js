import { supabase } from './supabase'

const form = document.querySelector('#signup-form')

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const email = form.email.value
  const password = form.password.value

  const { data, error } = await supabase.auth.signUp({ email, password })

  if (error) {
    console.error('Sign-up failed:', error.message)
    alert(error.message)
  } else {
    alert('Check your email to confirm your account!')
  }
})