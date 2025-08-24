import React, { Component } from "react";

export default class Pagination extends Component {
  render() {
    return (
      <div className="d-flex d-flex justify-content-end ">
        <button className="me-2 btn btn-outline-secondary rounded-5">
          &lt;
        </button>
        <button className="me-2 btn btn-outline-secondary rounded-5">1</button>
        <button className="me-2 btn btn-outline-secondary rounded-5">2</button>
        <button className="me-2 btn btn-outline-secondary rounded-5">3</button>
        <button className="me-2 btn btn-outline-secondary rounded-5">4</button>
        <button className="me-2 btn btn-outline-secondary rounded-5">5</button>
        <button className="btn btn-outline-secondary rounded-5">&gt;</button>
      </div>
    );
  }
}
