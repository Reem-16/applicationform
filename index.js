import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    message: "",
  });

  const [status, setStatus] = useState(null);

  // input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("✅ Application submitted successfully!");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          gender: "",
          message: "",
        });
      } else {
        setStatus(`❌ Error: ${data.error}`);
      }
    } catch (err) {
      setStatus("❌ Something went wrong.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center", // horizontal center
        alignItems: "center", // vertical center
        height: "100vh", // full screen height
        backgroundColor: "#f9f9f9", // halka background
        fontFamily: "Arial",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "400px",
          width: "100%",
          border: "2px solid #ccc",
          borderRadius: "10px",
          padding: "20px",
          backgroundColor: "white",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "10px" }}>
          Application Form
        </h1>

        <input
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            border: "1px solid #aaa",
            borderRadius: "5px",
          }}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            border: "1px solid #aaa",
            borderRadius: "5px",
          }}
        />

        <input
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            border: "1px solid #aaa",
            borderRadius: "5px",
          }}
        />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            border: "1px solid #aaa",
            borderRadius: "5px",
          }}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            border: "1px solid #aaa",
            borderRadius: "5px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#0070f3",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Submit
        </button>

        {status && (
          <p style={{ textAlign: "center", marginTop: "10px" }}>{status}</p>
        )}
      </form>
    </div>
  );
}