import React, { useState } from 'react'

const Login = () => {

  const [state, setState] = useState('Sign up')

  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHolder = async (event) => {
    event.preventDefault()
    // Handle form submission logic here
  }

  return (
    <form onSubmit={onSubmitHolder} className="min-h-[80vh] flex items-center justify-center p-4">

      {/* FIXED: Removed the typo min-w-0[340px] and added a clean min-width gap-4 structure */}
      <div className='flex flex-col gap-4 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg bg-white'>
        
        <div className='w-full'>
          <p className='text-2xl font-semibold text-zinc-800'>{state === 'Sign up' ? "Create Account" : "Login"}</p>
          {/* FIXED: Match casing 'Sign up' */}
          <p className='text-xs text-zinc-400 mt-1'> Please {state === 'Sign up' ? "sign up" : "log in"} to book appointment</p>
        </div>

        {/* FIXED: Full Name input now correctly maps to 'name' state and uses onChange */}
        {state === 'Sign up' && (
          <div className='w-full'>
            <p className='font-medium mb-1'>Full Name</p>
            <input 
              className='border border-zinc-300 rounded w-full p-2' 
              type="text" 
              onChange={(e) => setName(e.target.value)} 
              value={name} 
              required
            />
          </div>
        )}

        {/* FIXED: Email input now correctly maps to 'email' state and uses onChange */}
        <div className='w-full'>
          <p className='font-medium mb-1'>Email</p>
          <input 
            className='border border-zinc-300 rounded w-full p-2' 
            type="email" 
            onChange={(e) => setEmail(e.target.value)} 
            value={email} 
            required
          />
        </div>

        {/* FIXED: Password input now correctly maps to 'password' state and uses onChange */}
        <div className='w-full'>
          <p className='font-medium mb-1'>Password</p>
          <input 
            className='border border-zinc-300 rounded w-full p-2' 
            type="password" 
            onChange={(e) => setPassword(e.target.value)} 
            value={password} 
            required
          />
        </div>

        <button type="submit" className='bg-blue-400 hover:bg-blue-500 transition-colors text-white w-full py-2.5 rounded-md text-base mt-2 font-medium'>
          {state === 'Sign up' ? "Create Account" : "Login"}
        </button>

        {/* FIXED: Match casing 'Sign up' for state verification toggle */}
        {state === 'Sign up' ? (
          <p className='text-xs mt-1 text-center w-full'>
            Already have an account?{' '}
            <span onClick={() => setState('Login')} className='text-blue-400 underline cursor-pointer font-medium'>
              Login here
            </span>
          </p>
        ) : (
          <p className='text-xs mt-1 text-center w-full'>
            Create a new account?{' '}
            <span onClick={() => setState('Sign up')} className='text-blue-400 underline cursor-pointer font-medium'>
              click here
            </span>
          </p>
        )}

      </div>

    </form>
  )
}

export default Login