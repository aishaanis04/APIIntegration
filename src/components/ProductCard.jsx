function ProductCard({
  title,
  price,
  stock,
  thumbnail,
  brand,
  category,
  rating,
  availabilityStatus,
}) {
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div className="card product-card shadow-sm h-100">
        <div className="card-body text-center d-flex flex-column justify-content-between">
          <div>
            {thumbnail && (
              <div className="product-image mb-3">
                <img
                  src={thumbnail}
                  alt={title}
                  className="img-fluid rounded"
                  style={{ maxHeight: '140px', objectFit: 'contain' }}
                />
              </div>
            )}

            {category && (
              <span className="badge bg-light text-dark border mb-2 text-uppercase">
                {category}
              </span>
            )}

            <h5 className="card-title mt-1">
              {title}
            </h5>

            {brand && (
              <p className="text-muted small mb-2">
                {brand}
              </p>
            )}
          </div>

          <div>
            <h4 className="text-primary fw-bold mb-1">
              ${price}
            </h4>

            <p className="text-muted small mb-1">
              Stock: {stock} {availabilityStatus ? `(${availabilityStatus})` : ''}
            </p>

            {rating !== undefined && (
              <p className="small text-warning mb-0">
                ★ {rating} / 5
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard