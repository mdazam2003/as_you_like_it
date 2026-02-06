import React from 'react'
import { useState } from 'react'

function Button({text, textcolor, bgcolor, colorChange}) {
    return (
        <>
            <button className='cbutton' onClick={colorChange} style={{ color: textcolor, backgroundColor: bgcolor }}>{text}</button>
        </>
    )
}

export default Button