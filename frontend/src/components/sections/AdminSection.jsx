import { useState } from 'react'

export default function AdminSection({ onAdd }) {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [tag, setTag] = useState('')
    const [image, setImage] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!name || !price || !tag || !image) {
            alert('Please fill all fields!')
            return
        }
        setSubmitting(true)
        await onAdd({ name, price, tag, image: image.trim() })
        setName(''); setPrice(''); setTag(''); setImage('')
        setSubmitting(false)
    }

    const fields = [
        { label: 'Pizza Name', value: name, set: setName, type: 'text', placeholder: 'e.g. Vegetarian Pizza' },
        { label: 'Price ($)', value: price, set: setPrice, type: 'number', placeholder: 'e.g. 15.00' },
        { label: 'Tag', value: tag, set: setTag, type: 'text', placeholder: 'e.g. Classic' },
        { label: 'Image Path', value: image, set: setImage, type: 'text', placeholder: '/img/product-1.png' },
    ]

    return (
        <section className="admin-section" id="admin">
            <div className="container">
                <h2 className="section__title">Manage Menu</h2>
                <div className="admin-form-box">
                    <form onSubmit={handleSubmit}>
                        <div className="admin-grid">
                            {fields.map(({ label, value, set, type, placeholder }) => (
                                <div className="admin-group" key={label}>
                                    <label>{label}</label>
                                    <input
                                        type={type}
                                        placeholder={placeholder}
                                        value={value}
                                        onChange={e => set(e.target.value)}
                                    />
                                </div>
                            ))}
                        </div>
                        <button className="button" type="submit"
                            disabled={submitting} style={{ width: '100%' }}>
                            {submitting ? 'Adding Dish...' : '+ Add Pizza to Menu'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}