import { Link } from 'react-router-dom'

function JobCard({ job, deleteJob }) {

  const applyJob = () => {
    alert('Application Submitted Successfully')
  }

  return (

    <div className='col-md-6 col-lg-4 mb-4'>

      <div className='card shadow border-0 h-100'>

        <div className='card-body'>

          <h3 className='text-secondary mb-3'>
            {job.title}
          </h3>

          <p>
            <strong>Industry:</strong> {job.industry}
          </p>

          <p>
            <strong>Payscale:</strong> {job.payscale}
          </p>

          <p>
            <strong>Experience:</strong> {job.experience} Years
          </p>

          <p>
            <strong>Joining Date:</strong> {job.joiningDate}
          </p>

          <div className='d-flex gap-2 mt-3'>

            <button
              className='btn btn-info'
              onClick={applyJob}
            >
              Apply
            </button>

            <Link
              to={`/editjob/${job.id}`}
              className='btn btn-secondary'
            >
              Edit
            </Link>

            <button
              className='btn btn-danger'
              onClick={() => deleteJob(job.id)}
            >
              Delete
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default JobCard