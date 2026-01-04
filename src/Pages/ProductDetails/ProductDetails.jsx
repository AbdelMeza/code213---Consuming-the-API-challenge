import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './ProductDetails.css'

export default function ProductDetails() {
    const [detailedProduct, setDetailedProduct] = useState({})
    let { id } = useParams()
    id = parseInt(id)

    const getProduct = async () => {
        try {
            const response = await axios.get(`https://dummyjson.com/products/${id + 1}`)
            setDetailedProduct(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getProduct()
    }, [])


    return (
        <div className="product-details">
            <div className="image-container">
                {detailedProduct.images && (
                    <img src={detailedProduct.images[0]} alt={detailedProduct.title} />
                )}
            </div>
            <div className="product-informations">
                <div className="upper-content">
                    <span className="title">{detailedProduct.title}</span>
                    <span className="creator">by <span>{detailedProduct.brand}</span></span>
                    <div className="tags">
                        {detailedProduct.tags ?
                            detailedProduct.tags.map((tag) => (<span className="tag">{tag}</span>)) : null}
                    </div>
                    <span className="description">{detailedProduct.description}</span>
                </div>
                <div className="lower-content">
                    <span className="price">{detailedProduct.price}$</span>
                    <button>Order this product</button>
                </div>
            </div>
        </div>
    )
}