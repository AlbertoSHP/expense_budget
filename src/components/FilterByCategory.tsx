import { categories } from "../data/categories"
import { useBudget } from "../hooks/useBudget"

const FilterByCategory = () => {
    const { dispatch } = useBudget()

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch({ type: 'add-filter-category', payload: { categoryId: e.target.value } })
    }

  return (
    <div className='bg-white shadow-lg rounded-lg p-10'>
      <form>
        <div className="flex flex-col md:flex-row md:items-center gap-5">
            <label htmlFor="category">Filter by Category:</label>
            <select id="category" className="bg-slate-100 flex-1 rounded p-3" onChange={handleChange}>
                <option value="">-- All Categories</option>
                {
                    categories.map(category => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    ))
                }
            </select>
        </div>
      </form>
    </div>
  )
}

export default FilterByCategory
