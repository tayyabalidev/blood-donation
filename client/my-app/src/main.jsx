import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './scss/index.scss'
import { BrowserRouter } from 'react-router-dom'
import { theme } from './Customization/CustomTheme';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import 'sweetalert2/src/sweetalert2.scss'
import ScrollToTop from './components/ScrollToTop.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme} >
      <CssBaseline />
      <BrowserRouter>
      <ScrollToTop />
        <Toaster
          position="top-center"
          reverseOrder={true}
        />
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
)
