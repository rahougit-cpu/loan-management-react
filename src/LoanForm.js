import "./FormStyles.css";
import Modal from "./Modal";
import MyComponent from "./MyComponent";

import { useState } from "react";
export default function LoanForm() {
  const [errorMessage, setErrorMessage] = useState(null);
  const [showModal, SetShowModal] = useState(false);
  const [loanInputs, setloaninputs] = useState({
    name: "",
    PhoneNumber: "",
    age: "",
    isEmployee: false,
    salaryrange: "",
  });
  function handleFormsubmit(event) {
    event.preventDefault();

    const { age, PhoneNumber } = loanInputs;

    if (age < 18 || age > 100) {
      setErrorMessage("The age is not allowed");
    } else if (PhoneNumber.length < 10 || PhoneNumber.length > 12) {
      setErrorMessage("The Phonenumber Format is incorrect");
    } else {
      // حالة النجاح
      setErrorMessage(null); // نضعها null لكي يظهر اللون الأخضر ورسالة النجاح في المودال الخاص بك

      // تصفير الحقول
      setloaninputs({
        name: "",
        PhoneNumber: "",
        age: "",
        isEmployee: false,
        salaryrange: "",
      });
    }

    SetShowModal(true);
  }
  const btnIsDisabled =
    loanInputs.name === "" ||
    loanInputs.PhoneNumber === "" ||
    loanInputs.age === "";
  function handledivClick() {
    if (showModal) {
      return SetShowModal(false);
    }
  }
  function handlephonenumberInputsChange(value) {
    setloaninputs({ ...loanInputs, PhoneNumber: value });
  }
  function handlenameInputsChange(value) {
    setloaninputs({ ...loanInputs, name: value });
  }
  return (
    <div
      onClick={handledivClick}
      className="flex"
      style={{ flexDirection: "column" }}
    >
      <form id="Loan-form" style={{ display: "flex", flexDirection: "column" }}>
        <h1>Requesting a Loan</h1>
        <hr></hr>
        <MyComponent
          handleChange={handlenameInputsChange}
          value={loanInputs.name}
          inputName="Name"
        ></MyComponent>
        <MyComponent
          handleChange={handlephonenumberInputsChange}
          value={loanInputs.PhoneNumber}
          inputName="Phone Number"
        ></MyComponent>
        {/* <label>Phone Number</label>
        <input
          value={loanInputs.PhoneNumber}
          onChange={(event) => {
            setloaninputs({ ...loanInputs, PhoneNumber: event.target.value });
          }}
        ></input> */}
        <label>Age</label>
        <input
          value={loanInputs.age}
          onChange={(event) => {
            setloaninputs({ ...loanInputs, age: event.target.value });
          }}
        ></input>
        <label style={{ marginTop: "20px" }}>Are you an employee</label>
        <input
          type="checkbox"
          checked={loanInputs.isEmployee}
          onChange={(event) => {
            setloaninputs({
              ...loanInputs,
              isEmployee: event.target.checked,
            });
          }}
        />
        <label>Salary:</label>
        <select
          value={loanInputs.salaryrange}
          onChange={(event) => {
            setloaninputs({ ...loanInputs, salaryrange: event.target.value });
          }}
        >
          <option>300$</option>
          <option>400$</option>

          <option>500$</option>
        </select>
        <button
          className={btnIsDisabled ? "disbuild" : ""}
          onClick={handleFormsubmit}
          disabled={btnIsDisabled}
          id="btn"
        >
          Submit
        </button>
      </form>
      <Modal errorMessage={errorMessage} isVisible={showModal} />
    </div>
  );
}
