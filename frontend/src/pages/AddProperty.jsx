import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest } from '../api'

function AddProperty() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    propertyType: 'APARTMENT',
    city: '',
    district: '',
    rooms: '',
    area: '',
    guests: '',
    image: '',
    amenities: '',
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      type: form.propertyType,
      propertyType: form.propertyType,
      city: form.city.trim(),
      district: form.district.trim() || null,
      rooms: form.rooms ? Number(form.rooms) : null,
      area: form.area ? Number(form.area) : null,
      guests: form.guests ? Number(form.guests) : null,
      image: form.image.trim() || null,
      amenities: form.amenities
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    }

    try {
      await apiRequest('/api/v1/properties', {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      navigate('/my-properties')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/my-properties" className="auth-brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>

        <h1>Add a property</h1>
        <p className="auth-subtitle">
          Share your place with guests looking for their next stay.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="property-title">Property title</label>
          <input
            id="property-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Modern apartment in Baku"
            minLength={3}
            maxLength={100}
            required
          />

          <label htmlFor="property-description">Description</label>
          <textarea
            id="property-description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe your property..."
            minLength={10}
            maxLength={1000}
            rows={4}
            required
          />

          <label htmlFor="property-price">Price per night (USD)</label>
          <input
            id="property-price"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="e.g. 75"
            required
          />

          <label htmlFor="property-type">Property type</label>
          <select
            id="property-type"
            name="propertyType"
            value={form.propertyType}
            onChange={handleChange}
          >
            <option value="APARTMENT">Apartment</option>
            <option value="HOUSE">House</option>
            <option value="VILLA">Villa</option>
          </select>

          <label htmlFor="property-city">City</label>
          <input
            id="property-city"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="e.g. Baku"
            required
          />

          <label htmlFor="property-district">District (optional)</label>
          <input
            id="property-district"
            name="district"
            value={form.district}
            onChange={handleChange}
            placeholder="e.g. Nasimi"
          />

          <label htmlFor="property-rooms">Number of rooms</label>
          <input
            id="property-rooms"
            name="rooms"
            type="number"
            min="1"
            value={form.rooms}
            onChange={handleChange}
            placeholder="e.g. 3"
          />

          <label htmlFor="property-area">Area (m²)</label>
          <input
            id="property-area"
            name="area"
            type="number"
            min="1"
            value={form.area}
            onChange={handleChange}
            placeholder="e.g. 90"
          />

          <label htmlFor="property-guests">Maximum guests</label>
          <input
            id="property-guests"
            name="guests"
            type="number"
            min="1"
            value={form.guests}
            onChange={handleChange}
            placeholder="e.g. 4"
          />

          <label htmlFor="property-image">Main image URL (optional)</label>
          <input
            id="property-image"
            name="image"
            type="url"
            value={form.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />

          <label htmlFor="property-amenities">
            Amenities (separate with commas)
          </label>
          <input
            id="property-amenities"
            name="amenities"
            value={form.amenities}
            onChange={handleChange}
            placeholder="Wi-Fi, Parking, Air conditioning"
          />

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? 'Adding property...' : 'Add property'}
          </button>
        </form>

        <p className="auth-switch">
          <Link to="/my-properties">← Back to My Properties</Link>
        </p>
      </div>
    </div>
  )
}

export default AddProperty
