import "./About.css";

function About() {
  return (
    <div className="about">

      {/* First Full Screen Image */}
      <img
        className="about-image"
        src="https://s3b.cashify.in/gpro/uploads/2021/08/30131823/BGMI-2-1024x512.jpg"
        alt="BGMI Banner"
      />
      <div className="about-content">
        <h1>About BGMI</h1>
        <p>
          BGMI (Battlegrounds Mobile India) is a popular battle royale game made
          specially for Indian players. It offers realistic graphics, intense
          battles, and exciting survival gameplay.
        </p>
      </div>
      {/* Second Full Screen Image */}
      <img
        className="about-image"
        src="https://images.hindustantimes.com/tech/img/2021/11/16/1600x900/BGMI_1636435464818_1637037552119.jpg"
        alt="BGMI Gameplay"
      />

      <div className="about-content">
        <h1>Teamwork & Strategy</h1>
        <p>
          BGMI is not just about shooting, it is about teamwork and strategy.
          Players work together in squads, plan attacks, and support each other
          to win matches.
        </p>
      </div>

      {/* Third Full Screen Image */}
      <img
        className="about-image"
        src="https://media.licdn.com/dms/image/v2/D5612AQFP1zua9rFC6g/article-cover_image-shrink_720_1280/B56ZfQmbxgHUAI-/0/1751551429122?e=2147483647&v=beta&t=kw1D5d0SxIKVyrN1CTQRHq7diNRMI0ENRMMxnTo3E2E"
        alt="BGMI Action"
      />

      <div className="about-content">
        <h1>Gaming Community</h1>
        <p>
          BGMI has built a huge gaming community in India. It connects millions
          of players and creates a strong competitive and friendly environment.
        </p>
      </div>

    </div>
  );
}

export default About;
