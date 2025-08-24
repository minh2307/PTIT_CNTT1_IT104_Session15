import React, { Component } from "react";

export default class TableListStudent extends Component {
  render() {
    return (
      <table className="table">
        <thead>
          <tr>
            <th scope="col">STT</th>
            <th scope="col">Mã sinh viên</th>
            <th scope="col">Tên sinh viên</th>
            <th scope="col">Ngày sinh</th>
            <th scope="col">Email</th>
            <th scope="col">trạng thái</th>
            <th scope="col">Chức năng</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>SV001</td>
            <td>Nguyễn Văn A</td>
            <td>21/12/2023</td>
            <td>nva@gmail.com</td>
            <td>
              <p className="btn btn-outline-success">Đang hoạt động</p>
            </td>
            <td>
              <button className="btn btn-outline-primary me-2">Chẵn</button>
              <button className="btn btn-outline-warning me-2">Sửa</button>
              <button className="btn btn-outline-danger ">Xoá</button>
            </td>
          </tr>
          <tr>
            <td>2</td>
            <td>SV002</td>
            <td>Nguyễn Văn B</td>
            <td>21/12/2023</td>
            <td>nvb@gmail.com</td>
            <td>
              <p className="btn btn-outline-danger">Ngừng hoạt động</p>
            </td>
            <td>
              <button className="btn btn-outline-primary me-2">chẵn</button>
              <button className="btn btn-outline-warning me-2">Sửa</button>
              <button className="btn btn-outline-danger ">Xoá</button>
            </td>
          </tr>
        </tbody>
      </table>
    );
  }
}
