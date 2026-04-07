import React from "react";

export const personsData = [
  { name: "John Doe", dateOfBirth: "1990-01-15" },
  { name: "Jane Smith", dateOfBirth: "1985-05-20" },
  { name: "Alice Johnson", dateOfBirth: "1995-09-10" },
];

function PersonDetails() {

  function calculateAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }

  return (
    <div>
      <h2>Person Details</h2>

      {personsData.map((person, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <p>Name: {person.name}</p>
          <p>Date of Birth: {person.dateOfBirth}</p>
          <p>Age: {calculateAge(person.dateOfBirth)} years</p>
        </div>
      ))}
    </div>
  );
}

export default PersonDetails;