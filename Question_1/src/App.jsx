import { useState } from 'react'
import './App.css'
import ProductCataLog from './components/ProductCataLog'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ProductCataLog/>
    </>
  )
}

export default App
