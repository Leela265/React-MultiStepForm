import { useReducer } from "react";

/* ---------- Initial State ---------- */
const initialState = {
  step: 1,
  values: {
    name: "",
    email: "",
    username: "",
    password: "",
  },
  isSubmitted: false,
};

/* ---------- Reducer ---------- */
function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        values: {
          ...state.values,
          [action.field]: action.value,
        },
      };

    case "NEXT_STEP":
      return {
        ...state,
        step: state.step + 1,
      };

    case "PREVIOUS_STEP":
      return {
        ...state,
        step: state.step - 1,
      };

    case "SUBMIT_FORM":
      return {
        ...state,
        isSubmitted: true,
      };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

/* ---------- Component ---------- */
export default function MultiStepForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step, values, isSubmitted } = state;

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <div>
        <h2>✅ Registration Complete</h2>
        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Register Another User
        </button>
      </div>
    );
  }

  return (
    <div>
      <h3>Step {step} of 3</h3>

      {/* Step 1 */}
      {step === 1 && (
        <>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={values.name}
            onChange={handleChange}
          />
          <br />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
          />
          <br />
          <button
            onClick={() => dispatch({ type: "NEXT_STEP" })}
            disabled={!values.name || !values.email}
          >
            Next
          </button>
        </>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={values.username}
            onChange={handleChange}
          />
          <br />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={values.password}
            onChange={handleChange}
          />
          <br />
          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>
          <button
            onClick={() => dispatch({ type: "NEXT_STEP" })}
            disabled={!values.username || !values.password}
          >
            Next
          </button>
        </>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <>
          <h4>Review Details</h4>
          <p><strong>Name:</strong> {values.name}</p>
          <p><strong>Email:</strong> {values.email}</p>
          <p><strong>Username:</strong> {values.username}</p>

          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>
          <button onClick={() => dispatch({ type: "SUBMIT_FORM" })}>
            Submit
          </button>
        </>
      )}
    </div>
  );
}
