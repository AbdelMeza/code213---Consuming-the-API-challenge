import { useState, useEffect } from 'react'
import axios from 'axios'
import './Product.css'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { cartStore } from '../../Store/CartStore'

export default function Product({ products, setProducts }) {
    const [queryParams, setQueryParams] = useSearchParams()
    const [sortValue, setSortValue] = useState()
    const [categories, setCategories] = useState([])

    const getProducts = async () => {
        try {
            const sort = queryParams.get("sort")

            if (sort && sort !== "all") {
                const response = await axios.get(
                    `https://dummyjson.com/products/category/${sort}`
                )
                setProducts(response.data.products)
                return
            }

            const response = await axios.get("https://dummyjson.com/products")
            setProducts(response.data.products)

        } catch (error) {
            console.log(error)
        }
    }


    const getCategories = async () => {
        try {
            const response = await axios.get("https://dummyjson.com/products/categories")
            setCategories(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getProducts()
    }, [queryParams])

    useEffect(() => {
        getCategories()
    }, [])

    useEffect(() => {
        if (sortValue) {
            setQueryParams({ sort: sortValue })
        }
    }, [sortValue])

    console.log(sortValue)

    return (
        <div className="container" >
            <header>
                <label htmlFor="category-filter" style={{ color: "#222", marginRight: "20px" }}>Filter by Category:</label>
                <select name="category-filter" id="" onChange={(e) => setSortValue(e.target.value)}>
                    <option value="all">All</option>
                    {
                        categories.map((category, index) => (
                            <option value={category.name} key={index}>{category.name}</option>
                        ))
                    }
                </select>
                { }
            </header>
            <div className="products-container">
                {products && products.length > 0 ?
                    products.map((product, index) => (
                        <ProductCreate products={products} image={product.images} title={product.title} description={product.description} price={product.price} key={index} index={index} />
                    )) : <code style={{ textAlign: "center", padding: "50px", color: "#222" }}>No products available</code>}
            </div>
        </div>
    )
}

function ProductCreate({ ...datas }) {
    const addToCart = datas.setCartProducts
    const productsList = datas.products
    const image = datas.image[0]
    const title = datas.title
    const description = datas.description
    const price = datas.price
    const key = datas.key
    const { addProductToCart } = cartStore()

    const getProduct = (id) => {
        const selectedProduct = productsList[id]
        const newProduct = {
            id: selectedProduct.id,
            image: selectedProduct.images[0],
            title: selectedProduct.title,
            price: selectedProduct.price,
        }

        const isAlreadyInCart = datas.cartProducts.some((product) => product.id === selectedProduct.id)

        if (isAlreadyInCart) {
            return
        }

        addToCart([...datas.cartProducts, newProduct])
    }

    const Navigate = useNavigate()

    return (
        <div className="product" key={key}>
            <div className="image-container">
                <img src={image} alt="product-image" />
            </div>
            <div className="product-informations">
                <div className="title-container">
                    <span className="product-title" onClick={() => Navigate(`product/${datas.index}`)}>{title}</span>
                </div>
                <div className="description-container">
                    <span className="product-description">{description}</span>
                </div>
                <div className="lower-content">
                    <span className="product-price">{price}$</span>
                    <button className="add-to-cart" onClick={() => getProduct(addProductToCart(datas.products[datas.index]))}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={20} fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}