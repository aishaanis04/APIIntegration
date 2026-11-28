
const API_URL ='https://dummyjson.com/products'

// GET: Fetch current product information
export async function getProduct() {
  const response = await fetch(API_URL)

  // Check if the HTTP response was successful
  if (!response.ok) {
    throw new Error('Unable to fetch product data')
  }

  // Convert JSON response into JavaScript data
  const data = await response.json()

  return data
}
