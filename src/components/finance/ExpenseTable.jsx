function ExpenseTable() {
  return (
    <table className="expense-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Amount</th>
          <th>Note</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>12 Jan 2025</td>
          <td>Travel</td>
          <td>₹4,500</td>
          <td>Outstation shoot</td>
        </tr>

        <tr>
          <td>18 Jan 2025</td>
          <td>Equipment</td>
          <td>₹12,000</td>
          <td>Lens servicing</td>
        </tr>
      </tbody>
    </table>
  );
}

export default ExpenseTable;
