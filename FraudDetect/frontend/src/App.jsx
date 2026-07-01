import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/global/Header'
import Home from './components/pages/Home'
import ModelTryItOutPage from './components/pages/ModelTryItOutPage'
import PageNotFound from './components/pages/PageNotFound'


function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div>
          <Header />
          <Home />
        </div>
      )
    },
    {
      path: "/modeltryitout",
      element: (
        <div>
          <Header />
          <ModelTryItOutPage />
        </div>
      )
    },
    // Wildcard route for handling 404 (Page Not Found)
    {
      path: '*',
      element: (
        <div>
          <Header/>
          <PageNotFound/>
        </div>
      )
    }
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App
