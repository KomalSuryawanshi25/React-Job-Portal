import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function JobForm({ addJob, existingJob, updateJob }) {

  const navigate = useNavigate()

  const [title, setTitle] = useState(
    existingJob?.title || ''
  )

  const [industry, setIndustry] = useState(
    existingJob?.industry || ''
  )

  const [payscale, setPayscale] = useState(
    existingJob?.payscale || ''
  )

  const [experience, setExperience] = useState(
    existingJob?.experience || ''
  )

  const [joiningDate, setJoiningDate] = useState(
    existingJob?.joiningDate || ''
  )

  const handleSubmit = (e) => {

    e.preventDefault()

    const jobData = {
      id: existingJob ? existingJob.id : Date.now(),
      title,
      industry,
      payscale,
      experience,
      joiningDate,
    }

    if (existingJob) {

      updateJob(jobData)
      alert('Job Updated Successfully')

    } else {

      addJob(jobData)
      alert('Job Added Successfully')

    }

    navigate('/')
  }

  return (

    <form onSubmit={handleSubmit}>

      

      <div className='mb-3'>

        <label className='form-label'>
          Job Title
        </label>

        <input
          type='text'
          className='form-control'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

      </div>

      <div className='mb-3'>

        <label className='form-label'>
          Industry
        </label>

        <input
          type='text'
          className='form-control'
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          required
        />

      </div>

      <div className='mb-3'>

        <label className='form-label'>
          Payscale
        </label>

        <input
          type='text'
          className='form-control'
          value={payscale}
          onChange={(e) => setPayscale(e.target.value)}
          required
        />

      </div>

      <div className='mb-3'>

        <label className='form-label'>
          Experience Required
        </label>

        <input
          type='number'
          className='form-control'
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          required
        />

      </div>

      <div className='mb-4'>

        <label className='form-label'>
          Joining Date
        </label>

        <input
          type='date'
          className='form-control'
          value={joiningDate}
          onChange={(e) => setJoiningDate(e.target.value)}
          required
        />

      </div>

      <button className='btn btn-info w-100'>
        {existingJob ? 'Update Job' : 'Add Job'}
      </button>

    </form>
  )
}

export default JobForm