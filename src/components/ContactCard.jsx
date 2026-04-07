function ContactCard({ name, email, phone, address }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "250px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
    }}>
      <h3>{name}</h3>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>Address: {address}</p>
    </div>
  );
}

export default ContactCard;