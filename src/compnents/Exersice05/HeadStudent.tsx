import React, { Component } from "react";

export default class HeadStudent extends Component {
  render() {
    return (
      <div className="d-flex justify-content-between">
        <h2>Quản lý sinh viên</h2>
        <button className="btn btn-primary">Thêm mới sinh viên</button>
      </div>
    );
  }
}
