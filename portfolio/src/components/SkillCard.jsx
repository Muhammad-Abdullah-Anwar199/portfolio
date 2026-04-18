import "../components/skills.css";

function SkillCard({ category, items }) {
  return (
    <div className="skill-card">
      <h2>{category}</h2>
      <p>{items.join(", ")}</p>
    </div>
  );
}

export default SkillCard;