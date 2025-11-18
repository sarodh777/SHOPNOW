import React from 'react'
import './NewsLetter.css'

const NewsLetter = () => {
    return (
        <div className='newsletter'>
            <h1>Get Exclusive Offers On Your Email</h1>
            <p>Subscribe to our newsletter and stay updated</p>
            <div>
                <input type="email" placeholder='Your Email id' autoComplete="email" inputMode="email" />
                <button type="button" aria-label="Subscribe to newsletter">Subscribe</button>
            </div>
        </div>
    )
}

export default NewsLetter