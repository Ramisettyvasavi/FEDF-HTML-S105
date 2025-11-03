import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>Demonstration about html formatted text</h1>
        <h2>Demonstration about html formatted text</h2>
        <h3>Demonstration about html formatted text</h3>
        <h4>Demonstration about html formatted text</h4>
        <h5>Demonstration about html formatted text</h5>
        <h6>Demonstration about html formatted text</h6>
      </div>
      <p>The HTML  tag is a fundamental element used to define
         a paragraph of text within a web page. It is a block-level
          element, meaning it typically starts on a new line and occupies
           the full available width of its parent container.<p><br></br></p>The HTML  tag 
           is a fundamental element used to define a paragraph of text within
            a web page. It is a block-level element, meaning it typically starts 
            on a new line and occupies the full available width of its parent container.</p>
          <a href="https://www.kluniversity.in/">Welcome to KL university</a><br></br>
          <a href="https://newerp.kluniversity.in/">Welcome to KL university-erp</a><br></br>
          <a href="https://www.w3schools.com/">Welcome to W3 schools website</a><br></br>
    </>
  )
}

export default App
