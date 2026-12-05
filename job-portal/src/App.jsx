import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import AddJob from './pages/AddJob'
import EditJob from './pages/EditJob'
import Footer from './components/Footer'

const defaultJobs = [

  {
    id: 1,
    title: 'Frontend Developer',
    industry: 'Information Technology',
    payscale: '6 LPA',
    experience: 2,
    joiningDate: '2026-06-15',
  },

  {
    id: 2,
    title: 'ReactJS Developer',
    industry: 'Software Development',
    payscale: '8 LPA',
    experience: 3,
    joiningDate: '2026-07-10',
  },

  {
    id: 3,
    title: 'Backend Developer',
    industry: 'Technology',
    payscale: '10 LPA',
    experience: 4,
    joiningDate: '2026-08-01',
  },

  {
    id: 4,
    title: 'UI/UX Designer',
    industry: 'Design',
    payscale: '5 LPA',
    experience: 1,
    joiningDate: '2026-06-25',
  },

  {
    id: 5,
    title: 'Full Stack Developer',
    industry: 'Software Engineering',
    payscale: '12 LPA',
    experience: 5,
    joiningDate: '2026-09-05',
  },

  {
    id: 6,
    title: 'Java Developer',
    industry: 'IT Services',
    payscale: '7 LPA',
    experience: 2,
    joiningDate: '2026-07-20',
  },

]

function App() {

  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem('jobs')
    return saved ? JSON.parse(saved) : defaultJobs
  })

  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(jobs))
  }, [jobs])

  const addJob = (newJob) => {
    setJobs([...jobs, newJob])
  }

  const deleteJob = (id) => {
    const filteredJobs = jobs.filter(
      (job) => job.id !== id
    )

    setJobs(filteredJobs)
  }

  const updateJob = (updatedJob) => {

    const updatedJobs = jobs.map((job) =>
      job.id === updatedJob.id
        ? updatedJob
        : job
    )

    setJobs(updatedJobs)
  }

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              jobs={jobs}
              deleteJob={deleteJob}
            />
          }
        />

        <Route
          path="/addjob"
          element={
            <AddJob
              addJob={addJob}
            />
          }
        />

        <Route
          path="/editjob/:id"
          element={
            <EditJob
              jobs={jobs}
              updateJob={updateJob}
            />
          }
        />

      </Routes>

    <Footer />
    </BrowserRouter>
  )
}

export default App