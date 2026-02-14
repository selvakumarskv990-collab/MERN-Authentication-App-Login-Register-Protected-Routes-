import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const Tables = () => {
  const [tableData, setTableData] = useState([{ id: "", name: "", age: "" }]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/tables", {
        headers: {
          Authorization: localStorage.getItem("authToken"),
        },
      })
      .then((res) => {
        setTableData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <h1>Tables Page</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((item, index) => (
            <tr key={index}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Tables;
