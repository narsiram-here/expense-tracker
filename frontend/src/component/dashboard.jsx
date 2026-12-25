import { useEffect, useState } from "react";
import {
  createExpense,
  deleteExpense,
  getExpenses,
  updateExpense,
} from "../api/expenses.js";
import GridCard from "./gridCard";
import ExpenseForm from "./ExpenseForm";
import Expenselist from "./Expenselist";
import Header from "./Header";

const Dashboard = () => {
  const [expenseList, setexpenseList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    getExpenses()
      .then((expenses) => {
        if (!cancelled) setexpenseList(expenses);
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const totalSpend = expenseList.reduce(
    (sum, expense) => sum + Number(expense.price || 0),
    0,
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [month, setMonth] = useState("2026-12");
  const monthlySpend = expenseList
    .filter((expense) => String(expense.date || "").startsWith(month))
    .reduce((sum, expense) => sum + Number(expense.price || 0), 0);

  const transactionCount = expenseList.length;

  const [edit, setEdit] = useState(null);

  async function saveExpense(expense) {
    setError("");

    try {
      if (edit === null) {
        const createdExpense = await createExpense(expense);
        setexpenseList((current) => [createdExpense, ...current]);
      } else {
        const updatedExpense = await updateExpense(edit, expense);
        setexpenseList((current) =>
          current.map((item) => (item._id === edit ? updatedExpense : item)),
        );
      }

      setEdit(null);
      return true;
    } catch (requestError) {
      setError(`Could not save expense: ${requestError.message}`);
      return false;
    }
  }

  async function deleteList(id) {
    setError("");

    try {
      await deleteExpense(id);
      setexpenseList((current) => current.filter((item) => item._id !== id));
      if (edit === id) setEdit(null);
    } catch (requestError) {
      setError(`Could not delete expense: ${requestError.message}`);
    }
  }

  return (
    <>
      <main>
        <div className="dashboard">
          <Header
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            month={month}
            onMonthChange={setMonth}
          />
          {loading && <p>Loading expenses...</p>}
          {error && <p role="alert">{error}</p>}
          <div className="grid-section">
            <GridCard
              title="Total Spent"
              value={`₹${totalSpend.toLocaleString("en-IN")}`}
              // value={totalSpend}
            />
            <GridCard title="Transaction" value={transactionCount} />
            <GridCard
              title="Monthly Spend"
              value={`₹${monthlySpend.toLocaleString("en-IN")}`}
            />
          </div>

          <div className="sidebar">
            <aside>
              <ExpenseForm
                key={edit ?? "new"}
                onsaveExpense={saveExpense}
                initData={
                  edit === null
                    ? null
                    : expenseList.find((item) => item._id === edit) || null
                }
                onCancelEdit={() => setEdit(null)}
              />
            </aside>
            <section>
              <Expenselist
                expenses={expenseList}
                onDelete={deleteList}
                onEdit={setEdit}
                month={month}
                searchTerm={searchTerm}
              />
            </section>
          </div>
        </div>
      </main>
    </>
  );
};

export default Dashboard;
