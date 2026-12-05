import { useParams } from 'react-router-dom'
import JobForm from '../components/JobForm'

function EditJob({ jobs, updateJob }) {

  const { id } = useParams()

  const existingJob = jobs.find(
    (job) => job.id === Number(id)
  )

  return (

    <div className='container my-4'>

      <div className='row justify-content-center'>

        <div className='col-md-7 col-lg-6'>

          <div className='card shadow border-0 rounded-4 overflow-hidden'>

           
           


            <div className='card-body p-4'>

              <JobForm
                existingJob={existingJob}
                updateJob={updateJob}
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default EditJob