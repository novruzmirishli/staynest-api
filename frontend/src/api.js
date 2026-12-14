export const API_BASE_URL = 'http://localhost:8080'

export async function apiRequest(endpoint, options = {}) {
  const { skipAuth = false, ...fetchOptions } = options
  const token = localStorage.getItem('staynest-token')

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      ...(!skipAuth && token
        ? { Authorization: `Bearer ${token}` }
        : {}),
      ...fetchOptions.headers,
    },
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      result.error?.message ||
      result.error ||
      result.message ||
      'Something went wrong. Please try again.'
    )
  }

  return result
}

export function getUserFromToken(token) {
  const payload = token.split('.')[1]

  const decoded = JSON.parse(
    atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
  )

  return {
    id: decoded.sub,
    email: decoded.email,
    role: decoded.role,
    name: decoded.email.split('@')[0],
  }
}

export async function getProperties() {
  const result = await apiRequest('/api/v1/properties', {
  skipAuth: true,
})

  return result.data.map((property) => {
    const propertyType = (
      property.propertyType || property.type || 'PROPERTY'
    ).toUpperCase()

    const typeLabels = {
      APARTMENT: 'Apartment',
      VILLA: 'Villa',
      HOUSE: 'House',
    }

    const imageCandidates = [
      property.image,
      ...(property.images || []),
    ]

    const image = imageCandidates.find(
      (url) => url && /^https?:\/\//i.test(url)
    )

    return {
      ...property,
      price: Number(property.price ?? property.pricePerNight ?? 0),
      type: typeLabels[propertyType] || 'Property',
      location:
        property.location ||
        [property.district, property.city].filter(Boolean).join(', ') ||
        property.city ||
        'Azerbaijan',
      image:
        image ||
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
      rating: null,
    }
  })
}
