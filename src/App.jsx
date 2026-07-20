import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/personal-loan" element={<Navigate to="/?type=personal-loan" replace />} />
      <Route path="/mortgage" element={<Navigate to="/?type=mortgage" replace />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}

export default App
