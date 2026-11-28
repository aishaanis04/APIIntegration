
import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { getProduct } from '../services/ProductService'

function Product() {

  // Store weather API response
  const [product, setProduct] = useState(null)

  // Track API loading status
  const [loading, setLoading] = useState(true)

  // Store error message
  const [error, setError] = useState('')

  // Run API request when component loads
  useEffect(() => {

    async function loadProduct() {
      try {
        setLoading(true)
        setError('')

        // Call GET API function from ProductService
        const data = await getProduct()

        // Store API response in state
        const productList = Array.isArray(data) ? data :(data?.products ?? [])
        setProduct(productList)

      } catch (err) {
        setError(err.message)

      } finally {
        setLoading(false)
      }
    }

    loadProduct()

  }, [])

  return (
    <div className="product-page">
      
      <div className="container py-5">

        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            Product Dashboard
          </h1>

          <p className="text-muted">
            Available Products
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div
              className="spinner-border text-primary"
              role="status"
            >
              <span className="visually-hidden">
                Loading...
              </span>
            </div>

            <p className="mt-3">
              Fetching product information...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        {/* Product Data */}
        {product && !loading && !error && (
          <>
            <div className="text-center mb-4">
              <h3>Shop Now</h3>
            </div>

            <div className="row g-4">
              {product.map((item) => (
               <ProductCard
                key={item.id}
                title={item.title}
                price={item.price}
                stock={item.stock}
                thumbnail={item.thumbnail}
                 brand={item.brand}
                category={item.category}
                rating={item.rating}
                availabilityStatus={item.availabilityStatus}
                    />
                  ))}
               </div>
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

export default Product
