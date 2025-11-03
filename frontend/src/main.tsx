import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {Provider} from "react-redux"
import { store } from './store/Store.tsx'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(

    <Provider store={store}>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}> 
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
       <App />
    </BrowserRouter>
    </QueryClientProvider>
    </GoogleOAuthProvider>
    </Provider>
  
)
