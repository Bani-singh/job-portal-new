import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import {AppContextProvider} from './contexts/AppContext.jsx'
import { ClerkProvider } from '@clerk/clerk-react'
//const PUBLISHABLE_KEY = 'test_...'; // or 'pk_test_...'
//const PUBLISHABLE_KEY = 'pk_live_...'; // your real production key

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key')
}


createRoot(document.getElementById('root')).render(
  <ClerkProvider  publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
  <BrowserRouter>
  <AppContextProvider>
 <App />
  </AppContextProvider>
  </BrowserRouter>
  </ClerkProvider>,
)
