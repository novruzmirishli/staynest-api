import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiRequest } from '../api'

function EditProperty() {
  const { id } = useParams()
  const navigate = useNavigate()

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

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const result = await apiRequest(`/api/v1/properties/${id}`)
        const property = result.data

        setForm({
          title: property.title || '',
          description: property.description || '',
          price: property.price ?? property.pricePerNight ?? '',
          propertyType:
            property.propertyType || property.type || 'APARTMENT',
          city: property.city || '',
          district: property.district || '',
          rooms: property.rooms ?? '',
          area: property.area ?? '',
          guests: property.guests ?? '',
          image: property.image || '',
          amenities: (property.amenities || []).join(', '),
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProperty()
  }, [id])

  const handleChange = (e) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)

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
      await apiRequest(`/api/v1/properties/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      })

      navigate('/my-properties')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="auth-page">Loading property...</div>
  }

  if (error && !form.title) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h1>Unable to load property</h1>
          <p className="auth-error">{error}</p>
          <Link to="/my-properties">Back to My Properties</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/my-properties" className="auth-brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>

        <h1>Edit property</h1>
        <p className="auth-subtitle">
          Update the information about your property.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="edit-title">Property title</label>
          <input
            id="edit-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            minLength={3}
            maxLength={100}
            required
          />

          <label htmlFor="edit-description">Description</label>
          <textarea
            id="edit-description"
            name="description"
            value={form.description}
            onChange={handleChange}
            minLength={10}
            maxLength={1000}
            rows={4}
            required
          />

          <label htmlFor="edit-price">Price per night (USD)</label>
          <input
            id="edit-price"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            required
          />

          <label htmlFor="edit-type">Property type</label>
          <select
            id="edit-type"
            name="propertyType"
            value={form.propertyType}
            onChange={handleChange}
          >
            <option value="APARTMENT">Apartment</option>
            <option value="HOUSE">House</option>
            <option value="VILLA">Villa</option>
          </select>

          <label htmlFor="edit-city">City</label>
          <input
            id="edit-city"
            name="city"
            value={form.city}
            onChange={handleChange}
            required
          />

          <label htmlFor="edit-district">District (optional)</label>
          <input
            id="edit-district"
            name="district"
            value={form.district}
            onChange={handleChange}
          />

          <label htmlFor="edit-rooms">Number of rooms</label>
          <input
            id="edit-rooms"
            name="rooms"
            type="number"
            min="1"
            value={form.rooms}
            onChange={handleChange}
          />

          <label htmlFor="edit-area">Area (m²)</label>
          <input
            id="edit-area"
            name="area"
            type="number"
            min="1"
            value={form.area}
            onChange={handleChange}
          />

          <label htmlFor="edit-guests">Maximum guests</label>
          <input
            id="edit-guests"
            name="guests"
            type="number"
            min="1"
            value={form.guests}
            onChange={handleChange}
          />

          <label htmlFor="edit-image">Main image URL (optional)</label>
          <input
            id="edit-image"
            name="image"
            type="url"
            value={form.image}
            onChange={handleChange}
          />

          <label htmlFor="edit-amenities">
            Amenities (separate with commas)
          </label>
          <input
            id="edit-amenities"
            name="amenities"
            value={form.amenities}
            onChange={handleChange}
          />

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-submit"
            disabled={saving}
          >
            {saving ? 'Saving changes...' : 'Save changes'}
          </button>
        </form>

        <p className="auth-switch">
          <Link to="/my-properties">← Cancel and go back</Link>
        </p>
      </div>
    </div>
  )
}

export default EditProperty
