function Footer() {

  return (

    <footer className='bg-dark text-white mt-5 py-4'>

      <div className='container'>

        <div className='row align-items-center'>

          {/* LEFT */}
          <div className='col-md-6 text-center text-md-start mb-3 mb-md-0'>

            <h5 className='fw-bold'>
              Job Portal
            </h5>

            <p className='mb-0 text-light'>
              Find your dream job easily.
            </p>

          </div>

          {/* RIGHT */}
          <div className='col-md-6 text-center text-md-end'>

            <p className='mb-1'>
              📧 support@jobportal.com
            </p>

            <p className='mb-0'>
              © 2026 All Rights Reserved
            </p>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer