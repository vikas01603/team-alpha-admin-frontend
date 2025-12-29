import StatCard from "../components/dashboard/StatCard";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <div className="dashboard-stats">
        <StatCard title="Total Photos Uploaded" value="1,240" />
        <StatCard title="Storage Usage" value="32 GB" />
        <StatCard title="Pending Approvals" value="18" />
        <StatCard title="Website Traffic" value="12.4K visits" />
      </div>

      <div className="dashboard-traffic">
        <h3>Website Traffic Overview</h3>
        <div className="traffic-placeholder">
          Traffic chart will be displayed here
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
