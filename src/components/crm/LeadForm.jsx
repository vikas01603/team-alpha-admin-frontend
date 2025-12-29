function LeadForm() {
  return (
    <div className="lead-form">
      <h3>Add New Lead</h3>

      <form>
        <input type="text" placeholder="Client Name" />
        <input type="text" placeholder="Phone Number" />
        <input type="email" placeholder="Email (optional)" />

        <select>
          <option>Event Type</option>
          <option>Wedding</option>
          <option>Pre-Wedding</option>
          <option>Engagement</option>
        </select>

        <select>
          <option>Status</option>
          <option>New</option>
          <option>Follow-up</option>
          <option>Converted</option>
        </select>

        <textarea placeholder="Notes"></textarea>

        <button type="submit">Add Lead</button>
      </form>
    </div>
  );
}

export default LeadForm;
