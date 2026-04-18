import skills from "../data/skillsData";
import SkillCard from "../components/SkillCard";
import "../components/skills.css";

function Skills() {
  return (
    <div className="skills-page">
      <h1 className="skills-title">My Skills</h1>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div
            key={index}
            style={{ animationDelay: `${index * 0.2}s` }}  // 🔥 stagger effect
          >
            <SkillCard
              category={skill.category}
              items={skill.items}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;