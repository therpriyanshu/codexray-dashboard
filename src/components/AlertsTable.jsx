import React from "react";

const AlertsTable = ({ alerts }) => {
  return (
    <table
      border="1"
      cellPadding="8"
      style={{ marginTop: "20px", width: "700px", borderCollapse: "collapse" }}
    >
      <thead>
        <tr>
          <th>Type</th>
          <th>Value</th>
          <th>Timestamp</th>
        </tr>
      </thead>
      <tbody>
        {alerts.map((alert, idx) => (
          <tr key={idx}>
            <td>{alert.type}</td>
            <td>{alert.value}</td>
            <td>{alert.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default AlertsTable;
