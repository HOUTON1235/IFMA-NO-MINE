import React from 'react'
import './ContentWrapper.css'

export default function ContentWrapper({ children, sidebarOpen=true }){
  return <main className={`content-wrapper ${sidebarOpen? 'with-sidebar':'full'}`}>{children}</main>
}
