import React, { Component } from "react";

export default class SortSearch extends Component {
  render() {
    return (
      <div className="d-flex justify-content-end">
        <select name="" id="" value="Sắp xếp theo tuổi" className="me-2">
          <option value="">Sắp xếp theo tuổi</option>
        </select>
        <input
          type="text"
          name=""
          id=""
          placeholder="Tìm kiếm từ khoá theo tên hoặc email"
        />
      </div>
    );
  }
}
