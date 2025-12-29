function LeadTable() {
  return (
    <table className="lead-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Phone</th>
          <th>Event Type</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>Rahul & Ananya</td>
          <td>9876543210</td>
          <td>Wedding</td>
          <td>New</td>
          <td>View</td>
        </tr>

        <tr>
          <td>Arjun</td>
          <td>9123456780</td>
          <td>Pre-Wedding</td>
          <td>Follow-up</td>
          <td>View</td>
        </tr>
      </tbody>
    </table>
  );
}

export default LeadTable;
