import React from 'react'

async function ProductIDNumber({ params }: { params : { productsid: string[] } }) {
    console.log(params.productsid)
    return (
        <div>Product ID Number {await params.productsid} </div>
    )
}

export default ProductIDNumber