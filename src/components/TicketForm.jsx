import { useState } from "react";
import { postTicket } from "../api";

export default function TicketForm() {
  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    description: "",
    issue_type: ""
  });
  const [ticketId, setTicketId] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const validateEmail = (email) => {
    // Simple email regex validation
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.customer_name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!form.customer_email.trim() || !validateEmail(form.customer_email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.description.trim()) {
      setError("Please describe your issue.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const res = await postTicket(form);
      setTicketId(res.data.ticket_id);
      setForm({
        customer_name: "",
        customer_email: "",
        description: "",
        issue_type: ""
      });
    } catch (error) {
      setError("⚠️ Failed to submit ticket. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f3f4f6",
        borderRadius: 16,
        padding: 24,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto",
      }}
    >
      <h2 style={{ fontSize: 20, fontWeight: "bold", marginBottom: 16 }}>
        Raise an Issue
      </h2>

      {ticketId ? (
        <p style={{ color: "#16a34a", fontWeight: "600" }}>
          ✅ Ticket created! ID: {ticketId}
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {error && (
            <p style={{ color: "#dc2626", marginBottom: 12, fontWeight: "600" }}>
              {error}
            </p>
          )}

          <input
            type="text"
            name="customer_name"
            placeholder="Your Name"
            value={form.customer_name}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px 12px",
              marginBottom: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 14,
              outline: "none",
            }}
            disabled={submitting}
            required
          />

          <input
            type="email"
            name="customer_email"
            placeholder="Your Email"
            value={form.customer_email}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px 12px",
              marginBottom: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 14,
              outline: "none",
            }}
            disabled={submitting}
            required
          />

          <textarea
            name="description"
            placeholder="Describe your issue"
            value={form.description}
            onChange={handleChange}
            rows={4}
            style={{
              width: "100%",
              padding: "10px 12px",
              marginBottom: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 14,
              resize: "vertical",
              outline: "none",
            }}
            disabled={submitting}
            required
          />

          <select
            name="issue_type"
            value={form.issue_type}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px 12px",
              marginBottom: 16,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 14,
              outline: "none",
              backgroundColor: "white",
            }}
            disabled={submitting}
          >
            <option value="">Select Issue Type (optional)</option>
            <option value="billing">Billing</option>
            <option value="technical">Technical</option>
            <option value="feedback">Feedback</option>
            <option value="other">Other</option>
          </select>

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: "100%",
              backgroundColor: submitting ? "#93c5fd" : "#2563eb",
              color: "white",
              padding: "12px",
              borderRadius: 8,
              border: "none",
              fontWeight: "bold",
              fontSize: 16,
              cursor: submitting ? "not-allowed" : "pointer",
              transition: "background-color 0.3s ease",
            }}
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      )}
    </div>
  );
}
