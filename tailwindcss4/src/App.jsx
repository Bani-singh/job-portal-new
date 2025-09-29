ReadableStreamDefaultController
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home.jsx'
import ApplyJob from './pages/ApplyJob.jsx'
import Application from './pages/Application.jsx'
import RecruiterLogin from './components/RecruiterLogin.jsx'
import { AppContext } from './contexts/AppContext.jsx'
import { useContext } from 'react'
import Dashboard from './pages/Dashboard.jsx'
import ManageJob from './pages/ManageJob.jsx'
import AddJob from './pages/AddJob.jsx'
import ViewApplication from './pages/ViewApplication.jsx'
import 'quill/dist/quill.snow.css'
const App = () => {

  const {showRecruiterLogin} = useContext(AppContext)
  return (
    <div>
    { showRecruiterLogin && <RecruiterLogin />}
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/apply-job/:id' element={<ApplyJob />} />
      <Route path='/application' element={<Application />} />
      <Route path='/dashboard' element={<Dashboard/>}>
         <Route path='add-job' element={<AddJob/>}/>
         <Route path='manage-jobs' element={<ManageJob/>}/>
         <Route path='view-applications' element={<ViewApplication/>}/>
        </Route>
    </Routes>
    </div>
  )
}

export default App