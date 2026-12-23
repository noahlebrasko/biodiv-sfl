import { Link } from 'react-router-dom';
import './InnerPages.css';

export default function AProposPage() {
  return (
    <main className="ap-wrap">
      <section className="ap-intro">
        <figure className="ap-photo">
          <img src="assets/commune/noah_gomes.jpg" alt="Noah Gomes" />
        </figure>
        <div>
          <div className="ap-kicker">À propos</div>
          <h1>Bonjour, je m&apos;appelle Noah Gomes</h1>
          <p className="ap-lead">
            J&apos;ai <b>20 ans</b> et j&apos;habite à <b>Saint-François-Lacroix</b>. Passionné par la nature, je recense régulièrement la faune, la flore et les champignons autour du village sur <b>iNaturalist</b> (<b>gms-no1</b>).
          </p>
        </div>
      </section>

      <section className="ap-sec">
        <h2>Mon parcours</h2>
        <div className="timeline">
          <div className="tl-step">
            <div className="tl-num">01 • FORMATION</div>
            <h3>GMNF à Malzéville</h3>
            <p>Études en <b>Gestion des Milieux Naturels et de la Faune (GMNF)</b> : écologie de terrain, gestion et <b>entretien des milieux naturels</b>, et suivis faunistiques.</p>
          </div>
          <div className="tl-step">
            <div className="tl-num">02 • SPÉCIALISATION</div>
            <h3>BTS GPN en Haute-Marne</h3>
            <p>Parcours en <b>Gestion et Protection de la Nature (BTS GPN)</b> pour approfondir l&apos;expertise naturaliste et la préservation des espaces.</p>
          </div>
          <div className="tl-step">
            <div className="tl-num">03 • AUJOURD&apos;HUI</div>
            <h3>Réserve naturelle au Luxembourg</h3>
            <p>Je travaille actuellement au <b>Luxembourg dans une réserve naturelle</b>, tout en poursuivant mes inventaires bénévoles autour de notre village.</p>
          </div>
        </div>
      </section>

      <section className="ap-sec" id="mentions">
        <h2>Mentions légales</h2>
        <div className="ap-card">
          <p>
            <b>Nature du site :</b> Initiative citoyenne et naturaliste indépendante — ce site n&apos;est pas le site officiel de la mairie de Saint-François-Lacroix.<br />
            <b>Éditeur :</b> Site gratuit et non commercial édité à titre personnel par <b>Noah Gomes</b> — Contact : <a href="mailto:gomesnoah57@gmail.com" style={{ color: '#14532d', fontWeight: 700 }}>gomesnoah57@gmail.com</a>.<br />
            <b>Hébergement :</b> GitHub Pages — <b>GitHub, Inc.</b>, 88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis (github.com).<br />
            <b>Crédits &amp; cartographie :</b> Les mentions d&apos;auteurs et licences figurent directement sous chaque photographie ; fonds cartographiques <b>IGN Géoplateforme</b> (BD ORTHO® / Plan IGN, Licence Ouverte 2.0).
          </p>
        </div>
      </section>

      <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
        <Link className="btn" to="/carte">Explorer la carte &rarr;</Link>
        <Link className="btn-outline" to="/milieux">Découvrir les 13 milieux naturels</Link>
        <Link className="btn-outline" to="/fiches">Consulter les Fiches Espèces</Link>
        <Link className="btn-outline" to="/agir">Agir au jardin (12 actions)</Link>
        <Link className="btn-outline" to="/quiz">Jouer au Quiz</Link>
      </div>
    </main>
  );
}
