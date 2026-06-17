import layoutMapImg from '../assets/layout-map.jpg';

export default function VenueMap() {
  return (
    <section className="venue-map" id="layout">
      <div className="venue-map-inner">
        <p className="section-tag">⚡ 3D Venue Plan</p>
        <h2 className="section-title">Concert <span className="gold">Layout Map</span></h2>
        <p className="venue-map-subtitle">
          Familiarize yourself with the layout of Genesis Retreat Resort. Locate the VIP Zone, Couple & Girls Area, Stag/General Area, Food Courts, and Bar Zones.
        </p>
        
        <div className="venue-map-visual">
          <img 
            src={layoutMapImg} 
            alt="Sunstorm Concert 3D Venue Layout Map" 
            className="venue-map-img"
          />
        </div>
      </div>
    </section>
  );
}
