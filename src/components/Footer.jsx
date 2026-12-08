import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-foot">
      <b>Observatoire Citoyen de la Biodiversité — Saint-François-Lacroix (57320)</b>
      <br />
      Données naturalistes communales issues d&apos;iNaturalist (1 895 observations / 1 031 taxons),
      croisées avec INPN/TAXREF, Listes Rouges UICN &amp; ZNIEFF Lorraine.
      <br />
      Cartographie : IGN Géoplateforme (Plan IGN &amp; BD ORTHO®) • Projet de Noah Gomes •{' '}
      <Link to="/a-propos">Mentions légales</Link> •{' '}
      <a href="mailto:gomesnoah57@gmail.com">gomesnoah57@gmail.com</a>
    </footer>
  );
}
