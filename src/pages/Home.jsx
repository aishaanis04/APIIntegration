import {Link} from 'react-router-dom'

function Home(){
    return(
  <div className="card custom-card">
  <h5 className="card-header custom-header">Featured</h5>
  <div className="card-body">
    <h2 className="card-title">Welcome</h2>
    <p className="card-text">Manage Products and People in One Place.</p>
    <Link to="/products" className="btn btn-primary">
          Shop Now
     </Link>
    </div>
    </div>
    )
}
export default Home