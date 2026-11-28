import { useState, useEffect } from 'react'
import UserCard from '../components/UserCard'
import { getUsers } from '../services/UserService'

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true)
        setError('')

        const data = await getUsers()
        setUsers(data.users ?? [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  return (
    <div className="users-page">

      <div className="container py-5">
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            User Directory
          </h1>

          <p className="text-muted">
            Available Users
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>

            <p className="mt-3">
              Fetching user information...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        {/* User Data */}
        {!loading && !error && (
          <>
            {users.length === 0 ? (
              <div className="alert alert-info text-center">
                No users available.
              </div>
            ) : (
              <div className="row g-4">
               {users.map((user) => (
               <UserCard key={user.id} {...user} />
              ))}
            </div>
            )}
          </>
        )}
      </div>

      <footer className="text-center text-muted py-4">
        <small>
          Rights Reserved to Product Listing And User Directory App
        </small>
      </footer>
    </div>
  )
}

export default Users