import { useMemo } from "react"
import { formatDate } from "../helpers"
import type { Expense } from "../types"
import AmountDisplay from "./AmountDisplay"
import { categories } from "../data/categories"
import "react-swipeable-list/dist/styles.css"
import { LeadingActions, SwipeableList, SwipeableListItem, SwipeAction, TrailingActions } from "react-swipeable-list"
import { useBudget } from "../hooks/useBudget"

type ExpenseDetailProps = {
    expense: Expense
}

const ExpenseDetail = ({ expense }: ExpenseDetailProps) => {
    const { dispatch } = useBudget()
    const categoryInfo = useMemo(() => categories.find(category => category.id === expense.categoryId), [expense])

    const leadingActions = () => 
        <LeadingActions>
            <SwipeAction
                onClick={() => dispatch({ type: 'edit-expense', payload: { expenseId: expense.id } })}
            >
                Update
            </SwipeAction>
        </LeadingActions>
    
    const trailingActions = () => (
        <TrailingActions>
            <SwipeAction
                onClick={() => dispatch({ type: 'remove-expense', payload: { expenseId: expense.id } })}
                destructive={true}
            >
                Remove
            </SwipeAction>
        </TrailingActions>
    )

  return (
    <SwipeableList>
        <SwipeableListItem
            maxSwipe={30}
            leadingActions={leadingActions()}
            trailingActions={trailingActions()}
        >
            <div className="bg-white p-5 shadow-lg w-full border-b border-gray-200 flex gap-5 items-center">
            <div>
                <img
                    src={`/icono_${categoryInfo?.icon}.svg`}
                    alt="expense icon"
                    className="w-20"
                />
            </div>
            <div className="flex-1 space-y-2">
                <p className="text-sm font-bold uppercase text-slate-500">{categoryInfo?.name}</p>
                <p>{expense.expenseName}</p>
                <p className="text-slate-600 text-sm">{formatDate(expense.date?.toString() || '')}</p>
            </div>
            <AmountDisplay amount={expense.amount} />
            </div>
        </SwipeableListItem>
    </SwipeableList>
  )
}

export default ExpenseDetail
