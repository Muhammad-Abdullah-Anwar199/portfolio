import "../components/hero.css";
import profile from "../assets/images/profile.png";

function HeroSection({ name, title}) {
  return (
    <div className="hero">
      <div className="hero-content">

        {/* Image */}
        <div className="hero-image">
          <img src={profile} alt="profile" />
        </div>

        {/* Text */}
        <div className="hero-text">
          <h3>Hello, I am</h3>
          <h1 className="name-txt">{name}</h1>
          <h2>{title}</h2>
        </div>

      </div>
    </div>
  );
}

export default HeroSection;