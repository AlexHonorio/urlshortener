import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { AuthProvider } from './contexts/authContext.tsx'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Login from './components/userLogin.tsx'
import UserRegister from './components/userRegister.tsx'
import UserProfile from './pages/UserProfile.tsx'


const router = createBrowserRouter([
  {path: "/", element: <App/>},
  {path: "/login", element: <Login/>},
  {path: "/register", element: <UserRegister/>},
  {path: "/profile", element: <UserProfile/>},
  {path: "*", element: <p>Page not found</p>},

]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}/>
    </AuthProvider>
    
  </StrictMode>,
)
