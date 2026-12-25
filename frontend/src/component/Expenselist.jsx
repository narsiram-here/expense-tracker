import { useState } from "react";
import "../styles/expenseList.css";
import { FaPen } from "react-icons/fa";

const Expenselist = ({
  expenses,
  onDelete,
  onEdit,
  searchTerm = "",
  month,
}) => {
  const [isfilter, setisfilter] = useState("all");
  const search = searchTerm.trim().toLowerCase();

  const filteredExpense = expenses.filter((item) => {
    const matchCate =
      isfilter === "all" || (item.catigory || "").toLowerCase() === isfilter;

    const matchMonth = !month || String(item.date || "").startsWith(month);

    const searchItem =
      `${item.title || ""} ${item.catigory || ""} ${item.price} ${item.date}`.toLowerCase();

    const matchSearch = searchItem.includes(search);

    return matchMonth && matchCate && matchSearch;
  });

  return (
    <>
      <div className="expense-list">
        <div className="expense-title">
          <h2>All Expense</h2>

          <select
            className="expense-filter"
            value={isfilter}
            onChange={(e) => setisfilter(e.target.value)}
          >
            <option value="all">All catigory</option>
            <option value="food">food</option>
            <option value="bills">bills</option>
            <option value="shopping">shopping</option>
            <option value="travel">travel</option>
          </select>
        </div>

        <div className="expense-items">
          {filteredExpense.length == 0 ? (
            <p className="empty-state">
              {expenses.length == 0
                ? "No expense yet"
                : "No expense in this category"}
            </p>
          ) : (
            filteredExpense.map((item) => (
              <div key={item._id} className="expense-item">
                <div className="expense-name">
                  <div className="expense-date">
                    <strong>{item.title}</strong>
                    <span>{item.date}</span>
                  </div>

                  <span
                    className={`catigory-badge catigory-${String(item.catigory || "other").toLowerCase()}`}
                  >
                    {item.catigory || "Other"}
                  </span>
                </div>

                <span className="expense-price">₹{item.price}</span>

                <div className="expense-actions">
                  <button
                    type="button"
                    className="edit-button"
                    onClick={() => onEdit(item._id)}
                  >
                    <FaPen />
                    Edit
                  </button>

                  <button
                    aria-label="Delete item"
                    className="delete-button"
                    onClick={() => onDelete(item._id)}
                  >
                    <svg
                      className="trash-svg"
                     viewBox="10 6 44 50"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g id="trash-can">
                        <rect
                          x="16"
                          y="24"
                          width="32"
                          height="30"
                          rx="3"
                          ry="3"
                          fill="#e74c3c"
                        ></rect>

                        <g transformOrigin="12 18" id="lid-group">
                          <rect
                            x="12"
                            y="12"
                            width="40"
                            height="6"
                            rx="2"
                            ry="2"
                            fill="#c0392b"
                          ></rect>
                          <rect
                            x="26"
                            y="8"
                            width="12"
                            height="4"
                            rx="2"
                            ry="2"
                            fill="#c0392b"
                          ></rect>
                        </g>
                      </g>
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default Expenselist;
