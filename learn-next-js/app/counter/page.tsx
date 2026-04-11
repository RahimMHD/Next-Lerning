"use client"

import React, { useState } from 'react'

export const metadata = {
    title: "Counter Page",
    description: "This is the counter page of the app"
}   

function CounterPage() {
    const [count, setCount] = useState(0);

    return (
        <div className='p-10 text-2xl'>
            <p>Counter: {count}</p>
            <button className='px-4 py-2 bg-blue-500 text-white rounded' onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    )
}

export default CounterPage