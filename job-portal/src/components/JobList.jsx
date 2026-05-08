import JobCard from './JobCard'

function JobList({ jobs, deleteJob }) {

  return (

    <div className='container my-5'>

      <div className='row'>

        {
          jobs.length === 0 ? (

            <h2 className='text-center text-danger'>
              No Jobs Available
            </h2>

          ) : (

            jobs.map((job) => (

              <JobCard
                key={job.id}
                job={job}
                deleteJob={deleteJob}
              />

            ))

          )
        }

      </div>

    </div>
  )
}

export default JobList