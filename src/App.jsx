import { useState } from "react"

const App = () => {

 const [title, setTitle] = useState('')

  const btnSubmit = (e) => {
    e.preventDefault()
    console.log('form submitted by ' ,title)
    setTitle('')
  }

  return (
    <div>
      <form onSubmit={(e) => {
        btnSubmit(e)
      }}>

        <input  type="text" placeholder='Enter your Name' value={title} onChange={(e)=> {
          setTitle(e.target.value)
        }}></input>
         <button>Submit</button>
      </form>
    </div>
  )
}

export default App