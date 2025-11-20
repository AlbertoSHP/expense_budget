import { useMemo } from 'react'
import { useBudget } from '../hooks/useBudget'
import ExpenseDetail from './ExpenseDetail'

const ExpenseList = () => {
    const { state } = useBudget()

    const filteredExpenses = useMemo(() => {
        if (!state.currentCategoryId) return state.expenses
        return state.expenses.filter(expense => expense.categoryId === state.currentCategoryId)
    }, [state.expenses, state.currentCategoryId])

    const isEmpty = useMemo(() => filteredExpenses.length === 0, [filteredExpenses])

  return (
    <div className='mt-10 bg-white shadow-lg rounded-lg p-10'>
      {
        isEmpty ? <p className='text-gray-600 text-2xl font-bold'>No expenses added yet.</p> : (
            <>
                <p className='text-gray-600 text-2xl font-bold my-5'>
                    Expense List:
                </p>
                {
                    filteredExpenses.map(expense => (
                        <ExpenseDetail key={expense.id} expense={expense} />
                    ))
                }
            </>
        )
      }
    </div>
  )
}

export default ExpenseList
