import LeadTable from "../components/crm/LeadTable";
import LeadForm from "../components/crm/LeadForm";
import FollowUpList from "../components/crm/FollowUpList";
import InvoiceGenerator from "../components/crm/InvoiceGenerator";

function CRM() {
  return (
    <div>
      <h1>CRM</h1>

      <div className="crm-grid">
        <LeadForm />
        <FollowUpList />
      </div>

      <div className="crm-section">
        <LeadTable />
      </div>

      <div className="crm-section">
        <InvoiceGenerator />
      </div>
    </div>
  );
}

export default CRM;
