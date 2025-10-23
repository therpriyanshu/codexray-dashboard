import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

const MetricsChart = ({ data }) => {
  return (
    <LineChart
      width={700}
      height={350}
      data={data}
      margin={{ top: 20, right: 30, bottom: 20, left: 0 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="time" />
      <YAxis />
      <Tooltip />
      <Legend verticalAlign="top" />
      <Line type="monotone" dataKey="cpu" stroke="#8884d8" />
      <Line type="monotone" dataKey="memory" stroke="#82ca9d" />
    </LineChart>
  );
};

export default MetricsChart;
