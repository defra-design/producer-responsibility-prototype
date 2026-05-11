import React from 'react'
import ReactDOM from 'react-dom/client'
import EPRServiceBlueprint from './EPRServiceBlueprint'
import PasswordProtection from './PasswordProtection'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PasswordProtection>
      <EPRServiceBlueprint />
    </PasswordProtection>
  </React.StrictMode>,
)