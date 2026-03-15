import React, { useReducer } from "react";

const initialState = {
  status: "idle",
  users: [],
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, status: "loading", error: null };
    case "FETCH_SUCCESS":
      return { ...state, status: "success", users: action.payload };
    case "FETCH_ERROR":
      return { ...state, status: "error", error: action.payload };
    default:
      return state;
  }
}

function FetchUsers() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchUsers = () => {
    dispatch({ type: "FETCH_START" });
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "FETCH_SUCCESS", payload: data }))
      .catch((err) => dispatch({ type: "FETCH_ERROR", payload: err.message }));
  };

  return (
    <div>
      <h2>Fetch Users</h2>
      {state.status === "idle" && <button onClick={fetchUsers}>Fetch</button>}
      {state.status === "loading" && <div>Loading...</div>}
      {state.status === "success" && (
        <ul>
          {state.users.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      )}
      {state.status === "error" && (
        <div>
          Error: {state.error}
          <button onClick={fetchUsers}>Retry</button>
        </div>
      )}
    </div>
  );
}

export default FetchUsers;
