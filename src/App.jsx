import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import ContentWrapper from './components/ContentWrapper'
import AppRoutes from './routes/AppRoutes'
import './App.css'

export default function App(){
  const [sidebarOpen, setSidebarOpen] = useState(true)
  return (
    <div className={`app ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <button className="toggle-button" onClick={()=>setSidebarOpen(s=>!s)} aria-label="Toggle menu">☰</button>
      <Sidebar isOpen={sidebarOpen} />
      <ContentWrapper sidebarOpen={sidebarOpen}>
        <AppRoutes />
      </ContentWrapper>
    </div>
  )
}
