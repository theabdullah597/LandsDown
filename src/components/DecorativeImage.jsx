import React from 'react';

export default function DecorativeImage({ category = 'corporate', title = '', index = 1, aspectRatio = '16/9' }) {
  const getVisualStyles = () => {
    const cat = category.toLowerCase();
    
    // Resolve accent color based on sector
    let accentColor = '#d4af37';
    if (cat.includes('cleaning') || cat.includes('window') || cat.includes('floor')) {
      accentColor = '#10b981';
    } else if (cat.includes('facilities') || cat.includes('fm')) {
      accentColor = '#c5a880';
    } else if (cat.includes('payroll') || cat.includes('hr') || cat.includes('education')) {
      accentColor = '#3a86c8';
    }

    // Curated high-quality professional Unsplash image IDs and local images mapped to card indexes
    const unsplashIds = {
      // Corporate, General & About (1 to 10)
      1: '/images/recruitment_hero.png', // Modern high-end office desk workspace - local image
      2: '/team.png', // Modern executive board meeting table - local image
      3: '/facilities.png', // Modern corporate skyscraper exterior - local image
      4: '/recruitment.png', // Close-up handshake - local image
      5: '/images/office_build.png', // Luxury office building lobby/concierge - local image
      6: '/recruitment.png', // Office desk workspace with paperwork/calculating - local image
      7: '/construction.png', // Construction site blueprints/engineering check - local image
      8: '/cleaning.png', // Professional janitorial cart/supplies - local image
      9: '/facilities.png', // HVAC ventilation duct/valves check - local image
      10: '/payroll.png', // Financial ledger sheets/spreadsheets - local image

      // Construction Sector - General & Gallery (11 to 20)
      11: '/construction.png', // Heavy construction excavation/foundations - local image
      12: '1504307651254-35680f356dfd', // Surveyor tools / blueprints on table - no faces
      13: '/renovation.png', // Tiling/renovation details - local image
      14: '/roofing.png', // Roofer standing on industrial structure - local image
      15: '1601584115197-04ecc0da31d7', // Commercial building steel framework / structure - no faces
      16: '/renovation.png', // House extension construction - local image
      17: '/roofing.png', // Industrial Metal Roof Repair - local image
      18: '1504307651254-35680f356dfd', // Structural Consultancy Survey - blueprints
      19: '1512917774080-9991f1c4c750', // Modern luxury kitchen interior - no faces
      20: '1504917595217-d4dc5ebe6122', // Construction safety helmet and tools - no faces

      // Construction Sector Subpages (21 to 40)
      21: '1541888946425-d81bb19240f5', // General contracting - Foundations build - no faces
      22: '1601584115197-04ecc0da31d7', // General contracting - Concrete structure - no faces
      23: '1504307651254-35680f356dfd', // General contracting - Industrial framework - no faces
      24: '1504917595217-d4dc5ebe6122', // General contracting - Helmet/gloves/tools - no faces
      25: '1590069261209-f8e9b8642343', // General contracting - Excavator/trenching - no faces
      26: '1581094794329-c8112a89af12', // Construction consultant - Blueprints on table - no faces
      27: '1454165804606-c3d57bc86b40', // Construction consultant - Calculations on desk - no faces
      28: '1517245386807-bb43f82c33c4', // Construction consultant - Architect sketching plan - no faces
      29: '1504307651254-35680f356dfd', // Risk Assessment Matrix - blueprints on table
      30: '1504917595217-d4dc5ebe6122', // Construction consultant - Checklist / safety tools - no faces
      31: '/renovation.png', // House renovation - Kitchen tiles/renovation - local image
      32: '1600585154340-be6161a56a0c', // House renovation - Bathroom plumbing/fitting - no faces
      33: '/construction.png', // House renovation - Extension build masonry - local image
      34: '1601584115197-04ecc0da31d7', // House renovation - Beams/extension
      35: '/images/construction_hero.png', // House renovation - Interior detailing
      36: '/roofing.png', // Metal roofing - Standing on metal roof structure - local image
      37: '/construction.png', // Metal roofing - Metal cladding frame
      38: '1581092580497-e0d23cbdf1dc', // Metal roofing - Roofer insulation panel - no faces
      39: '1590674899484-d5640e854abe', // Metal roofing - Roof repair tools - no faces
      40: '/images/construction_hero.png', // Metal roofing - Finished roof

      // Payroll & HR Sector (41 to 60)
      41: '/payroll.png', // Corporate Payroll Audit - Ledger sheets - local image
      42: '/recruitment.png', // HR Recruitment Onboarding - Onboarding forms/desk - local image
      43: '/education.png', // Education Sector Compliance - Classroom study desks - local image
      44: '1460925895917-afdab827c52f', // RTI Submission Log - Spreadsheets on monitor - no faces
      45: '1450133064473-71024230f91b', // Pension Audit File - Audit documents - no faces
      46: '1516321318423-f06f85e504b3', // HMRC Compliance Check - Payroll database/security - no faces
      47: '/education.png', // School Payroll Audit - Auditing books - local image
      48: '1509062522246-3755977927d7', // Cloud Payslip Interface - Workspace documents - no faces
      49: '1434626881859-194d67b2b86f', // Year-End Tax Planning - Calculator - no faces
      50: '1506784983877-45594efa4cbe', // HMRC RTI Filing Log - Calendar/agenda - no faces
      51: '1554224155-8d04cb21cd6c', // Tax Code Update Check - ledger sheet
      52: '1516321318423-f06f85e504b3', // Digital Payslip Portal - secure portal
      53: '1516880711640-ef7db81be3e1', // National Insurance Audits - Audited tax forms - no faces
      54: '1579546929518-9e396f3cc809', // Client Reporting Dashboard - Financial graphs/charts - no faces
      55: '/payroll.png', // General Ledger Integration - Ledger - local image
      56: '1589829545856-d10d557cf95f', // Year-End Audit Ledger - Legal/financial paperwork - no faces
      57: '1573497019236-17f8177b81e8', // Financial Report Summary - Reporting documents - no faces
      58: '1450133064473-71024230f91b', // Corporate Tax Planning File
      59: '/payroll.png', // Accountant Compliance Audit - Audit desk - local image
      60: '/education.png', // School Rota Payroll System - Classroom - local image

      // Cleaning Sector (61 to 80)
      61: '/window_cleaning.png', // Rope access window cleaner - local image
      62: '/education.png', // School folders archive - local image
      63: '/cleaning.png', // Janitor cart with supplies - local image
      64: '/floor_cleaning.png', // Industrial floor buffer machine - local image
      65: '/window_cleaning.png', // Window squeegee window clean - local image
      66: '1584515979956-d9f6e5d09982', // Disinfection spray - no faces
      67: '/cleaning.png', // Janitor cart/supplies - local image
      68: '/floor_cleaning.png', // Floor buffer machine - local image
      69: '/cleaning.png', // Commercial Office Janitorial - Desk wiping - local image
      70: '/window_cleaning.png', // Window Cleaning Rope Access - Rope access exterior - local image
      71: '1584515979956-d9f6e5d09982', // Surgical Room Sanitization - Hospital sanitizing - no faces
      72: '/floor_cleaning.png', // Industrial Floor Polishing - Floor buffer - local image
      73: '/images/cleaning_hero.png', // Post-Construction Deep Clean
      74: '1628177142898-93e36e4e3a50', // Eco-Friendly Office Cleaning - Eco green cleaning detergents
      75: '/window_cleaning.png', // Commercial Glazing Wash - Squeegee - local image
      76: '/cleaning.png', // High Rise Rope Access
      77: '/floor_cleaning.png', // Water Fed Pole Exterior
      78: '/images/cleaning_hero.png', // Cradle System Safety Audit
      79: '1584515979956-d9f6e5d09982', // Residential Atrium Polish
      80: '1584515979956-d9f6e5d09982', // Electrostatic Disinfection - Fogging spray - no faces

      // Cleaning & Facilities (81 to 100)
      81: '/cleaning.png', // Post Construction Debris Cleans - Broom sweeping - local image
      82: '1550966871-3ed3cdb5ed0c', // Commercial Kitchen Deep Cleans - Kitchen hood grease clean - no faces
      83: '1584622781564-1d987f7333c1', // HVAC Air Duct Sanitization - Steam/duct sanitization - no faces
      84: '1628177142898-93e36e4e3a50', // Infection Control Swab Test - Wiping/disinfection testing - no faces
      85: '/images/cleaning_hero.png', // Daily Office Desk Clean - local image
      86: '/cleaning.png', // Waste Segregation Station - local image
      87: '/floor_cleaning.png', // Washroom Dispenser Install - local image
      88: '/window_cleaning.png', // Daytime Porter Assistance - local image
      89: '1628177142898-93e36e4e3a50', // Eco Cleaning Chemical Stock - eco detergents
      90: '1585421514284-efb74c2b69ba', // Carpet Hot Water Extraction - Vacuum cleaner - no faces
      91: '/floor_cleaning.png', // Hard Floor Buffing Machine - Floor buffer - local image
      92: '/cleaning.png', // Tile & Grout Pressure Scrub - local image
      93: '/images/cleaning_hero.png', // Stone Floor Sealant Layer - local image
      94: '/window_cleaning.png', // Vinyl Strip and Polish Done - local image
      95: '/facilities.png', // Facilities - Planned Preventative Maintenance - HVAC ventilation check - local image
      96: '1606159068539-43f36b99d1b2', // Safety & Fire Compliance - fire alarm tag check
      97: '/team.png', // Facilities - Concierge & Lobby Security - local image
      98: '/images/office_build.png', // Facilities - Commercial Boiler Maintenance - local image
      99: '/facilities.png', // Facilities - Commercial Boiler Maintenance - local image
      100: '1562577309-4932fdd64cd1', // Facilities - CCTV Operations Center - CCTV monitor wall - no faces

      // Subpage Specifics & HVAC Facilities (101 to 104)
      101: '1562016600-ece13e8ba570', // HVAC Air Handler Service - HVAC ducts/fans - no faces
      102: '1600573472591-ee6b68d14c68', // Legionella Water Temp Test - Water pipe valves/meters - no faces
      103: '1562016600-ece13e8ba570', // Electrical Distribution Board Audit - Electrical panels check - no faces
      104: '1606159068539-43f36b99d1b2', // Fire Alarm Control Panel Check - Fire extinguisher tag check - no faces

      // Main Sector Page Heroes & Standards (105 to 112)
      105: '/images/construction_hero.png', // Main Construction Page Hero - local image
      106: '1504917595217-d4dc5ebe6122', // Main Construction Page Standards - no faces
      107: '/images/payroll_hero.png', // Main Payroll & HR Page Hero - local image
      108: '1450133064473-71024230f91b', // Main Payroll & HR Page Standards - no faces
      109: '/images/cleaning_hero.png', // Main Cleaning Page Hero - local image
      110: '1628177142898-93e36e4e3a50', // Main Cleaning Page Standards - no faces
      111: '/images/facilities_hero.png', // Main Facilities Page Hero - local image
      112: '1606159068539-43f36b99d1b2'  // Main Facilities Page Standards - no faces
    };

    const id = unsplashIds[index];
    let imgSrc;
    if (id && (id.startsWith('/') || id.includes('.') || id.includes('images/'))) {
      imgSrc = id;
    } else {
      imgSrc = `https://images.unsplash.com/photo-${id || '1573497019940-1c28c88b4f3e'}?auto=format&fit=crop&w=650&q=80`;
    }

    return { imgSrc, accentColor };
  };

  const visuals = getVisualStyles();

  return (
    <div 
      className="decorative-image-container"
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: aspectRatio,
        border: `1px solid rgba(255, 255, 255, 0.08)`,
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
        transition: 'var(--transition-smooth)'
      }}
    >
      {/* Real Unsplash photographic asset with zoom transition */}
      <img 
        src={visuals.imgSrc} 
        alt={title || category}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className="decorative-img-asset"
      />

      {/* Grid overlay lines */}
      <div 
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.01) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
          zIndex: 2
        }}
      />

      {/* Blending overlay layer */}
      <div 
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(180deg, rgba(7, 9, 19, 0.15) 0%, rgba(7, 9, 19, 0.6) 100%)',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      {/* Accent corner brackets */}
      <div style={{ position: 'absolute', top: 8, left: 8, width: '6px', height: '6px', borderTop: `1.5px solid ${visuals.accentColor}`, borderLeft: `1.5px solid ${visuals.accentColor}`, zIndex: 3 }} />
      <div style={{ position: 'absolute', top: 8, right: 8, width: '6px', height: '6px', borderTop: `1.5px solid ${visuals.accentColor}`, borderRight: `1.5px solid ${visuals.accentColor}`, zIndex: 3 }} />
      <div style={{ position: 'absolute', bottom: 8, left: 8, width: '6px', height: '6px', borderBottom: `1.5px solid ${visuals.accentColor}`, borderLeft: `1.5px solid ${visuals.accentColor}`, zIndex: 3 }} />
      <div style={{ position: 'absolute', bottom: 8, right: 8, width: '6px', height: '6px', borderBottom: `1.5px solid ${visuals.accentColor}`, borderRight: `1.5px solid ${visuals.accentColor}`, zIndex: 3 }} />

      {/* Clean elegant text overlay */}
      {title && (
        <div 
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            zIndex: 3,
            background: 'rgba(7, 9, 19, 0.85)',
            borderLeft: `3px solid ${visuals.accentColor}`,
            padding: '6px 14px',
            borderRadius: '0 4px 4px 0',
            backdropFilter: 'blur(6px)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
          }}
        >
          <span 
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '12px',
              color: 'var(--text-main)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: '500'
            }}
          >
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
