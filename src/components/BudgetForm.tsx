import { useState } from "react"
import { useBudget } from "../hooks/useBudget"

const BudgetForm = () => {
    const [ budget, setBudget ] = useState(0)
    const { dispatch } = useBudget()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch({ type: 'add-budget', payload: { budget } })
    }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="flex flex-col space-y-5">
            <label className="text-4xl text-blue-600 font-bold text-center">
                Set Your Budget
            </label>
            <input
                id="budget"
                type="number"
                className="w-full bg-white border border-gray-200 p-2"
                placeholder="Enter your budget"
                name="budget"
                value={budget}
                onChange={e => setBudget(e.target.valueAsNumber)}
            />
        </div>
        <input
            type="submit"
            value="Set Budget"
            className="w-full bg-blue-600 text-white p-2 font-black uppercase hover:bg-blue-700 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={budget <= 0}
        />
    </form>
  )
}

export default BudgetForm
