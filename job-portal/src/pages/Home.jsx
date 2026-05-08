import { Link } from 'react-router-dom'
import JobList from '../components/JobList'

function Home({ jobs, deleteJob }) {

  return (

    <>

      {/* HERO SECTION */}
      <div className='bg-dark text-white py-5'>

        <div className='container text-center'>

          <h1 className='display-4 fw-bold mb-3'>
            Find Your Dream Job
          </h1>

          <p className='lead mb-4'>
            Explore latest job opportunities and grow your career.
          </p>

          <Link
            to='/addjob'
            className='btn btn-primary btn-lg px-4'
          >
            Add Job
          </Link>

        </div>

      </div>

      {/* JOB SECTION */}
      <div className='container my-5'>

        <div className='text-center mb-4'>

          <h2 className='fw-bold'>
            Latest Job Openings
          </h2>

          <p className='text-muted'>
            Recently added jobs
          </p>

        </div>

        <JobList
          jobs={jobs}
          deleteJob={deleteJob}
        />

      </div>

    </>
  )
}

export default Home