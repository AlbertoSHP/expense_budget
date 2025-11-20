import { createContext, useMemo, useReducer, type Dispatch, type ReactNode } from "react"
import { budgetReducer, initialState, type BudgetActions, type BudgetState } from "../reducers/budgetReducer"

type BudgetContextProps = {
    state: BudgetState
    dispatch: Dispatch<BudgetActions>
    totalExpenses: number
    remainingBudget: number
}

type BudgetProviderProps = {
    children: ReactNode
}

export const BudgetContext = createContext<BudgetContextProps>({} as BudgetContextProps)

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
    const [ state, dispatch ] = useReducer(budgetReducer, initialState)
    
    const totalExpenses = useMemo(() => {
        return state.expenses.reduce((total, expense) => total + expense.amount, 0)
    }, [state.expenses])
    const remainingBudget = useMemo(() => {
        return state.budget - totalExpenses
    }, [state.budget, totalExpenses])
    return (
        <BudgetContext.Provider value={{ state, dispatch, totalExpenses, remainingBudget }}>
            {children}
        </BudgetContext.Provider>
    )
}