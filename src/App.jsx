import { Suspense } from 'react'
import './App.css'
import Pricing from './Components/Pricing'

const pricingPromise = fetch('packagesData.json')
.then(res => res.json())

function App() {

  return (
    <>
      <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
        <Pricing pricingPromise = {pricingPromise}></Pricing>
      </Suspense>
    </>
  )
}

export default App
