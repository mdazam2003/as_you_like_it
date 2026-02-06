import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './Button'

function App() {

  const [c, setc] = useState('white')
  return (
    <div className='container' style={{ backgroundColor: c }}>  
        <Button text='Red' textcolor='white' bgcolor="red" colorChange={() => setc('red')}/>
        <Button text='Green' textcolor='black' bgcolor="green" colorChange={() => setc('green')}/>
        <Button text='Orange' textcolor='black' bgcolor="orange" colorChange={() => setc('orange')}/>
        <Button text='Blue' textcolor='white' bgcolor="blue" colorChange={() => setc('blue')}/>
        <Button text='Olive' textcolor='white' bgcolor="olive" colorChange={() => setc('olive')}/>
        <Button text='Gray' textcolor='white' bgcolor="gray" colorChange={() => setc('gray')}/>
        <Button text='Yellow' textcolor='black' bgcolor="yellow" colorChange={() => setc('yellow')}/>
        <Button text='Pink' textcolor='black' bgcolor="pink" colorChange={() => setc('pink')}/>
        <Button text='Purple' textcolor='white' bgcolor="purple" colorChange={() => setc('purple')}/>
        <Button text='Lavender' textcolor='black' bgcolor="lavender" colorChange={() => setc('lavender')}/>
        <Button text='White' textcolor='black' bgcolor="white" colorChange={() => setc('white')}/>
        <Button text='Black' textcolor='white' bgcolor="black" colorChange={() => setc('black')}/>
    </div>
  )
}

export default App