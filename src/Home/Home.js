import "./Home.css";

function Home() {
  return (
    <div className="home">
      {/* Image Section */}
      <img
        className="home-image"
        src="https://sm.ign.com/ign_in/screenshot/default/bgmi-kalki_1xcp.jpg"
        alt="BGMI"
      />

      {/* Content 1 */}
      <div className="home-content">
        <h1>WELCOME TO WAR ZONE!</h1>
        <p>
          BGMI (Battlegrounds Mobile India) is a battle royale game where players
          fight to survive. It is full of action, strategy, and teamwork.
        </p>
      </div>

      {/* Content 2 */}
      <div className="home-content">
        <h1>TEAMWORK & STRATEGY</h1>
        <p>
          BGMI teaches teamwork and planning. Squad members support each other,
          share resources, and fight together to win matches.
        </p>
      </div>

      {/* Content 3 */}
      <div className="home-content">
        <h1>BGMI COMMUNITY</h1>
        <p>
          BGMI has a huge gaming community in India. Players compete, stream,
          and build friendships through this game.
        </p>
      </div>
    </div>
  );
}

export default Home;
