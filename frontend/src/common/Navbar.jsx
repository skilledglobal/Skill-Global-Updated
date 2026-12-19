import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../Images/logo.webp'
import Register from '../components/Register.jsx'
import SignIn from '../components/SignIn.jsx'
import { useAuth } from '../lib/useAuth.js'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  
  return (
    <nav className="sticky left-0 top-0 z-50 min-h-20 w-full border-b border-amber-400/70 bg-gradient-to-r from-sky-200 via-sky-100 to-sky-300 text-slate-800 shadow-[0_8px_30px_rgba(14,165,233,0.22)] backdrop-blur-xl">
      <div className="max-w-7xl w-full flex flex-wrap items-center justify-between mx-auto p-3 sm:p-4 gap-2 md:h-20">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img 
            src={logo} 
            className="ml-1 h-12 w-12 rounded-full object-cover shadow-[0_0_18px_rgba(245,205,92,0.45)] ring-2 ring-amber-400/90 sm:ml-2 sm:h-14 sm:w-14" 
            alt="Skilled Global Logo" 
          />
          <span className="self-center whitespace-nowrap text-base font-bold tracking-wide text-amber-700 sm:text-xl">
            Skilled Global
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMenuOpen((open) => !open)}
          type="button" 
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg p-2 text-sm text-amber-700 transition hover:bg-amber-300/40 hover:text-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-400 md:hidden" 
          aria-controls="navbar-default" 
          aria-expanded={menuOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14"/>
          </svg>
        </button>

        {/* Navigation Links */}
        <div className={`${menuOpen ? 'block' : 'hidden'} w-full max-h-[calc(100vh-5.5rem)] overflow-y-auto md:overflow-visible md:max-h-none md:block md:w-auto`} id="navbar-default">
          <ul className="mt-2 flex flex-col items-stretch rounded-lg border border-amber-300/80 bg-sky-50/95 p-4 font-medium shadow-xl md:mt-0 md:flex-row md:items-center md:space-x-3 md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:space-x-4 xl:space-x-5 rtl:space-x-reverse">
            
            <li className="transition-transform duration-200 md:hover:scale-110">
              <Link 
                onClick={() => setMenuOpen(false)} 
                to="/" 
                className="block rounded-lg px-3 py-3 text-slate-800 transition-colors hover:bg-amber-200/60 hover:text-amber-800 md:py-2 md:hover:bg-transparent md:hover:text-amber-700 md:p-0"
              >
                Home
              </Link>
            </li>

            <li className="transition-transform duration-200 md:hover:scale-110">
              <Link 
                onClick={() => setMenuOpen(false)} 
                to="/about" 
                className="block rounded-lg px-3 py-3 text-slate-800 transition-colors hover:bg-amber-200/60 hover:text-amber-800 md:py-2 md:hover:bg-transparent md:hover:text-amber-700 md:p-0"
              >
                About Us
              </Link>
            </li>

            {/* Services - <Link to="/services"> use kiya */}
            <li className="transition-transform duration-200 md:hover:scale-110">
              <Link 
                onClick={() => setMenuOpen(false)} 
                to="/services" 
                className="block rounded-lg px-3 py-3 text-slate-800 transition-colors hover:bg-amber-200/60 hover:text-amber-800 md:py-2 md:hover:bg-transparent md:hover:text-amber-700 md:p-0"
              >
                Services
              </Link>
            </li>

            <li className="transition-transform duration-200 md:hover:scale-110">
              <Link 
                onClick={() => setMenuOpen(false)} 
                to="/skilled-talent" 
                className="block rounded-lg px-3 py-3 text-slate-800 transition-colors hover:bg-amber-200/60 hover:text-amber-800 md:py-2 md:hover:bg-transparent md:hover:text-amber-700 md:p-0"
              >
                Skilled Talent
              </Link>
            </li>

            <li className="transition-transform duration-200 md:hover:scale-110">
              <Link 
                onClick={() => setMenuOpen(false)} 
                to="/partners" 
                className="block rounded-lg px-3 py-3 text-slate-800 transition-colors hover:bg-amber-200/60 hover:text-amber-800 md:py-2 md:hover:bg-transparent md:hover:text-amber-700 md:p-0"
              >
                Partner With Us
              </Link>
            </li>

            <li className="transition-transform duration-200 md:hover:scale-110">
              <Link 
                onClick={() => setMenuOpen(false)} 
                to="/our-partner" 
                className="block rounded-lg px-3 py-3 text-slate-800 transition-colors hover:bg-amber-200/60 hover:text-amber-800 md:py-2 md:hover:bg-transparent md:hover:text-amber-700 md:p-0"
              >
                Our Partner
              </Link>
            </li>

           <li className="transition-transform duration-200 md:hover:scale-110">
              <Link 
                onClick={() => setMenuOpen(false)} 
                to="/skilled-ventures" 
                className="block rounded-lg px-3 py-3 text-slate-800 transition-colors hover:bg-amber-200/60 hover:text-amber-800 md:py-2 md:hover:bg-transparent md:hover:text-amber-700 md:p-0"
              >
                Skilled Ventures
              </Link>
            </li>     

            <li className="transition-transform duration-200 md:hover:scale-110">
              <Link 
                onClick={() => setMenuOpen(false)} 
                to="/contact" 
                className="block rounded-lg px-3 py-3 text-slate-800 transition-colors hover:bg-amber-200/60 hover:text-amber-800 md:py-2 md:hover:bg-transparent md:hover:text-amber-700 md:p-0"
              >
                Contact
              </Link>
            </li>

          </ul>
          <div className="flex items-center gap-2 rounded-b-lg border-t border-amber-300/70 bg-sky-50/95 px-1 pb-2 pt-3 md:hidden">
            {user ? (
              <>
                <span className="flex-1 truncate text-sm font-medium text-slate-800">Hi, {user.name}</span>
                {user.role === 'admin' && (
                  <Link to="/admin" className="rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-200/60">Admin</Link>
                )}
                <button
                type="button"
                onClick={logout}
                className="cursor-pointer rounded-lg bg-blue-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Sign out
              </button>
              </>
            ) : (
              <>
                <div className="flex-1 [&>button]:w-full [&>button]:font-sans [&>button]:tracking-wide">
                  <SignIn />
                </div>
                <div className="flex-1 [&>button]:w-full [&>button]:font-sans [&>button]:tracking-wide">
                  <Register />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 [&>button]:font-sans [&>button]:tracking-wide">
          {user ? (
            <>
              <span className="max-w-[10rem] truncate text-sm font-medium text-slate-800">Hi, {user.name}</span>
              {user.role === 'admin' && (
                <Link to="/admin" className="rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-200/60">Admin</Link>
              )}
              <button
                type="button"
                onClick={logout}
                className="cursor-pointer rounded-lg bg-blue-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <SignIn />
              <Register />
            </>
          )}
        </div>
      </div>
    </nav>
  )
}