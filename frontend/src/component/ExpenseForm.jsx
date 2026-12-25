import { useState } from "react";

const emptyExpense = {
  title: "",
  price: "",
  catigory: "",
  date: "",
};

const ExpenseForm = ({ onCancelEdit, onsaveExpense, initData }) => {
  const [data, setdata] = useState(() => initData || emptyExpense);

  async function submitHandle(e) {
    e.preventDefault();
    const saved = await onsaveExpense(data);
    if (saved && !initData) setdata(emptyExpense);
  }

  return (
    <>
      <div className="expense-form">
        <h2>Add Expense</h2>
        <form onSubmit={submitHandle}>
          <h2>Expense Title</h2>

          <input
            type="text"
            placeholder="today expense"
            value={data.title}
            onChange={(e) => setdata({ ...data, title: e.target.value })}
          />

          <input
            type="number"
            placeholder="expense price"
            value={data.price}
            onChange={(e) => setdata({ ...data, price: e.target.value })}
          />

          <select
            value={data.catigory}
            onChange={(e) => setdata({ ...data, catigory: e.target.value })}
          >
            <option value="">Select a category</option>
            <option value="food">food</option>
            <option value="travel">travel</option>
            <option value="bills">biils</option>
            <option value="shopping">shopping</option>
          </select>

          <input
            type="date"
            value={data.date}
            onChange={(e) => setdata({ ...data, date: e.target.value })}
          />

          <button className={initData ? "save-btn" : "add-btn"} type="submit">
            {initData ? "Save Changes" : "+ Add Expense"}
          </button>

          {initData && (
            <button className="cancel-btn" type="button" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </form>
      </div>
    </>
  );
};

export default ExpenseForm;
