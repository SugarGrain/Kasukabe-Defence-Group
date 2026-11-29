import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { createClaim } from "../claimApi";

export default function ClaimForm({ onCreated }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ itemName: "", proofDescription: "" });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    try {
      await createClaim(form);
      setMsg("Claim submitted. Please wait for the admin's message.");
      setForm({ itemName: "", proofDescription: "" });
      onCreated();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card claim-form">
      <h2>Claim an Item</h2>
      <p>
        Claiming as <b>{user.name}</b> ({user.email})
      </p>
      <input
        name="itemName"
        placeholder="Item name (e.g. iPhone 18 Pro Max)"
        value={form.itemName}
        onChange={handleChange}
        required
      />
      <textarea
        name="proofDescription"
        placeholder="Describe proof of ownership: colour, where and when you lost it, any special mark. Do not write passwords here."
        value={form.proofDescription}
        onChange={handleChange}
        required
      />
      <button type="submit" className="btn btn-primary">Submit Claim</button>
      {msg && <p className="success-msg">{msg}</p>}
      {error && <p className="claim-error">{error}</p>}
    </form>
  );
}