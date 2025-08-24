import React, { Component, type ChangeEvent } from "react";

type State = {
  email: string;
};

export default class Exsersice01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
    };
  }
  render() {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      this.setState({ ...this.state, [name]: value });
    };

    const submitForm = (e: ChangeEvent<HTMLFormElement>) => {
      e.preventDefault();
      console.log(this.state);
    };

    return (
      <form onSubmit={submitForm}>
        <h3>Form</h3>
        <label htmlFor="">Eamil</label>
        <br />
        <input
          type="text"
          name="email"
          id="email
        "
          onChange={handleChange}
        />
        <input type="submit" />
      </form>
    );
  }
}
