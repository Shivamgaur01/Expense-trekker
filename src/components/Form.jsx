import React, { useRef, useState } from 'react'
import styles from './Form.module.css'

const Form = ({ passingData, setpassingData }) => {

    let [data, setData] = useState({
        expensename: "",
        expenseamount: ""
    })


    function formfun(e) {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    function submitform(e) {
        e.preventDefault();
        setpassingData([...passingData, data])
        setData({ expenseamount: "", expensename: "" })
    }


    return (
        <>
            <div className={styles.formContainer}>
                <h2 className={styles.form_heading}>Expense Trekker 🤑💰</h2>


                <form onSubmit={submitform} className={styles.form}>

                    <input
                        style={{ cursor: "pointer" }}
                        type="text"
                        name='expensename'
                        value={data.expensename}
                        onChange={formfun}
                        placeholder='Enter expenses' />


                    <br />
                    <br />

                    <input
                        style={{ cursor: "pointer" }}
                        type='number'
                        value={data.expenseamount}
                        onChange={formfun}
                        name='expenseamount' placeholder='Enter amount' />

                    <br />
                    <br />
                    <button  style={{ cursor: "pointer" }} type='submit' className={styles.submit_btn}>Submit form✅</button>
                </form>
            </div>
        </>
    )
}

export default Form
