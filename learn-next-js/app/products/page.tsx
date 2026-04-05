import React from 'react'
import Link from 'next/link'

function ProductPage() {
  return (
    <div className='p-10 text-2xl'>
        This is the ProductPage

        <ul>
            <Link href="/products/1">
                <li>Product 1</li>
            </Link>
            <Link href="/products/2">
                <li>Product 2</li>
            </Link>
            <Link href="/products/3">
                <li>Product 3</li>
            </Link>
        </ul>
    </div>
  )
}

export default ProductPage