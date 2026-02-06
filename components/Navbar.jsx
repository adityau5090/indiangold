'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SignInButton, SignUpButton,SignOutButton, UserButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useUser } from '@clerk/nextjs';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const router = useRouter();
      const { user, isLoaded } = useUser();
    
      const currentUser = user?.emailAddresses[0]?.emailAddress;
    
      const ADMIN_EMAIL = "indiangoldhealthcare@gmail.com" || "ayus135os@gmail.com"
      // console.log(ADMIN_EMAIL)
    
      const adminUser = ADMIN_EMAIL.includes(currentUser);
    //   console.log(adminUser);

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                            Indian Gold Health Care
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:ml-6 md:flex md:space-x-4">
                        <Link href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Home
                        </Link>
                        <Link href="/category" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Categories
                        </Link>
                        {adminUser && (
                            <Link href="/add-product" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Add Product
                            </Link>
                        )}

                        <div className='flex gap-2'>
                            <SignedOut>
                        
                                <SignInButton>
                                    <button className="bg-gray-800 hover:bg-gray-900 text-white cursor-pointer font-bold px-2 rounded-lg ">
                                        Sign In
                                    </button>
                                </SignInButton>
                                <SignUpButton>
                                    <button className="bg-gray-800 hover:bg-gray-900 text-white cursor-pointer font-bold px-2 rounded-lg">
                                        Sign Up
                                    </button>
                                </SignUpButton>
                            
                        </SignedOut>
                        <SignedIn>
                            <div className="flex items-center gap-2">
                                <UserButton />
                            </div>
                        </SignedIn>
                        </div>


                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass-effect absolute w-full bg-white border-b border-gray-100" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link
                            href="/"
                            onClick={() => setIsOpen(false)}
                            className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            href="/category"
                            onClick={() => setIsOpen(false)}
                            className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                        >
                            Categories
                        </Link>
                        {adminUser && (
                            <Link
                            href="/add-product"
                            onClick={() => setIsOpen(false)}
                            className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                        >
                            Add Product
                        </Link>
                        )}

                        <SignedOut>
                        
                                <SignInButton>
                                    <button className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-1 px-3 rounded-lg ">
                                        Sign In
                                    </button>
                                </SignInButton>
                                <SignUpButton>
                                    <button className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-1 px-3 rounded-lg">
                                        Sign Up
                                    </button>
                                </SignUpButton>
                            
                        </SignedOut>
                        <SignedIn>
                            <div className="flex items-center space-x-4 max-w-5xl ml-auto  justify-end">
                                <UserButton />
                            </div>
                        </SignedIn>
                    </div>
                </div>
            )}
        </nav>
    );
}
