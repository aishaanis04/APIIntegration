function UserCard({
  firstName,
  lastName,
  email,
  phone,
  image,
  role,
  company,
  address,
}) {
  const fullName = `${firstName || ''} ${lastName || ''}`.trim()
  const details = [email, phone, address?.city].filter(Boolean)

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div className="card user-card shadow-sm h-100">
        <div className="card-body text-center d-flex flex-column justify-content-between">
          <div>
            {image && (
              <div className="user-image mb-3">
                <img
                  src={image}
                  alt={fullName}
                  className="img-fluid rounded-circle"
                  style={{ width: '90px', height: '90px', objectFit: 'cover' }}
                />
              </div>
            )}

            {role && (
              <span className="badge bg-light text-dark border mb-2 text-uppercase">
                {role}
              </span>
            )}

            <h5 className="card-title mt-1">
              {fullName}
            </h5>

            {company?.name && (
              <p className="text-muted small mb-2">
                {company.name}
              </p>
            )}
          </div>

          <div>
            {details.map((item, index) => (
              <p key={index} className="text-muted small mb-1 text-break">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserCard