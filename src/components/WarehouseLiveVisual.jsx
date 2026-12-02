import { useState, useEffect } from 'react';
import { Box, CheckCircle2 } from 'lucide-react';

export function WarehouseLiveVisual({ stats }) {
  const [bagCount, setBagCount] = useState(174);
  const [gateStatus, setGateStatus] = useState('ANPR VERIFIED');

  useEffect(() => {
    const bagInterval = setInterval(() => {
      setBagCount((prev) => (prev >= 250 ? 160 : prev + 1));
    }, 2200);

    const gateInterval = setInterval(() => {
      setGateStatus((prev) => (prev === 'ANPR VERIFIED' ? 'GATE PASS CLEAR' : 'ANPR VERIFIED'));
    }, 6000);

    return () => {
      clearInterval(bagInterval);
      clearInterval(gateInterval);
    };
  }, []);

  return (
    <div className="tm-live-visual-card">
      {/* Base 3D Isometric Warehouse Frame */}
      <div className="tm-live-base-frame">
        <img
          src="/isometric-warehouse-clean.jpg"
          alt="CargoProof 3D isometric warehouse logistics operations with moving vehicles and bag conveyor"
          className="tm-live-base-img"
          loading="eager"
        />

        {/* Ambient Gradient for Cinematic Contrast */}
        <div className="tm-live-ambient-vignette" aria-hidden="true" />

        {/* Floating Top Left Camera HUD Pill */}
        <div className="tm-live-cam-pill tm-cam-pill-left">
          <span className="tm-live-pulse-dot" />
          <span>LIVE MONITOR · GATE & BAY 02</span>
        </div>

        {/* Floating Top Right Business Activity Pill */}
        <div className="tm-live-cam-pill tm-cam-pill-right">
          <span>ACTIVE YARD &amp; BAY TRACKING</span>
        </div>

        {/* Inbound Truck Entering from the Road (White Container Truck matching the depot fleet) */}
        <div className="tm-road-truck-system" title="Inbound delivery vehicle verification">
          <div className="tm-road-truck-wrapper">
            {/* Floating Vehicle Number Plate ID Tag above the truck */}
            <div className="tm-truck-plate-tag">
              <span className="tm-truck-dot" />
              <strong className="tm-plate-text">MP 04 HE 4120</strong>
              <span className="tm-plate-type">VERIFIED</span>
            </div>

            {/* 3D Isometric White Transport Truck SVG — Pose A: Driving Up-Right (-30 deg) */}
            <svg
              viewBox="0 0 175 105"
              className="tm-inbound-truck-svg tm-truck-pose-upright"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="topRoofGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F1F5F9" />
                </linearGradient>
                <linearGradient id="sideWallGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E2E8F0" />
                  <stop offset="15%" stopColor="#F8FAFC" />
                  <stop offset="85%" stopColor="#F1F5F9" />
                  <stop offset="100%" stopColor="#CBD5E1" />
                </linearGradient>
                <linearGradient id="rearWallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#94A3B8" />
                </linearGradient>
                <linearGradient id="cabWindshield" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="70%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
              </defs>

              {/* Realistic Ground Contact Shadows */}
              <polygon points="12,85 38,98 165,42 140,30" fill="#0F172A" opacity="0.45" />
              <ellipse cx="90" cy="72" rx="72" ry="14" fill="#0F172A" opacity="0.35" />

              {/* 1. TRAILER CHASSIS & UNDERBELLY */}
              <polygon points="38,91 118,51 118,57 38,97" fill="#1E293B" />
              {/* Aero side skirt between landing gear and axles */}
              <polygon points="68,76 112,54 112,61 68,83" fill="#334155" />
              {/* Landing gear legs */}
              <rect x="106" y="54" width="3" height="8" fill="#64748B" />

              {/* 2. TRAILER BODY (ISOMETRIC 3D CONTAINER) */}
              {/* Rear Face (Back of container trailer, facing down-left) */}
              <polygon points="16,47 40,59 40,93 16,81" fill="url(#rearWallGrad)" stroke="#94A3B8" strokeWidth="0.8" />
              {/* Rear Door Split & Lock Rods */}
              <line x1="28" y1="53" x2="28" y2="87" stroke="#64748B" strokeWidth="1.2" />
              <line x1="24" y1="51" x2="24" y2="85" stroke="#94A3B8" strokeWidth="0.8" />
              <line x1="32" y1="55" x2="32" y2="89" stroke="#94A3B8" strokeWidth="0.8" />
              {/* Red tail-light clusters */}
              <rect x="18" y="78" width="5" height="2" fill="#EF4444" />
              <rect x="33" y="86" width="5" height="2" fill="#EF4444" />

              {/* Side Wall (Clean white container wall facing viewer) */}
              <polygon points="40,59 120,19 120,53 40,93" fill="url(#sideWallGrad)" stroke="#CBD5E1" strokeWidth="0.8" />
              
              {/* Container Vertical Panel Corrugation Seams */}
              <line x1="53" y1="52" x2="53" y2="86" stroke="#CBD5E1" strokeWidth="0.8" />
              <line x1="66" y1="46" x2="66" y2="80" stroke="#CBD5E1" strokeWidth="0.8" />
              <line x1="79" y1="39" x2="79" y2="73" stroke="#CBD5E1" strokeWidth="0.8" />
              <line x1="92" y1="33" x2="92" y2="67" stroke="#CBD5E1" strokeWidth="0.8" />
              <line x1="105" y1="26" x2="105" y2="60" stroke="#CBD5E1" strokeWidth="0.8" />

              {/* Modern Logistics Fleet Stripe */}
              <polygon points="40,84 120,44 120,48 40,88" fill="#2563EB" opacity="0.9" />
              <polygon points="40,88 120,48 120,50 40,90" fill="#3B82F6" opacity="0.8" />

              {/* Top Roof Face (Crisp sunlit white) */}
              <polygon points="16,47 40,59 120,19 96,7" fill="url(#topRoofGrad)" stroke="#E2E8F0" strokeWidth="0.8" />

              {/* Reinforced Corner Castings */}
              <polygon points="38,57 41,58 41,62 38,61" fill="#94A3B8" />
              <polygon points="117,18 120,19 120,23 117,22" fill="#94A3B8" />
              <polygon points="15,46 17,47 17,50 15,49" fill="#94A3B8" />
              <polygon points="94,6 97,7 97,10 94,9" fill="#94A3B8" />

              {/* 3. FIFTH WHEEL COUPLING & CAB GAP */}
              <rect x="117" y="44" width="7" height="6" fill="#0F172A" />
              {/* Exhaust stack behind cab */}
              <line x1="123" y1="20" x2="123" y2="40" stroke="#64748B" strokeWidth="2" />
              <circle cx="123" cy="19" r="1.2" fill="#94A3B8" />

              {/* 4. TRACTOR CAB (LEADING AT FRONT-RIGHT) */}
              {/* Cab Aero Wind Deflector (Roof) */}
              <polygon points="121,21 149,7 131,-2 103,12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />
              
              {/* Cab Side Body (White with door line) */}
              <polygon points="121,21 149,7 155,35 125,50" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
              {/* Driver Side Window (Dark tinted) */}
              <polygon points="127,24 143,16 145,26 129,34" fill="#0F172A" stroke="#1E293B" strokeWidth="0.6" />
              {/* Window Cyan Glass Reflection */}
              <line x1="129" y1="25" x2="141" y2="19" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
              {/* Door handle */}
              <line x1="131" y1="37" x2="135" y2="35" stroke="#94A3B8" strokeWidth="1.2" />

              {/* Cab Front Face (Windshield, Grille, Headlights) */}
              {/* Front Face Base */}
              <polygon points="131,-2 149,7 155,35 137,26" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="0.8" />
              
              {/* Large Aerodynamic Front Windshield */}
              <polygon points="133,1 147,8 150,19 135,12" fill="url(#cabWindshield)" />
              {/* Windshield Sun Visor (Black top strip) */}
              <polygon points="133,1 147,8 148,11 134,4" fill="#0F172A" />
              {/* Sky Reflection on Windshield */}
              <line x1="136" y1="6" x2="147" y2="11" stroke="#38BDF8" strokeWidth="1.2" opacity="0.8" />

              {/* Black Radiator Grille with Chrome Bars */}
              <polygon points="137,17 151,24 153,30 139,23" fill="#0F172A" />
              <line x1="138" y1="19" x2="151" y2="25" stroke="#E2E8F0" strokeWidth="0.8" />
              <line x1="138" y1="22" x2="152" y2="28" stroke="#E2E8F0" strokeWidth="0.8" />

              {/* Front Aero Bumper */}
              <polygon points="137,27 154,35 155,38 138,30" fill="#334155" />
              {/* Projector LED Headlights */}
              <circle cx="152" cy="32" r="2.2" fill="#FEF08A" />
              <circle cx="152" cy="32" r="1.2" fill="#FFFFFF" />
              <circle cx="140" cy="26" r="2" fill="#FEF08A" />
              <circle cx="140" cy="26" r="1" fill="#FFFFFF" />

              {/* Side Mirror (Mounted on Cab Pillar) */}
              <rect x="149" y="16" width="3" height="7" rx="1" fill="#0F172A" stroke="#475569" strokeWidth="0.5" />
              <line x1="147" y1="18" x2="149" y2="18" stroke="#0F172A" strokeWidth="1" />

              {/* 5. WHEELS & AXLES (DETAILED TIRES WITH SILVER HUBS) */}
              {/* Trailer Rear Tandem Axles */}
              <ellipse cx="50" cy="91" rx="5.5" ry="7" fill="#0F172A" />
              <ellipse cx="50" cy="91" rx="3" ry="4" fill="#E2E8F0" />
              <circle cx="50" cy="91" r="1.2" fill="#0F172A" />

              <ellipse cx="64" cy="84" rx="5.5" ry="7" fill="#0F172A" />
              <ellipse cx="64" cy="84" rx="3" ry="4" fill="#E2E8F0" />
              <circle cx="64" cy="84" r="1.2" fill="#0F172A" />

              {/* Tractor Drive Axle */}
              <ellipse cx="127" cy="52" rx="5.5" ry="7" fill="#0F172A" />
              <ellipse cx="127" cy="52" rx="3" ry="4" fill="#E2E8F0" />
              <circle cx="127" cy="52" r="1.2" fill="#0F172A" />

              {/* Tractor Steer Axle (Front) */}
              <ellipse cx="147" cy="42" rx="5.5" ry="7" fill="#0F172A" />
              <ellipse cx="147" cy="42" rx="3" ry="4" fill="#E2E8F0" />
              <circle cx="147" cy="42" r="1.2" fill="#0F172A" />
            </svg>

            {/* 3D Isometric White Transport Truck SVG — Pose B: Turning Down-Right (+30 deg) Around Corner */}
            <svg
              viewBox="0 0 175 105"
              className="tm-inbound-truck-svg tm-truck-pose-turn"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Ground Shadow */}
              <polygon points="15,46 42,32 162,92 135,104" fill="#0F172A" opacity="0.42" />
              <ellipse cx="90" cy="70" rx="70" ry="14" fill="#0F172A" opacity="0.3" />

              {/* Trailer Chassis */}
              <polygon points="24,47 118,94 118,88 24,41" fill="#1E293B" />

              {/* Trailer Rear Left Face */}
              <polygon points="18,12 42,0 42,34 18,46" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.8" />
              <rect x="21" y="40" width="4" height="2" fill="#EF4444" />

              {/* Trailer Side Wall Facing Viewer (Down-Right Slope) */}
              <polygon points="18,12 104,55 104,88 18,45" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
              <line x1="35" y1="21" x2="35" y2="54" stroke="#CBD5E1" strokeWidth="0.8" />
              <line x1="52" y1="29" x2="52" y2="62" stroke="#CBD5E1" strokeWidth="0.8" />
              <line x1="69" y1="38" x2="69" y2="71" stroke="#CBD5E1" strokeWidth="0.8" />
              <line x1="86" y1="46" x2="86" y2="79" stroke="#CBD5E1" strokeWidth="0.8" />
              {/* Blue Fleet Stripe */}
              <polygon points="18,37 104,80 104,84 18,41" fill="#2563EB" opacity="0.9" />
              <polygon points="18,41 104,84 104,86 18,43" fill="#3B82F6" opacity="0.8" />

              {/* Trailer Sunlit Top Roof */}
              <polygon points="18,12 42,0 128,43 104,55" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />

              {/* Fifth Wheel Gap */}
              <rect x="103" y="75" width="7" height="6" fill="#0F172A" />

              {/* Tractor Cab Leading Down-Right */}
              <polygon points="109,54 133,42 155,53 131,65" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />
              <polygon points="109,54 131,65 135,93 111,81" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
              {/* Driver Side Window */}
              <polygon points="115,61 129,68 130,78 116,71" fill="#0F172A" />
              <line x1="117" y1="63" x2="128" y2="69" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
              {/* Front Cab Face (Windshield, Grille, LEDs) */}
              <polygon points="131,65 155,53 159,81 135,93" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="0.8" />
              <polygon points="133,67 153,57 155,68 135,78" fill="#0F172A" />
              <line x1="136" y1="71" x2="152" y2="63" stroke="#38BDF8" strokeWidth="1.2" opacity="0.8" />
              <polygon points="136,80 155,71 157,78 138,87" fill="#0F172A" />
              <circle cx="155" cy="82" r="2.1" fill="#FEF08A" />
              <circle cx="139" cy="90" r="2.0" fill="#FEF08A" />

              {/* Wheels */}
              <ellipse cx="32" cy="52" rx="5.5" ry="7" fill="#0F172A" />
              <ellipse cx="32" cy="52" rx="3" ry="4" fill="#E2E8F0" />
              <ellipse cx="46" cy="59" rx="5.5" ry="7" fill="#0F172A" />
              <ellipse cx="46" cy="59" rx="3" ry="4" fill="#E2E8F0" />
              <ellipse cx="116" cy="86" rx="5.5" ry="7" fill="#0F172A" />
              <ellipse cx="116" cy="86" rx="3" ry="4" fill="#E2E8F0" />
              <ellipse cx="134" cy="95" rx="5.5" ry="7" fill="#0F172A" />
              <ellipse cx="134" cy="95" rx="3" ry="4" fill="#E2E8F0" />
            </svg>

            {/* Clean Computer Vision Bounding Box HUD */}
            <div className="tm-truck-bbox-frame">
              <span className="tm-bbox-c tm-c-tl" />
              <span className="tm-bbox-c tm-c-tr" />
              <span className="tm-bbox-c tm-c-bl" />
              <span className="tm-bbox-c tm-c-br" />
            </div>
          </div>
        </div>

        {/* Security Gate Barrier Arm at Guard Booth (Lifts open for inbound truck - no orange box) */}
        <div className="tm-booth-gate-arm" aria-label="Security Gate Barrier">
          <div className="tm-barrier-arm-stripes">
            <div className="tm-barrier-tip-led" />
          </div>
        </div>

        {/* Barrier HUD Status Pill (Positioned above booth) */}
        <div className="tm-gate-pill-pos">
          <span className="tm-gate-pill-dot" />
          <span className="tm-gate-pill-text">SECURITY GATE · ENTRY AUTHORIZED</span>
        </div>

        {/* Animated Photorealistic Yard Forklifts (Extracted directly from depot scene) */}
        <div className="tm-dock-forklifts-layer" aria-hidden="true">
          {[1, 2, 3].map((forkliftId) => (
            <div key={forkliftId} className={`tm-real-forklift tm-real-forklift-${forkliftId}`}>
              <img
                src={`/forklift-${forkliftId}.png`}
                alt=""
                className="tm-real-forklift-img"
              />
            </div>
          ))}
        </div>

        {/* Animated Photorealistic Bay Workers (Extracted directly from depot scene) */}
        <div className="tm-dock-workers-layer" aria-hidden="true">
          {[1, 2, 3, 4].map((workerId) => (
            <div key={workerId} className={`tm-real-worker tm-real-worker-${workerId}`}>
              <img
                src={`/worker-${workerId}.png`}
                alt=""
                className="tm-real-worker-img"
              />
            </div>
          ))}
        </div>

        {/* Warehouse Dock Bay 02 Gunny Bags Inflow System */}
        <div className="tm-dock-bag-system" title="Bay 02 Automated Bag Counter">
          {/* Virtual Counting Tripwire */}
          <div className="tm-dock-tripwire">
            <span className="tm-tripwire-beam" />
            <span className="tm-tripwire-label">BAY 02 DISPATCH LINE</span>
          </div>

          {/* Sacks moving into Bay 02 Loading Door */}
          <div className="tm-dock-bags-lane">
            <div className="tm-dock-sack tm-dock-sack-1">
              <div className="tm-sack-body">
                <span className="tm-sack-cinch" />
                <span className="tm-sack-wt">50KG</span>
              </div>
              <span className="tm-sack-detect-flag">IN</span>
            </div>

            <div className="tm-dock-sack tm-dock-sack-2">
              <div className="tm-sack-body">
                <span className="tm-sack-cinch" />
                <span className="tm-sack-wt">50KG</span>
              </div>
            </div>

            <div className="tm-dock-sack tm-dock-sack-3">
              <div className="tm-sack-body">
                <span className="tm-sack-cinch" />
                <span className="tm-sack-wt">50KG</span>
              </div>
            </div>
          </div>

          {/* Live Bay Telemetry Tag directly at Dock 02 */}
          <div className="tm-dock-tally-badge">
            <Box size={13} className="tm-tally-icon" />
            <div className="tm-tally-meta">
              <span className="tm-tally-title">BAY 02 IN-TALLY</span>
              <strong className="tm-tally-val">{bagCount} BAGS (WHEAT)</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Dark Stats Card Anchored at Bottom */}
      <div className="tm-hero-stats-card tm-live-stats-bar">
        {stats.map((stat, i) => (
          <div key={stat.label} className="tm-stat-item">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
            {i < stats.length - 1 && (
              <div className="tm-stat-divider" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
