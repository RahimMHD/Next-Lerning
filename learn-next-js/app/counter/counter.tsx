import React from 'react'
import  CounterPage  from './page'

export const metadata = {
    title: "Counter Page",
    description: "This is the counter page of the app"
}

function counter() {
  return (
    <CounterPage />
  )
}

export default counter