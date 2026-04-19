import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Post from './components/Post'
import './App.css'

function App() {
 
  return (
    <main>
      <Post name="shani ravinski" content="my first post"></Post>
      <Post name="michal levi" content="my second post"></Post>
      <Post name="yael cohen" content="my third post"></Post>
    </main>
    
  )
}

export default App
