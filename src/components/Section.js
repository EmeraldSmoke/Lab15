import myLogo from '../minion.jpg';

function Section() {
  return (
    <section className="section">
      <img src="https://via.placeholder.com/150" alt="example" />
      <img src={myLogo} alt="Логотип" />

    </section>
  );
}

export default Section;
