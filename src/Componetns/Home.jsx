import React, { useReducer } from "react";

const initialState = {
  Theme: "light",
  count: 0,
  user: null
};

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1 };
    case "decrement":
      return { ...state, count: state.count > 0 ? state.count - 1 :  state.count };
    case "Theme":
      return {
        ...state,
        Theme: state.Theme === "light" ? "dark" : "light"
      };

    case "userUndefined":
      return { ...state, user: (state.user = "jhon") };
      
    case "userdefined":
      return { ...state, user: (state.user = null) };

    default:
      return state;
  }
};

const Home = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <div
        style={{
          backgroundColor: state.Theme === "light" ? "black" : "white",
          color: state.Theme === "light" ? "black" : "white",
          padding: "20px"
        }}
      >
        <button onClick={() => dispatch({ type: "Theme" })}>
          Toggle theme
        </button>
      </div>
      <div>
        <h3>Counter: {state.count}</h3>
        <h3>user : {state.user}</h3>
        <button
          style={{ margin: "8px" }}
          onClick={() => dispatch({ type: "increment" })}
        >
          Increment
        </button>
        <button onClick={() => dispatch({ type: "decrement" })}>
          Decrement
        </button>
        <button
          style={{ margin: "8px" }}
          onClick={() => dispatch({ type: "userUndefined" })}
        >
          Add
        </button>
        <button onClick={() => dispatch({ type: "userdefined" })}>
          Remove
        </button>
      </div>
    </>
  );
};

export default Home;
