import React, { useEffect, useState } from "react";
import { getSummary, login } from "./api";
import MetricsChart from "./components/MetricsChart";
import AlertsTable from "./components/AlertsTable";

const App = () => {
  const [token, setToken] = useState("");
  const [metricsData, setMetricsData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const doLogin = async () => {
      try {
        const res = await login("priyanshu", "mypassword");
        console.log("Login response:", res.data);
        setToken(res.data.token);
      } catch (err) {
        console.error("Login error:", err);
      }
    };
    doLogin();
  }, []);

  useEffect(() => {
    if (!token) return;

    const fetchSummary = async () => {
      try {
        const res = await getSummary(token);
        console.log("Fetched summary:", res.data);

        const summary = res.data;

        setMetricsData((prev) =>
          [
            ...prev,
            {
              time: new Date().toLocaleTimeString(),
              cpu: parseFloat(summary.avgCPU),
              memory: parseFloat(summary.avgMem),
            },
          ].slice(-20)
        );

        setAlerts(
          summary.lastAlerts && summary.lastAlerts.length
            ? summary.lastAlerts.map((a) => ({
                type: a.type,
                value: a.value,
                time: new Date(a.time).toLocaleTimeString(),
              }))
            : [
                {
                  type: "CPU",
                  value: "0",
                  time: new Date().toISOString(),
                },
                {
                  type: "Memory",
                  value: "0",
                  time: new Date().toISOString(),
                },
              ]
        );

        setLoading(false);
      } catch (err) {
        console.error("Error fetching summary:", err);
      }
    };

    fetchSummary();
    const interval = setInterval(fetchSummary, 5000); // every 5s
    return () => clearInterval(interval);
  }, [token]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Codexray Dashboard</h1>
      {loading && <p>Loading metrics...</p>}
      {!loading && <MetricsChart data={metricsData} />}
      {!loading && <AlertsTable alerts={alerts} />}
    </div>
  );
};

export default App;
