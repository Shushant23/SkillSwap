import React, { useState } from "react";
import "./style.css";

const SKILLS = [
  { id: "cooking", icon: "🍳", label: "Cooking" },
  { id: "guitar", icon: "🎸", label: "Guitar" },
  { id: "coding", icon: "💻", label: "Coding" },
  { id: "french", icon: "🗣️", label: "French" },
  { id: "yoga", icon: "🧘", label: "Yoga" },
  { id: "art", icon: "🎨", label: "Art" },
  { id: "photography", icon: "📷", label: "Photography" },
  { id: "fitness", icon: "🏋️‍♀️", label: "Fitness" },
];

function SkillOption({ skill }) {
  return (
    <option value={skill.id}>
      {skill.icon} {skill.label}
    </option>
  );
}

function calculateMatch(offerA, learnA, offerB, learnB) {
  let score = 0;
  if (offerA === learnB) score += 50;
  if (offerB === learnA) score += 50;
  return score;
}

export default function App() {
  const [form, setForm] = useState({
    name: "",
    offer: "",
    learn: "",
    contact: "",
  });

  const [swaps, setSwaps] = useState([]);

  const [selectedProfile, setSelectedProfile] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.offer === form.learn) {
      alert("You must offer and learn different skills!");
      return;
    }
    setSwaps([...swaps, { ...form, id: Date.now() }]);
    setForm({ name: "", offer: "", learn: "", contact: "" });
  };

  return (
    <div className="container">
      <header>
        <h1>🎓 SkillSwap</h1>
        <p>Exchange skills with others by offering what you know and learning what you want!</p>
      </header>

      <section className="form-section">
        <h2>Create Your Swap Profile</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <select name="offer" value={form.offer} onChange={handleChange} required>
            <option value="">Offer Skill</option>
            {SKILLS.map((skill) => (
              <SkillOption key={skill.id} skill={skill} />
            ))}
          </select>
          <select name="learn" value={form.learn} onChange={handleChange} required>
            <option value="">Want to Learn</option>
            {SKILLS.map((skill) => (
              <SkillOption key={skill.id} skill={skill} />
            ))}
          </select>
          <input
            name="contact"
            placeholder="Contact Info (email or phone)"
            value={form.contact}
            onChange={handleChange}
            required
          />
          <button type="submit">Add My Swap</button>
        </form>
      </section>

      <section className="swaps-section">
        <h2>Active Skill Swaps</h2>
        {swaps.length === 0 && <p>No swaps yet. Add yours above!</p>}
        <ul className="swap-list">
          {swaps.map((swap) => (
            <li key={swap.id} className="swap-card">
              <div>
                <strong>{swap.name}</strong>
                <p>
                  Offers: {SKILLS.find((s) => s.id === swap.offer)?.icon}{" "}
                  {SKILLS.find((s) => s.id === swap.offer)?.label}
                </p>
                <p>
                  Wants: {SKILLS.find((s) => s.id === swap.learn)?.icon}{" "}
                  {SKILLS.find((s) => s.id === swap.learn)?.label}
                </p>
              </div>
              <button onClick={() => setSelectedProfile(swap)}>View Profile</button>
            </li>
          ))}
        </ul>
      </section>

      {selectedProfile && (
        <div className="modal" onClick={() => setSelectedProfile(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedProfile.name}'s Profile</h3>
            <p>
              <strong>Offers:</strong>{" "}
              {SKILLS.find((s) => s.id === selectedProfile.offer)?.icon}{" "}
              {SKILLS.find((s) => s.id === selectedProfile.offer)?.label}
            </p>
            <p>
              <strong>Wants to Learn:</strong>{" "}
              {SKILLS.find((s) => s.id === selectedProfile.learn)?.icon}{" "}
              {SKILLS.find((s) => s.id === selectedProfile.learn)?.label}
            </p>
            <p>
              <strong>Contact:</strong> {selectedProfile.contact}
            </p>

            <h4>Match Scores</h4>
            <ul>
              {swaps
                .filter((s) => s.id !== selectedProfile.id)
                .map((other) => {
                  const score = calculateMatch(
                    selectedProfile.offer,
                    selectedProfile.learn,
                    other.offer,
                    other.learn
                  );
                  return (
                    <li
                      key={other.id}
                      style={{ color: score > 0 ? "green" : "gray" }}
                    >
                      {other.name} - {score}%
                    </li>
                  );
                })}
            </ul>

            <button onClick={() => setSelectedProfile(null)}>Close</button>
          </div>
        </div>
      )}

      <footer>
        <p>Made by Shushant Singh</p>
      </footer>
    </div>
  );
}
