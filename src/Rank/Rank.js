import "./Rank.css";

function Rank() {
  return (
    <div className="rank">

      {/* First Rank Section */}
      <img
        className="rank-image"
        src="https://i0.wp.com/techibeereview.com/wp-content/uploads/2023/10/BGMI-Tier-Reset.jpg?resize=840%2C377&ssl=1"
        alt="BGMI Rank"
      />
      <div className="rank-content">
        <h1>BGMI Rank System</h1>
        <p>Start your journey from Bronze and climb up to Conqueror.</p>
        <ul>
          <li>Bronze</li>
          <li>Silver</li>
          <li>Gold</li>
          <li>Platinum</li>
        </ul>
      </div>

      {/* Second Rank Section */}
      <img
        className="rank-image"
        src="https://i.ytimg.com/vi/_2Tv4G_VLi0/maxresdefault.jpg"
        alt="BGMI Gameplay"
      />
      <div className="rank-content">
        <h1>Advanced Ranks</h1>
        <p>After Platinum, the battle becomes more competitive.</p>
        <ul>
          <li>Diamond</li>
          <li>Crown</li>
        </ul>
      </div>

      {/* Third Rank Section */}
      <img
        className="rank-image"
        src="https://wallpapers.com/images/featured/pubg-conqueror-p7lvrq8xk3gp2nc6.jpg"
        alt="BGMI Conqueror"
      />
      <div className="rank-content">
        <h1>Elite Level</h1>
        <p>Only top players reach the highest ranks.</p>
        <ul>
          <li>Ace</li>
          <li>Conqueror</li>
        </ul>
      </div>

    </div>
  );
}

export default Rank;
