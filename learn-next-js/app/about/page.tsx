import React from 'react'

export const metadata = {
    title: {
        default: "About Page",
        template: "%s | About Page"
    },
    description: "This is the about page of the app"
}

function AboutPage() {
    return (
        <div className='p-10 text-2xl'>This is the AboutPage</div>
    )
}

export default AboutPage