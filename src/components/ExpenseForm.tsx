import { categories } from '../data/categories'
import DatePicker from 'react-date-picker'
import 'react-date-picker/dist/DatePicker.css'
import 'react-calendar/dist/Calendar.css'
import { useEffect, useState } from 'react'
import type { DraftExpense } from '../types'
import ErrorMessage from './ErrorMessage'
import { useBudget } from '../hooks/useBudget'



const ExpenseForm = () => {
    const { dispatch, state, remainingBudget } = useBudget()
    const [error, setError] = useState<string | null>(null)
    const [previousAmount, setPreviousAmount] = useState<number>(0)
    const initialExpense: DraftExpense = {
        amount: 0,
        expenseName: '',
        categoryId: '',
        date: new Date(),
    }
    const [expense, setExpense] = useState<DraftExpense>(initialExpense)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setExpense({
            ...expense,
            [name]: name === 'amount' ? Number(value) : value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (Object.values(expense).includes('') || expense.amount <= 0 || !expense.date) {
            setError('All fields are required')
            return
        }

        if (expense.amount - previousAmount > remainingBudget ){
            setError('Expense amount exceeds remaining budget')
            return
        }

        setError(null)
        if (state.editingId) {
            dispatch({ type: 'update-expense', payload: { expense: { ...expense, id: state.editingId } } })
        } else {
            dispatch({ type: 'add-expense', payload: { expense } })
        }
        setExpense(initialExpense)
    }

    useEffect(() => {
        if (state.editingId) {
            const expenseToEdit = state.expenses.find(exp => exp.id === state.editingId)
            if (expenseToEdit) {
                setExpense(expenseToEdit)
                setPreviousAmount(expenseToEdit.amount)
            }
        }
    }, [state.editingId])
    

  return (
    <form className='space-y-5' onSubmit={handleSubmit}>
        <legend className='text-2xl font-black text-center uppercase border-b-4 border-blue-500 py-2'>{state.editingId ? 'Edit Expense' : 'New Expense'}</legend>
        { error && <ErrorMessage>{error}</ErrorMessage> }
        <div className='flex flex-col gap-2'>
            <label
                htmlFor='expenseName'
                className='text-xl'
            >Expense name</label>
            <input
                type="text"
                id="expenseName"
                placeholder='Add the name'
                className='bg-slate-100 p-2'
                name='expenseName'
                value={expense.expenseName}
                onChange={handleChange}
            />
        </div>
        <div className='flex flex-col gap-2'>
            <label
                htmlFor='amount'
                className='text-xl'
            >Expense amount</label>
            <input
                type="number"
                id="amount"
                placeholder='Add the amount'
                className='bg-slate-100 p-2'
                name='amount'
                value={expense.amount}
                onChange={handleChange}
            />
        </div>
        <div className='flex flex-col gap-2'>
            <label
                htmlFor='categoryId'
                className='text-xl'
            >Expense category:</label>
            <select
                id="categoryId"
                className='bg-slate-100 p-2'
                name='categoryId'
                value={expense.categoryId}
                onChange={handleChange}
            >
                <option value="">-- Select --</option>
                {
                    categories.map(category => (
                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                        </option>
                    ))
                }
            </select>
        </div>
        <div className='flex flex-col gap-2'>
            <label
                htmlFor='date'
                className='text-xl'
            >Expense date</label>
            <DatePicker
                className='bg-slate-100 p-2 border-0'
                value={expense.date}
                onChange={date => setExpense({...expense, date})}
            />
        </div>
        <input 
            type='submit'
            className='bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold rounded-lg'
            value={state.editingId ? 'Save Changes' : 'Add Expense'}
        />
    </form>
  )
}

export default ExpenseForm
