import React, { Component, type ChangeEvent } from "react";

type State = {
  date: string;
};

export default class Exersice03 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      date: "",
    };
  }
  render() {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      this.setState({
        ...this.state,
        [name]: value,
      });
    };

    const submitForm = (e: ChangeEvent<HTMLFormElement>) => {
      e.preventDefault();
    };

    return (
      <>
        <div>Ngày sinh: {this.state.date}</div>
        <form action="" onSubmit={submitForm}>
          <input type="date" name="date" id="date" onChange={handleChange} />
          <input type="submit" />
        </form>
      </>
    );
  }
}
