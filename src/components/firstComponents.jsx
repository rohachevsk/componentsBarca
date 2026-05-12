import herb from "../images/herb.png";

function FirstComponent() {
  return (
    <section className="team-card">
      <h2>Barcelona</h2>
      <p>City: Barcelona</p>
      <p>Founded: 1899</p>

      <img className="team-card__image" src={herb} alt="Barcelona crest" />
    </section>
  );
}

export default FirstComponent;
