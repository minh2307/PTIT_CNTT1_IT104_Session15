import React, { Component, type ChangeEvent } from "react";

type State = {
  color: string;
};
export default class Exersice02 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      color: "",
    };
  }

  render() {
    const submintForm = (e: ChangeEvent<HTMLFormElement>) => {
      e.preventDefault();
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      this.setState({ ...this.state, [name]: value });
    };

    return (
      <form onSubmit={submintForm}>
        <h1>Color: {this.state.color}</h1>
        <h4>Form</h4>
        <label htmlFor="">Màu sắc</label>
        <br />
        <input type="color" name="color" id="color" onChange={handleChange} />
        <input type="submit" name="" id="" />
      </form>
    );
  }
}
