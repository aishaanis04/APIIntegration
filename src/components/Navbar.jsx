import { Link } from 'react-router-dom'

function Navbar() {

  return (

    <nav className="navbar navbar-expand-lg custom-navbar navbar-dark">

      <div className="container">

        <Link className="navbar-brand" to="/">
          Product Listing and Student Directory App
        </Link>

        <div className="navbar-nav">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/products">
            Product
          </Link>

          <Link className="nav-link" to="/users">
            Users
          </Link>

        </div>

      </div>

    </nav>

  )
}

export default Navbar