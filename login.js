import { supabase } from './supabase'

const form = document.querySelector('#login-form')

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const email = form.email.value
  const password = form.password.value

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    alert('Login failed: ' + error.message)
  } else {
    console.log('Logged in user:', data.user)
    window.location.href = '/dashboard'
  }
})