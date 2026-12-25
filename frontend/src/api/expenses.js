const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/expenses";

async function request(path = "", options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`);
  }

  return data;
}

export const getExpenses = () => request();

export const createExpense = (expense) =>
  request("", {
    method: "POST",
    body: JSON.stringify(expense),
  });

export const updateExpense = (id, expense) =>
  request(`/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(expense),
  });

export const deleteExpense = (id) =>
  request(`/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
