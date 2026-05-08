import JobForm from '../components/JobForm'

function AddJob({ addJob }) {

  return (

    <div className='container my-4'>

      <div className='row justify-content-center'>

        <div className='col-md-7 col-lg-6'>

          <div className='card border-0 shadow rounded-4 overflow-hidden'>

            {/* HEADER */}
            <div className='bg-info text-white text-center py-3'>

              <h3 className='fw-bold mb-1'>
                Add New Job
              </h3>

              <p className='small mb-0'>
                Create new job opportunity
              </p>

            </div>

            {/* FORM */}
            <div className='card-body p-4'>

              <JobForm addJob={addJob} />

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default AddJob