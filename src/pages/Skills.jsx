const skillsList = ["HTML", "CSS", "JavaScript", "Basic Python", "C Programming"];

export default function Skills() {
  return (
    <>
      <h1>My Skills</h1>
      <ul className="skills">
        {skillsList.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </>
  );
}