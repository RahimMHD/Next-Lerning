import React from 'react'

export const metadata = {
    title: {
        absolute: "Product ID Number",
        template: "%s | Product ID Number"
    }
}

async function ProductIDNumber({ params }: { params : { productsid: string[] } }) {
    console.log(params.productsid)
    return (
        <div>Product ID Number {await params.productsid} </div>
    )
}

export default ProductIDNumber