import { useState } from "react";
import "./App.css";

export default function EventRSVPForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [attendees, setAttendees] = useState("");
  const [diet, setDiet] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [submission, setSubmission] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();
    const newSubmission = {
      id: Date.now(),
      name,
      email,
      attendees,
      diet,
      isChecked,
    };
    setSubmission([...submission, newSubmission]);
  }

  return (
    <div className="container">
      <h2>Event RSVP Form</h2>
      <form className="form-container" onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jonathan Putingtae"
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email@sample.com"
            required
          />
        </label>
        <label>
          Number of attendees:
          <input
            type="number"
            min="1"
            value={attendees}
            onChange={(e) => setAttendees(e.target.value)}
            placeholder="Number of attendees"
            required
          />
        </label>
        <label>
          Dietary preferences:
          <input
            type="text"
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
            placeholder="(Optional)"
          />
        </label>
        <label>
          Bringing additional guests?
          <input
            type="checkbox"
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
          />
        </label>
        <button type="submit">Submit RSVP</button>
      </form>

      {submission.map((submission) => (
        <div key={submission.id}>
          <h2>RSVP Submitted!</h2>
          <p>
            <b>Name:</b> {submission.name}
          </p>
          <p>
            <b>Email:</b> {submission.email}
          </p>
          <p>
            <b>Number of attendees:</b> {submission.attendees}
          </p>
          <p>
            <b>Dietary preferences:</b>{" "}
            {submission.diet ? (
              <span>{submission.diet}</span>
            ) : (
              <span>None</span>
            )}
          </p>
          <p>
            <b>Bringing addition guests:</b>{" "}
            {submission.isChecked ? <span>Yes</span> : <span>No</span>}
          </p>
        </div>
      ))}
    </div>
  );
}
