import '../styles/Navbar.css'

function Navbar(){
    return(
        <>
            <nav id='navbar' className='navbar fixed-top'>
  		        <div className='container-fluid'>
    		        <form id='form_search' className='d-flex' role='search'>
      			        <input className='form-control me-2' type='search' placeholder='Buscar...' aria-label='Search' />
      				        <button id='button_search' className='btn btn-outline-success' type='submit'>
						        <i id='logo-search' className='fa-solid fa-magnifying-glass'></i>
					        </button>
    		        </form>
  		        </div>
	        </nav>
        </>
    )
}

export default Navbar