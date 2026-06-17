import profilePhoto from "../assets/Profile.jpeg";

export default function Home() {
  return (
    <div className="hero">
      <div className="hero-text">
        <h1><b>WELCOME TO MY PORTFOLIO</b></h1>
        <p>Hello! I am a student learning web development.</p>
      </div>
      <img src={profilePhoto} alt="Priyanka Photo" />
    </div>
  );
}
