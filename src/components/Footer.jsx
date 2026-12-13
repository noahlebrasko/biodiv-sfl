import { Link } from 'react-router-dom';
import dashData from '../data/dashboard_data.json';

export default function Footer() {
  const m = dashData.metrics || {};
  const obs = Number(m.total_obs || 2000).toLocaleString('fr-FR');
  const taxa = Number(m.total_taxa || 1084).toLocaleString('fr-FR');
  return (
    <footer className="site-foot">
      <b>Observatoire Citoyen de la Biodiversité — Saint-François-Lacroix (57320)</b>
      <br />
      Données naturalistes communales issues d&apos;iNaturalist ({obs} observations / {taxa} taxons),
      croisées avec INPN/TAXREF, Listes Rouges UICN &amp; ZNIEFF Lorraine.
      <br />
      Cartographie : IGN Géoplateforme (Plan IGN &amp; BD ORTHO®) • Projet de Noah Gomes •{' '}
      <Link to="/a-propos">Mentions légales</Link> •{' '}
      <a href="mailto:gomesnoah57@gmail.com">gomesnoah57@gmail.com</a>
    </footer>
  );
}
