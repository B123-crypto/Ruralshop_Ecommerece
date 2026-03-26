import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import router from './route/index.jsx'
import { Toaster } from 'react-hot-toast'

// Redux
import { Provider } from 'react-redux'
import { store } from './store/store'

// ✅ Global Context
import GlobalProvider from './provider/GlobalProvider'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <GlobalProvider>
      <Toaster />
      <RouterProvider router={router} />
    </GlobalProvider>
  </Provider>
)