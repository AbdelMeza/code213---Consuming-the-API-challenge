import { create } from 'zustand'

export const cartStore = create((set, get) => ({
    cartProduct: [],
    addProductToCart: (product) => {
        const productInCart = get().cartProduct.find(item => item.id === product.id)

        if (productInCart) {
            return
        }

        set({
            cartProduct: [...get().cartProduct, product]
        })
    },
    
    removeProductFromCart: (index) => {
        const product = get().cartProduct
        product.splice(index, 1)

        set(product)
    }
}))
