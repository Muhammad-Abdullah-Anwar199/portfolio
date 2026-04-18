import HeroSection from "../components/HeroSection";
import profile from "../data/profileData";

function Home() {
  return (
    <HeroSection
      name={profile.name}
      title={profile.title}
    />
  );
}

export default Home;