import React from 'react'
import styles from './Expense.module.css'

const Expense = ({ passingData, setpassingData }) => {

  const delitem = (index) => {
    const updateData = passingData.filter((item, ind) => index != ind)
    setpassingData(updateData)

  }
  return (
    <div className={styles.expense_container}>
      <h3 className={styles.expense_head}>{passingData.length == 0 && "No expense yet"}</h3>

      <ul>


        <table cellPadding={20} cellSpacing={100} border={1} className={styles.tbl} >
          <thead>
            <tr>
              <th>S.no</th>
              <th>Expense</th>
              <th>Amount</th>
              <th>Delete Expense ❌</th>
            </tr>
          </thead>

          {
            passingData.map((item, index) => {
              return <tbody key={index}>
                <tr>
                  <td>{index + 1}</td>
                  <td>{item.expensename}</td>
                  <td>{item.expenseamount}</td>
                  <td className={styles.del_btn} onClick={() => { delitem(index) }}>X</td>
                </tr>
              </tbody>
            })
          }
        </table>

      </ul>
    </div>
  )
}

export default Expense
