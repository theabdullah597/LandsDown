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

    // Curated high-quality professional Unsplash image IDs mapped to card indexes
    const unsplashIds = {
      // Corporate & General (1 to 10)
      1: '1573497019940-1c28c88b4f3e', // Recruitment hero
      2: '1519085360753-af0119f7cbe7', // About leadership
      3: '1522071820081-009f0129c71c', // Team discussion
      4: '1507679799987-c73779587ccf', // Job interview handshake
      5: '1521737604893-d14cc237f11d', // Team working desk
      6: '1552581230-c01bc911b044', // Executive board meeting
      7: '1434030216411-0b793f4b4173', // Corporate training writing
      8: '1542744094-3a31f103e35f', // Corporate dashboard presentation
      9: '1556761175-b413da4baf72', // Modern tech office space
      10: '1557200134-90327ee9fafa', // Group business planning

      // About Us & General Operations (11 to 20)
      11: '1522202176988-66273c2fd55f', // Collaboration workspace
      12: '1551836022-d5d88e9218df', // Team consultation session
      13: '1486406146926-c627a92ad1ab', // HQ office skyscraper exterior
      14: '1454165804606-c3d57bc86b40', // Office document auditing desk
      15: '1508387079624-74679764abc1', // Business handshake close-up
      16: '1593642532842-98d0fd5ebc1a', // Executive desk laptop
      17: '1544377193-33dcf4d68fb5', // Corporate accounting tax forms
      18: '1504868584819-f8e8b4b6d7e3', // Office data analytics charts
      19: '1556761175-5973dc0f32e7', // Business meeting room
      20: '1560250097-0b93528c311a', // Vetted professional worker portrait

      // Construction Sector (21 to 40)
      21: '1541888946425-d81bb19240f5', // Construction site foundation
      22: '1504307651254-35680f356dfd', // Excavator crane operation
      23: '1581094794329-c8112a89af12', // Architecture planning blueprints
      24: '1584622650111-993a426fbf0a', // Kitchen renovation tiles fitting
      25: '1632759162463-157fda98b5e3', // Industrial roofer standing on steel frame
      26: '1600585154340-be6161a56a0c', // Modern house extension structure
      27: '1601584115197-04ecc0da31d7', // Modern building under construction
      28: '158109288338-2314dddb7ecc', // Technical surveyor measurement
      29: '1503387762-592ded58c454', // Construction site manager helmet
      30: '1590069261209-f8e9b8642343', // Bricklayer building wall
      31: '1581092580497-e0d23cbdf1dc', // Engineer hardhat inspection
      32: '1586528116311-ad8dd3c8310d', // Materials forklift logistics
      33: '1517245386807-bb43f82c33c4', // Architect sketching layouts
      34: '1487958449943-2429e8be8625', // Brick facade building construction
      35: '1504917595217-d4dc5ebe6122', // Safety tools layout on table
      36: '1590674899484-d5640e854abe', // Screws and drill close-up
      37: '1589939705384-5185137a7f0f', // Workers wearing safety vest
      38: '1541625602330-2277a4c46182', // Concrete pouring machine
      39: '1512917774080-9991f1c4c750', // Luxury residential layout interior design
      40: '1534237711096-0f31a1cd49a8', // Sky tower crane frame

      // Payroll & HR Sector (41 to 60)
      41: '1554224155-8d04cb21cd6c', // Financial ledger balance sheet
      42: '1460925895917-afdab827c52f', // Financial spreadsheets on monitor
      43: '1427504494785-3a9ca7044f45', // Education classroom study desks
      44: '1450133064473-71024230f91b', // Corporate compliance files audit
      45: '1524178232363-1fb2b075b655', // School audit accounting sheets
      46: '1516321318423-f06f85e504b3', // Secure payroll database portal
      47: '1588072432836-e10032774350', // Academy trust ledger books
      48: '1509062522246-3755977927d7', // Teacher desk with papers
      49: '1544717305-2782549b5136', // School census file storage folders
      50: '1506784983877-45594efa4cbe', // Calendar schedule planner diary
      51: '1556157382-97eda2d62296', // HR interview recruitment onboarding
      52: '1434626881859-194d67b2b86f', // Calculator calculating taxes
      53: '1554224154-f4e9ec691475', // Corporate accounting audit report
      54: '1586486855514-8c633cc6fa98', // Office tax billing documents
      55: '1516880711640-ef7db81be3e1', // Office documents audit desk
      56: '1551836022-d5d88e9218df', // Payroll bureau consulting meeting
      57: '1589829545856-d10d557cf95f', // Corporate legal paperwork
      58: '1540317580384-e5d43867abc6', // Audited files archive box
      59: '1573497019236-17f8177b81e8', // Document listing sheets
      60: '1579546929518-9e396f3cc809', // Financial data chart visual

      // Cleaning Sector (61 to 80)
      61: '1527689368864-3a821dbccc34', // Rope access window cleaner
      62: '1581578731548-c64695cc6952', // Sanitizing mist spray bottle
      63: '1613521134141-51b88e10e1f4', // Janitor cart with supplies
      64: '1584824486509-112e4181ff6b', // Industrial floor buffer machine
      65: '1584515979956-d9f6e5d09982', // Surgical ward disinfection spray
      66: '1563453392-b0f898343715', // Eco green cleaning detergent bottles
      67: '1607344645866-009c320c5ab8', // Squeegee cleaning office windows
      68: '1585421514284-efb74c2b69ba', // Vacuum cleaner cleaning corporate carpet
      69: '1610557870699-0b19b068832a', // Disinfectant cleaning office workspace desk
      70: '1603808033192-082d6919d3e1', // Clean leather chairs boardroom
      71: '1609766914175-5b685b6782cd', // Office window wiper glass wash
      72: '1583947215259-38e31be8751f', // Warehouse sweeper broom sweep
      73: '1518349619113-131953a7436f', // Dust cleaning office workstation keyboard
      74: '1550966871-3ed3cdb5ed0c', // Industrial kitchen kitchen hood cleaning
      75: '1508759073847-9ca702deb7d3', // Floor cleaning mopping hotel floor
      76: '1628177142898-93e36e4e3a50', // Wiping hand sanitizer close-up
      77: '1580256082443-840165206ee8', // Clean towels and cleaning supplies
      78: '1563453392-1913da5f2382', // Clean modern bathroom sink
      79: '1584622781564-1d987f7333c1', // Steam disinfection kitchen tiles
      80: '1627905646255-780fdb6f934f', // Sanitized office environment desk

      // Facilities Management Sector (81 to 100)
      81: '1562577309-4932fdd64cd1', // CCTV control center operations
      82: '1618090584126-129cd1f3fbaa', // HVAC duct ventilation repair
      83: '1606159068539-43f36b99d1b2', // Fire extinguisher check tag
      84: '1562016600-ece13e8ba570', // Electrical panels meter box dial
      85: '1581092151393-2718e2c2f4f2', // Maintenance engineer plant room check
      86: '1497366216548-37526070297c', // Corporate main office building concierge lobby
      87: '1556911220-e15b29be8c8f', // Kitchen exhaust fans HVAC units
      88: '1513694203232-719a280e022f', // Facilities manager wall repair check
      89: '1600573472591-ee6b68d14c68', // Facilities water pipes manifolds testing
      90: '1600566753190-17f0baa2a6c3', // Building concrete insulation check
      91: '1508873699372-7aeab60b44ab', // Industrial roof access gutter clean
      92: '1508514177221-188b1cf16e9d', // Substation electrical meter reading
      93: '1508450859948-4e04fabaa4e1', // Facility warehouse inventory supervisor
      94: '1581092580497-e0d23cbdf1dc', // Industrial controller gauges dial reading
      95: '1558441719-ff34b0524a24', // Server room networking rack cables
      96: '1565008447742-97f6f38c985c', // Facility keys wall organizer
      97: '1595844730298-b9f1fa9d5f2f', // Commercial building maintenance door locks
      98: '1581093196867-96a9349e2cc4', // Facilities operations center desk
      99: '1531287333316-f3657011d04b', // Tools box facilities check
      100: '1516216621161-f9c9c02a22b4', // Facility grounds outdoor landscaping mower

      // Subpage specifics (101 to 104)
      101: '1579349681844-37f480228251', // Construction contracting excavator (Sub-page)
      102: '1540304453527-62194c5025d4', // Architecture planning blueprints (Sub-page)
      103: '1512917774080-9991f1c4c750', // Kitchen renovation tiling (Sub-page)
      104: '1601584115197-04ecc0da31d7', // Industrial roofer profile (Sub-page)

      // Main Sector Page Heroes & Standards (105 to 112)
      105: '1516937941344-00b4e0337589', // Main Construction Page Hero (Site Manager Helmet)
      106: '1518156677180-95a2893f3e9f', // Main Construction Page Standards (Safety compliance)
      107: '1519389950473-47ba0277781c', // Main Payroll & HR Page Hero (Collaborative discussion)
      108: '1521737711867-e3b90473a28a', // Main Payroll & HR Page Standards (Compliance audits)
      109: '1584467541268-b040f83be3fd', // Main Cleaning Page Hero (Hygiene specialist)
      110: '1607223569802-0df43b00d9fa', // Main Cleaning Page Standards (Eco-friendly cleaners)
      111: '1621905251189-08b45d6a269e', // Main Facilities Page Hero (Engineering support)
      112: '1598520106830-8c45c2035160' // Main Facilities Page Standards (Fire testing compliance)
    };

    const id = unsplashIds[index];
    let imgSrc = `https://images.unsplash.com/photo-${id || '1573497019940-1c28c88b4f3e'}?auto=format&fit=crop&w=650&q=80`;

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
