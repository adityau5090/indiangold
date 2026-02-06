"use client"

import React from 'react'
import { useUser } from '@clerk/nextjs'

const CurrentUser = () => {
    const { user } = useUser();
    console.log("Current User:", user); // Log the user object to see its structure
  return (
    <div>
      <div className='text-gray-600'>
        {user ? (
          <div>
            <p>Name: {user.firstName} {user.lastName}</p>
            <p>Email: {user.emailAddresses[0]?.emailAddress}</p>
          </div>
        ) : (
          <p>No user is currently signed in.</p>
        )}
      </div>
    </div>
  )
}

export default CurrentUser
