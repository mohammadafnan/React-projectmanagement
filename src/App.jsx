import './App.css'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard/dashboard.jsx'
import Project from './pages/Projects/project.jsx'
import Tasks  from './pages/Task/task.jsx'
import Users  from './pages/User/user.jsx'


function App({ isSidebarOpen }) {
  return (
    <Routes>
      <Route path='/' element={<Dashboard isOpen={isSidebarOpen}/>} />
      <Route path='/Projects' element={<Project isOpen={isSidebarOpen}/>} />
      <Route path='/Tasks' element={<Tasks isOpen={isSidebarOpen}/>} />
      <Route path='/Users' element={<Users isOpen={isSidebarOpen}/>} />

    </Routes>
  )
}

export default App
