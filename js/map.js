/* ============================================================
   APEXSHIELD ROOFING — SERVICE AREA MAP
   Leaflet.js interactive map with custom styling
   ============================================================ */

(function () {
  'use strict';

  window.addEventListener('DOMContentLoaded', function () {
    const mapEl = document.getElementById('service-map');
    if (!mapEl || typeof L === 'undefined') return;

    // Initialize map centered on Dallas
    const map = L.map('service-map', {
      center: [32.7767, -96.7970],
      zoom: 9,
      zoomControl: true,
      scrollWheelZoom: false,
      attributionControl: false
    });

    // Custom dark tile layer (CartoDB dark theme)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    // Custom marker icon
    const customIcon = L.divIcon({
      className: '',
      html: `
        <div style="
          background: #C62828;
          width: 40px;
          height: 40px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          box-shadow: 0 4px 16px rgba(198,40,40,0.5);
          border: 3px solid white;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="transform:rotate(45deg);font-size:16px;">🏠</div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -44]
    });

    // Add main marker
    L.marker([32.7767, -96.7970], { icon: customIcon })
      .addTo(map)
      .bindPopup(`
        <div style="font-family:'Space Grotesk',sans-serif;padding:8px;">
          <strong style="color:#0B1F35;font-size:16px;">ApexShield Roofing</strong><br>
          <span style="color:#6b7280;font-size:13px;">Dallas, TX — Headquarters</span><br>
          <a href="tel:18007663776" style="color:#C62828;font-weight:700;font-size:14px;">📞 1-800-766-3776</a>
        </div>
      `, { maxWidth: 220 })
      .openPopup();

    // Service area circle
    L.circle([32.7767, -96.7970], {
      color: '#C62828',
      fillColor: '#C62828',
      fillOpacity: 0.06,
      weight: 2,
      dashArray: '6, 6',
      radius: 60000 // 60km radius (~37 miles)
    }).addTo(map);

    // City markers
    const cities = [
      { name: 'Fort Worth', lat: 32.7555, lng: -97.3308 },
      { name: 'Plano', lat: 33.0198, lng: -96.6989 },
      { name: 'Arlington', lat: 32.7357, lng: -97.1081 },
      { name: 'Garland', lat: 32.9126, lng: -96.6389 },
      { name: 'Irving', lat: 32.8140, lng: -96.9489 },
      { name: 'Frisco', lat: 33.1506, lng: -96.8236 },
      { name: 'McKinney', lat: 33.1972, lng: -96.6397 },
      { name: 'Denton', lat: 33.2148, lng: -97.1331 }
    ];

    const dotIcon = L.divIcon({
      className: '',
      html: `<div style="width:10px;height:10px;background:#0B1F35;border:2px solid rgba(255,255,255,0.5);border-radius:50;box-shadow:0 2px 6px rgba(0,0,0,0.4);border-radius:50%;"></div>`,
      iconSize: [10, 10],
      iconAnchor: [5, 5]
    });

    cities.forEach(function (city) {
      L.marker([city.lat, city.lng], { icon: dotIcon })
        .addTo(map)
        .bindTooltip(city.name, {
          permanent: false,
          className: 'map-tooltip',
          direction: 'top'
        });
    });

    // Add custom tooltip style
    const style = document.createElement('style');
    style.textContent = `
      .map-tooltip {
        background: #0B1F35;
        color: white;
        border: none;
        border-radius: 6px;
        font-family: 'Space Grotesk', sans-serif;
        font-weight: 600;
        font-size: 12px;
        padding: 4px 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      }
      .map-tooltip::before { border-top-color: #0B1F35; }
      .leaflet-popup-content-wrapper {
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
      }
      .leaflet-popup-tip { background: white; }
    `;
    document.head.appendChild(style);

    // Invalidate size after section becomes visible (for lazy sections)
    const observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        setTimeout(function () { map.invalidateSize(); }, 100);
        observer.disconnect();
      }
    });
    observer.observe(mapEl);
  });

})();
