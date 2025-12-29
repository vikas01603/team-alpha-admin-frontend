import ExpenseTable from "../components/finance/ExpenseTable";
import PaymentPlans from "../components/finance/PaymentPlans";
import ProfitChart from "../components/finance/ProfitChart";

function Finance() {
  return (
    <div>
      <h1>Finance</h1>

      <div className="finance-grid">
        <PaymentPlans />
        <ProfitChart />
      </div>

      <div className="finance-section">
        <h3>Expenses</h3>
        <ExpenseTable />
      </div>
    </div>
  );
}

export default Finance;
