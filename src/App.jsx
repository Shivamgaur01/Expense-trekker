import React, { useEffect, useState } from 'react'
import Form from './components/Form'
import Expense from './components/Expense'

const App = () => {
  const [passingData, setpassingData] = useState(() => {
    const saved = localStorage.getItem("expenses")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(passingData))
  }, [passingData])

  return (
    <>

      <Form passingData={passingData} setpassingData={setpassingData} />
      <hr />
      <Expense passingData={passingData} setpassingData={setpassingData} />
    </>
  )
}

export default App
