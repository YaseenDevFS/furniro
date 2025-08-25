import React, { useState } from 'react';
import axios from 'axios';
import './Add.css';

const Add = () => {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [rate, setRate] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('title', title);
        formData.append('price', price);
        formData.append('description', description);
        formData.append('image', image);
        formData.append('category', category);
        formData.append('rate', rate);

        try {
            const res = await axios.post('https://furniro-backend-production.up.railway.app/api/admin/products', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            console.log('Product added:', res.data);
            alert('Product added successfully!');
        } catch (err) {
            console.error(err);
            alert('Error adding product');
        }
    }

    return (
        <div className="add-product-container">
            <form className="add-product-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Product Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
                <textarea
                    placeholder="Product Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="" disabled>Select Category</option>
                    <option value="electronics">Electronics</option>
                    <option value="clothes">Clothes</option>
                    <option value="books">Books</option>
                    <option value="other">Other</option>
                </select>
                <select
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                >
                    <option value="" disabled>Select Rating</option>
                    <option value="1">1 Star</option>
                    <option value="2">2 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="5">5 Stars</option>
                </select>
                <input
                    type="file"
                    onChange={(e) => setImage(e.target.files[0])}
                />
                <button type="submit">Add Product</button>
            </form>
        </div>
    );
}

export default Add;

