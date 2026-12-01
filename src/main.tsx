import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store'
import App from './App'
import './index.css'
import './i18n/i18n.ts'

// Initialize mock data for presentation purposes
import { setUseMockData } from './utils/mockApi'

// Always use mock data for the presentation
setUseMockData(true)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
)
