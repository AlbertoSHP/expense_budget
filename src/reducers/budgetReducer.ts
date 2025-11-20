import type { Category, DraftExpense, Expense } from "../types";
import { v4 as uuidv4 } from 'uuid';

export type BudgetActions = 
    { type: 'add-budget', payload: { budget: number} } | 
    { type: 'show-modal'} | 
    { type: 'hide-modal'} | 
    { type: 'add-expense', payload: { expense: DraftExpense } } | 
    { type: 'remove-expense', payload: { expenseId: Expense['id'] } } | 
    { type: 'edit-expense', payload: { expenseId: Expense['id'] } } |
    { type: 'update-expense', payload: { expense: Expense } } |
    { type: 'reset-app'} |
    { type: 'add-filter-category', payload: { categoryId: Category['id'] } };

export type BudgetState = {
    budget: number
    modalOpen?: boolean
    expenses: Expense[]
    editingId?: Expense['id'],
    currentCategoryId?: Category['id']
}

const initialBudget = () : number => {
    const localStorageBudget = localStorage.getItem('budget')
    return localStorageBudget ? Number(localStorageBudget) : 0
}

const initialExpenses = () : Expense[] => {
    const localStorageExpenses = localStorage.getItem('expenses')
    return localStorageExpenses ? JSON.parse(localStorageExpenses) : []
}

export const initialState: BudgetState = {
    budget: initialBudget(),
    modalOpen: false,
    expenses: initialExpenses(),
    editingId: '',
    currentCategoryId: ''
}

export const budgetReducer = (state: BudgetState = initialState, action: BudgetActions): BudgetState => {
    switch(action.type) {
        case 'add-budget':
            return {
                ...state,
                budget: action.payload.budget
            }
        case 'show-modal':
            return {
                ...state,
                modalOpen: true
            }
        case 'hide-modal':
            return {
                ...state,
                modalOpen: false,
                editingId: ''
            }
        case 'add-expense':
            return {
                ...state,
                expenses: [...state.expenses, { ...action.payload.expense, id: uuidv4() }],
                modalOpen: false
            }
        case 'remove-expense':
            return {
                ...state,
                expenses: state.expenses.filter(expense => expense.id !== action.payload.expenseId)
            }
        case 'edit-expense':
            return {
                ...state,
                editingId: action.payload.expenseId,
                modalOpen: true
            }
        case 'update-expense':
            return {
                ...state,
                expenses: state.expenses.map(expense => expense.id === action.payload.expense.id ? action.payload.expense : expense),
                editingId: '',
                modalOpen: false
            }
        case 'reset-app':
            return {
                ...state,
                budget: 0,
                expenses: [],
                modalOpen: false,
                editingId: ''
            }
        case 'add-filter-category':
            return {
                ...state,
                currentCategoryId: action.payload.categoryId
            }
        default:
            return state
    }
}