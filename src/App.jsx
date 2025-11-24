import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import View from './Pages/View'
import Edit from './Pages/Edit'

function App() {
  return (
    <Routes>
      <Route index element={<Navigate to="profile" replace />} />
      <Route path="profile" element={<View/>} />
      <Route path="edit" element={<Edit/>} />
    </Routes>
  )
}

export default App
