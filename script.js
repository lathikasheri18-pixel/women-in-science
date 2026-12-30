/* ==========================================================================
   Women in Indian Science — Pure Vanilla Monograph Script
   Zero dependencies · Relative asset paths · Accessible bio drawers
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "wis_saved_plates_v1";

  const DISCIPLINES = [
    { id: "all", label: "All Disciplines" },
    { id: "medicine", label: "Medicine" },
    { id: "life-sciences", label: "Life Sciences" },
    { id: "chemistry-physics", label: "Chemistry & Physics" },
    { id: "earth-climate", label: "Earth & Climate" },
    { id: "engineering-space", label: "Engineering & Space" }
  ];

  const ERAS = [
    { id: "all", label: "All Eras", span: "1861–Present" },
    { id: "foundations", label: "Foundations", span: "1861–1940" },
    { id: "institutions", label: "Institution Building", span: "1941–1965" },
    { id: "breakthroughs", label: "Breakthrough Decades", span: "1966–1990" },
    { id: "frontiers", label: "New Frontiers", span: "1991–Present" }
  ];

  const SCIENTISTS = [
    {
      id: "kadambini-ganguly",
      plate: "01",
      name: "Kadambini Ganguly",
      lifespan: "1861–1923",
      birthYear: 1861,
      milestoneYear: 1886,
      era: "foundations",
      discipline: "medicine",
      disciplineLabel: "Medicine",
      city: "Bhagalpur / Kolkata",
      institution: "Calcutta Medical College",
      honor: "LRCP (Edinburgh), LRCS (Glasgow), LFPS (Glasgow)",
      image: null,
      engraving: "caduceus",
      tone: "parchment",
      specimenTag: "Clinical Record · 1886",
      featured: true,
      summary: "One of the first two female graduates in the British Empire and the first practicing woman physician in South Asia.",
      overview: [
        "Kadambini Ganguly opened the doors of formal university medicine to women in India. After graduating from Bethune College in 1883, she fought institutional resistance to gain admission to Calcutta Medical College, qualifying as a licensed physician in 1886.",
        "Refusing to stop at a local license, she travelled to Scotland in 1893 and earned triple medical diplomas in Edinburgh and Glasgow within a remarkably short period. Returning to Calcutta, she built a thriving clinical practice serving women across social barriers while simultaneously raising eight children."
      ],
      milestones: [
        { year: "1883", text: "Graduated with a BA from the University of Calcutta, one of the first two women to do so in India." },
        { year: "1886", text: "Awarded the Graduate of Bengal Medical College diploma, becoming a licensed physician." },
        { year: "1893", text: "Earned LRCP (Edinburgh), LRCS (Glasgow), and LFPS (Glasgow) medical qualifications in Britain." },
        { year: "1889", text: "Among the first six women delegates to address the Indian National Congress session in Bombay." }
      ],
      discoveries: [
        "Expanded maternal and gynecological healthcare access for women in nineteenth-century Bengal.",
        "Documented working conditions of women laborers in eastern Indian coal mines through public advocacy.",
        "Established the precedent for women physicians in South Asian hospital wards and private clinics."
      ],
      quote: {
        text: "When she completed her medical course despite fierce opposition, she did not merely claim a degree—she widened the public doorway for every woman who came after her.",
        source: "Archival Monograph Note · Calcutta Medical Heritage"
      },
      archivalNote: "Engraved specimen plate commissioned in place of a surviving studio print. Geometry references Victorian botanical apothecary scales and clinical pulse arcs.",
      reading: "Karlekar, Malavika. Voices from Within: Early Personal Narratives of Bengali Women."
    },
    {
      id: "janaki-ammal",
      plate: "02",
      name: "E. K. Janaki Ammal",
      lifespan: "1897–1984",
      birthYear: 1897,
      milestoneYear: 1931,
      era: "foundations",
      discipline: "life-sciences",
      disciplineLabel: "Life Sciences",
      city: "Tellicherry / Coimbatore",
      institution: "Sugarcane Breeding Institute & BSI",
      honor: "Padma Shri (1977)",
      image: "assets/plate-janaki-ammal.jpg",
      imageClass: "",
      specimenTag: "Herbarium Plate · Saccharum",
      featured: true,
      summary: "Pioneering cytogeneticist who hybridized India's high-yield sugarcane varieties and co-authored the landmark Chromosome Atlas.",
      overview: [
        "Born in Tellicherry, Kerala, Janaki Ammal became the first Indian woman to receive a doctorate in botany in the United States, completing her PhD at the University of Michigan in 1931. Her career spanned Coimbatore, London's John Innes Horticultural Institute, Kew Gardens, and the Botanical Survey of India.",
        "Through meticulous chromosome counting and intergeneric hybridization, she developed sweeter, hardier sugarcane cultivars suited to Indian climates. Later in life, she emerged as an influential voice in ecological conservation, helping protect the biodiverse Silent Valley rainforest."
      ],
      milestones: [
        { year: "1931", text: "Completed her PhD in botany at the University of Michigan as a Barbour Scholar." },
        { year: "1934", text: "Joined the Sugarcane Breeding Station in Coimbatore, analyzing polyploidy across tropical grasses." },
        { year: "1945", text: "Co-authored The Chromosome Atlas of Cultivated Plants with C. D. Darlington in England." },
        { year: "1977", text: "Conferred the Padma Shri by the Government of India for lifelong contributions to botany." }
      ],
      discoveries: [
        "Identified genetic foundations for robust sugarcane hybrids still central to Indian agriculture.",
        "Catalogued chromosome numbers across thousands of flowering and cultivated plant species.",
        "Advocated for preserving endemic forest flora during the Silent Valley conservation movement."
      ],
      quote: {
        text: "I am going to be a botanist, and I intend to study plants as living histories rather than quiet ornaments.",
        source: "Curatorial Summary · Herbarium Correspondence"
      },
      archivalNote: "Invited back to India by Prime Minister Jawaharlal Nehru to reorganize the Botanical Survey of India in the early 1950s.",
      reading: "Damodaran, Vinita. Gender, Forests and Famine in 19th-Century Chotanagpur & essays on Janaki Ammal."
    },
    {
      id: "asima-chatterjee",
      plate: "03",
      name: "Asima Chatterjee",
      lifespan: "1917–2006",
      birthYear: 1917,
      milestoneYear: 1944,
      era: "institutions",
      discipline: "chemistry-physics",
      disciplineLabel: "Chemistry & Physics",
      city: "Kolkata",
      institution: "University of Calcutta",
      honor: "Shanti Swarup Bhatnagar Prize (1961) · Padma Bhushan (1975)",
      image: "assets/plate-asima-chatterjee.jpg",
      imageClass: "img-bleed-trim",
      specimenTag: "Alkaloid Study · Vinca",
      featured: true,
      summary: "Organic chemist who became the first woman awarded a Doctor of Science by an Indian university, pioneering anti-epileptic and anti-malarial drugs.",
      overview: [
        "Asima Chatterjee spent over six decades investigating the medicinal chemistry of Indian flora. Studying natural products inside modestly equipped laboratories at the University of Calcutta, she isolated and elucidated complex alkaloids and coumarins from indigenous plants.",
        "In 1944, she became the first woman to receive a DSc degree from an Indian university. Her research culminated in clinically tested botanical therapeutics including the anti-epileptic formulation Ayush-56 and anti-malarial compounds derived from Alstonia scholaris."
      ],
      milestones: [
        { year: "1944", text: "Awarded the Doctor of Science (DSc) by the University of Calcutta—first woman in India to do so." },
        { year: "1961", text: "First woman scientist to receive the Shanti Swarup Bhatnagar Prize in Chemical Sciences." },
        { year: "1975", text: "First woman elected General President of the Indian Science Congress Association." },
        { year: "1982", text: "Nominated as a member of the Rajya Sabha, serving until 1990." }
      ],
      discoveries: [
        "Developed Ayush-56, an anti-epileptic drug formulated from Marsilea minuta.",
        "Synthesized and mapped the stereochemistry of vinca alkaloids used in chemotherapy research.",
        "Authored more than 400 peer-reviewed papers on natural product chemistry and medicinal plants."
      ],
      quote: {
        text: "Patience with glassware, discipline with structure, and respect for the plants around us are enough to answer hard chemical questions.",
        source: "Faculty Reminiscence · Rajabazar Science College"
      },
      archivalNote: "Served as Honorary Coordinator of the Regional Research Institute for Ayurvedic medicine while mentoring generations of Indian chemists.",
      reading: "Chatterjee, Asima & Pakrashi, Satyesh Chandra. The Treatise on Indian Medicinal Plants."
    },
    {
      id: "kamal-ranadive",
      plate: "04",
      name: "Kamal Ranadive",
      lifespan: "1917–2001",
      birthYear: 1917,
      milestoneYear: 1953,
      era: "institutions",
      discipline: "medicine",
      disciplineLabel: "Medicine",
      city: "Pune / Mumbai",
      institution: "Indian Cancer Research Centre",
      honor: "Padma Bhushan (1982)",
      image: null,
      engraving: "cellular",
      tone: "sage",
      specimenTag: "Culture Plate · ICRC",
      featured: false,
      summary: "Cell biologist who established India's first tissue culture laboratory and led breakthrough studies on cancer etiology and leprosy.",
      overview: [
        "Kamal Ranadive transformed biomedical research in post-independence India. After earning her PhD in cytology from the University of Bombay and completing postdoctoral training at Johns Hopkins University, she returned to establish India's first tissue culture research laboratory at the Indian Cancer Research Centre (ICRC), Mumbai.",
        "Her research mapped vital connections between viruses, hormones, heredity, and cancer susceptibility, while her parallel work on Mycobacterium leprae helped lay essential groundwork for leprosy vaccine research. She also co-founded the Indian Women Scientists' Association."
      ],
      milestones: [
        { year: "1949", text: "Earned her PhD in cytology at the University of Bombay under V. R. Khanolkar." },
        { year: "1953", text: "Established India's first tissue culture research unit at the Indian Cancer Research Centre." },
        { year: "1973", text: "Co-founded the Indian Women Scientists' Association (IWSA) to support women across scientific fields." },
        { year: "1982", text: "Awarded the Padma Bhushan for pioneering contributions to medicine and cancer biology." }
      ],
      discoveries: [
        "Cultured and studied mammalian cells to investigate the links between breast cancer and genetic factors.",
        "Identified mechanisms in the transmission and immunology of leprosy, advancing vaccine trials.",
        "Built community health awareness programs connecting nutrition, rural women, and preventive medicine."
      ],
      quote: {
        text: "A laboratory only fulfills its duty when its findings travel beyond journal pages to safeguard human lives.",
        source: "Indian Women Scientists' Association Commemorative Lecture"
      },
      archivalNote: "Engraved specimen plate depicts calibrated microscopy rings and concentric cell culture mitosis stages.",
      reading: "Indian Academy of Sciences. Lilavati's Daughters: The Women Scientists of India."
    },
    {
      id: "anna-mani",
      plate: "05",
      name: "Anna Mani",
      lifespan: "1918–2001",
      birthYear: 1918,
      milestoneYear: 1957,
      era: "institutions",
      discipline: "earth-climate",
      disciplineLabel: "Earth & Climate",
      city: "Peermade / Pune / Bengaluru",
      institution: "India Meteorological Department",
      honor: "K. R. Ramanathan Medal (1987)",
      image: "assets/plate-anna-mani.jpg",
      imageClass: "",
      specimenTag: "Solar Array · IMD Pune",
      featured: true,
      summary: "Atmospheric physicist who designed indigenous solar radiation and ozone instruments, laying the foundation for India's renewable energy data.",
      overview: [
        "Trained under Nobel laureate C. V. Raman at the Indian Institute of Science, Anna Mani spent years studying the fluorescence, absorption, and Raman spectra of diamonds before turning her analytical precision toward Earth's atmosphere.",
        "Joining the India Meteorological Department in 1948, she transformed a small workshop in Pune into a powerhouse of domestic instrument manufacturing. Her pyranometers, ozonesondes, and wind monitoring networks enabled India to measure solar radiation and track atmospheric ozone long before climate monitoring became mainstream."
      ],
      milestones: [
        { year: "1942", text: "Joined C. V. Raman's laboratory at IISc Bengaluru to investigate the spectroscopy of diamonds." },
        { year: "1948", text: "Entered the India Meteorological Department in Pune, overseeing indigenous meteorological instruments." },
        { year: "1969", text: "Appointed Deputy Director General of the India Meteorological Department in New Delhi." },
        { year: "1980", text: "Published the Handbook of Solar Radiation Data for India, guiding early solar energy policy." }
      ],
      discoveries: [
        "Standardized and manufactured nearly 100 types of meteorological instruments domestically in India.",
        "Led India's first national measurements of atmospheric ozone using indigenously designed ozonesondes.",
        "Compiled foundational nationwide wind and solar atlases essential for wind and photovoltaic planning."
      ],
      quote: {
        text: "My instruments must stand up to monsoon rain, dust, and mountain wind—there is no room for guesswork in measurement.",
        source: "Oral History Archive · Atmospheric Sciences, Bengaluru"
      },
      archivalNote: "After retiring from IMD, she established a small enterprise in Bengaluru manufacturing precision solar radiation gauges.",
      reading: "Sur, Abha. Dispersed Radiance: Caste, Gender, and Modern Science in India."
    },
    {
      id: "rajeshwari-chatterjee",
      plate: "06",
      name: "Rajeshwari Chatterjee",
      lifespan: "1922–2010",
      birthYear: 1922,
      milestoneYear: 1953,
      era: "institutions",
      discipline: "engineering-space",
      disciplineLabel: "Engineering & Space",
      city: "Nanjangud / Bengaluru",
      institution: "Indian Institute of Science",
      honor: "Mountbatten Prize (IERE, UK)",
      image: null,
      engraving: "waveguide",
      tone: "slate",
      specimenTag: "Waveguide Study · IISc",
      featured: false,
      summary: "Microwave engineer and educator who became the first woman faculty member at the Indian Institute of Science, Bengaluru.",
      overview: [
        "As the first woman engineer from Karnataka, Rajeshwari Chatterjee earned her doctorate in electrical engineering from the University of Michigan in 1953. She returned immediately to Bengaluru to join the Indian Institute of Science, becoming its first woman faculty member.",
        "Alongside her husband, Sisir Kumar Chatterjee, she founded the institute's microwave research laboratory, guiding fundamental experiments on dielectric antennas, waveguides, and radar propagation while mentoring twenty PhD scholars and writing seven authoritative textbooks."
      ],
      milestones: [
        { year: "1943", text: "Graduated in mathematics from Central College, Bengaluru, ranking first in Mysore State." },
        { year: "1953", text: "Earned her PhD in electrical engineering from the University of Michigan and joined IISc faculty." },
        { year: "1957", text: "Co-established IISc's microwave engineering research group and antenna testing range." },
        { year: "1982", text: "Retired as Professor and Chair of the Department of Electrical Communication Engineering." }
      ],
      discoveries: [
        "Pioneered theoretical and experimental investigations of dielectric rod and spherical microwave antennas.",
        "Trained India's first cohort of communication engineers in radar and waveguide instrumentation.",
        "Authored widely used university engineering texts on vacuum tubes, electromagnetic theory, and antennas."
      ],
      quote: {
        text: "Good engineering begins on the workbench, with equations tested patiently against physical reality.",
        source: "IISc Alumni Monograph · Electrical Communication Engineering"
      },
      archivalNote: "Engraved specimen plate illustrates a rectangular microwave waveguide cross-section and standing-wave field lines.",
      reading: "Chatterjee, Rajeshwari. Elements of Microwave Engineering & A Thousand Streams: A Personal History."
    },
    {
      id: "archana-sharma",
      plate: "07",
      name: "Archana Sharma",
      lifespan: "1932–2008",
      birthYear: 1932,
      milestoneYear: 1976,
      era: "breakthroughs",
      discipline: "life-sciences",
      disciplineLabel: "Life Sciences",
      city: "Pune / Kolkata",
      institution: "University of Calcutta",
      honor: "Shanti Swarup Bhatnagar Prize (1976) · Padma Bhushan (1984)",
      image: null,
      engraving: "chromosome",
      tone: "botany",
      specimenTag: "Cytogenetics · Karyotype",
      featured: false,
      summary: "Cytogeneticist who developed innovative chromosome visualization methods and shaped India's environmental toxicology standards.",
      overview: [
        "Archana Sharma's pioneering work at the University of Calcutta clarified how plant cells divide and respond to chemical mutagens. Together with Arun Kumar Sharma, she introduced pre-treatment protocols and staining techniques that allowed scientists worldwide to visualize chromosomes clearly.",
        "Over five decades, she expanded cytogenetics into human health and environmental safety—examining how industrial pollutants, arsenic, and pesticides trigger chromosomal damage in both crops and communities."
      ],
      milestones: [
        { year: "1955", text: "Earned her PhD in botany from the University of Calcutta, followed by a DSc in 1960." },
        { year: "1965", text: "Co-authored Chromosome Techniques: Theory and Practice, adopted in labs worldwide." },
        { year: "1976", text: "Awarded the Shanti Swarup Bhatnagar Prize in Biological Sciences." },
        { year: "1984", text: "Conferred the Padma Bhushan and served as General President of the Indian Science Congress (1987)." }
      ],
      discoveries: [
        "Developed rapid pre-treatment and squashing techniques for sharper botanical chromosome mapping.",
        "Established genetic screening benchmarks for detecting clastogenic pollutants in groundwater.",
        "Advised national bodies on environmental health, biotechnology policy, and science education."
      ],
      quote: {
        text: "To see a chromosome cleanly under a lens is to read the quiet record of both inheritance and environment.",
        source: "Calcutta University Botanical Society Address"
      },
      archivalNote: "Engraved specimen plate renders stylized metaphase chromosome banding and micrometer scale calibrations.",
      reading: "Sharma, A. K. & Sharma, A. Chromosome Techniques: Theory and Practice."
    },
    {
      id: "darshan-ranganathan",
      plate: "08",
      name: "Darshan Ranganathan",
      lifespan: "1941–2001",
      birthYear: 1941,
      milestoneYear: 1999,
      era: "breakthroughs",
      discipline: "chemistry-physics",
      disciplineLabel: "Chemistry & Physics",
      city: "Delhi / Kanpur / Hyderabad",
      institution: "IIT Kanpur & IICT Hyderabad",
      honor: "Shanti Swarup Bhatnagar Prize (1999)",
      image: null,
      engraving: "helix",
      tone: "clay",
      specimenTag: "Supramolecular · Peptide",
      featured: true,
      summary: "Organic chemist celebrated for mimicking natural protein folding and designing self-assembling peptide nanotubes.",
      overview: [
        "Darshan Ranganathan worked at the imaginative frontier between organic synthesis and molecular biology. After earning her PhD from Delhi University and conducting postdoctoral research at Imperial College London, she built an influential research program at IIT Kanpur and later at IICT Hyderabad.",
        "Despite limited access to heavy instrumentation early on, her lab achieved international recognition for recreating key biochemical reactions—from the urea cycle to protein folding motifs—and constructing nanoscale cyclic peptides that self-assemble into hollow tubes."
      ],
      milestones: [
        { year: "1967", text: "Completed her PhD in organic chemistry at the University of Delhi." },
        { year: "1970", text: "Joined IIT Kanpur, co-authoring the widely acclaimed Current Organic Chemistry Highlights series." },
        { year: "1991", text: "Elected Fellow of the Indian Academy of Sciences and later the Indian National Science Academy." },
        { year: "1999", text: "Awarded the Shanti Swarup Bhatnagar Prize and Third World Academy of Sciences Prize in Chemistry." }
      ],
      discoveries: [
        "Engineered artificial peptide frameworks capable of mimicking natural beta-sheet protein folding.",
        "Created self-assembling cyclic peptide nanotubes with potential applications in membrane transport.",
        "Pioneered biomimetic simulations of urea cycle intermediates and imidazole synthesis."
      ],
      quote: {
        text: "Nature never wastes a bond; when we learn to assemble molecules with her restraint, small laboratories can produce enduring work.",
        source: "Scientific Tribute · Resonance Journal of Science Education"
      },
      archivalNote: "Engraved specimen plate depicts stacked cyclic peptide rings and hydrogen-bond axis lines.",
      reading: "Indian Academy of Sciences. Darshan Ranganathan Memorial Lecture Series."
    },
    {
      id: "aditi-pant",
      plate: "09",
      name: "Aditi Pant",
      lifespan: "b. 1943",
      birthYear: 1943,
      milestoneYear: 1983,
      era: "breakthroughs",
      discipline: "earth-climate",
      disciplineLabel: "Earth & Climate",
      city: "Nagpur / Goa",
      institution: "National Institute of Oceanography",
      honor: "Antarctica Award (Government of India)",
      image: null,
      engraving: "bathymetry",
      tone: "mist",
      specimenTag: "Southern Ocean · 1983",
      featured: false,
      summary: "Oceanographer who became one of the first Indian women to reach Antarctica, studying the fragile food webs of the Southern Ocean.",
      overview: [
        "Inspired by marine ecology while studying at the University of Pune, Aditi Pant pursued her master's degree in Hawaii and her PhD in London, specializing in marine phytoplankton physiology. She returned to India to join the National Institute of Oceanography (NIO) in Goa.",
        "In 1983, as part of the Third Indian Scientific Expedition to Antarctica, Pant spent four months aboard an icebreaker conducting oceanographic and geological sampling—becoming one of the first Indian women to set foot on the frozen continent and help build India's Dakshin Gangotri research station."
      ],
      milestones: [
        { year: "1973", text: "Earned her PhD in marine biology from Westfield College, University of London." },
        { year: "1976", text: "Established coastal ocean productivity monitoring studies at NIO Goa." },
        { year: "1983", text: "Sailed on the Third Indian Expedition to Antarctica, pioneering Southern Ocean plankton research." },
        { year: "1990", text: "Continued leading marine microbial ecology research at the National Chemical Laboratory, Pune." }
      ],
      discoveries: [
        "Measured primary productivity and nutrient cycling in polar Antarctic waters.",
        "Mapped coastal food-chain dynamics along the Arabian Sea and west coast of India.",
        "Contributed to early baseline scientific records supporting India's permanent Antarctic stations."
      ],
      quote: {
        text: "The ocean teaches humility faster than any classroom; every water sample holds an entire unseen ecosystem.",
        source: "Expedition Notes · Indian Antarctic Program"
      },
      archivalNote: "Engraved specimen plate renders Southern Ocean bathymetric contour intervals and a polar meridian projection.",
      reading: "Godbole, Rohini & Ramaswamy, Ram (eds.). Lilavati's Daughters."
    },
    {
      id: "tessy-thomas",
      plate: "10",
      name: "Tessy Thomas",
      lifespan: "b. 1963",
      birthYear: 1963,
      milestoneYear: 2012,
      era: "frontiers",
      discipline: "engineering-space",
      disciplineLabel: "Engineering & Space",
      city: "Alappuzha / Hyderabad",
      institution: "Defence Research & Development Organisation",
      honor: "Lal Bahadur Shastri National Award (2012)",
      image: "assets/plate-tessy-thomas.jpg",
      imageClass: "",
      specimenTag: "Guidance Systems · DRDO",
      featured: true,
      summary: "Aerospace engineer who became the first woman scientist to direct a missile project in India, advancing guidance and thermal re-entry systems.",
      overview: [
        "Growing up near the Thumba rocket launching station in Kerala, Tessy Thomas turned early curiosity about flight into a pioneering career at the Defence Research and Development Organisation (DRDO). Specializing in guidance, navigation, and solid-propellant aerospace systems, she joined the Agni development program in the late 1980s.",
        "As Project Director for Agni-IV and Agni-V, she led multidisciplinary teams of engineers to solve demanding high-velocity thermal protection and autonomous guidance challenges—later serving as Director General of Aeronautical Systems at DRDO."
      ],
      milestones: [
        { year: "1988", text: "Joined DRDO in Hyderabad after completing her MTech in guided missiles at IAT Pune." },
        { year: "2008", text: "Named Project Director for Agni-IV, becoming the first woman to lead an Indian missile project." },
        { year: "2012", text: "Oversaw the successful long-range test flight of Agni-V and received the Lal Bahadur Shastri Award." },
        { year: "2018", text: "Appointed Director General of Aeronautical Systems (DG-Aero) at DRDO." }
      ],
      discoveries: [
        "Engineered robust onboard guidance algorithms for long-range multi-stage flight vehicles.",
        "Advanced heat-shield thermal design for atmospheric re-entry above 3,000 degrees Celsius.",
        "Mentored large national aerospace engineering teams combining systems rigor with domestic manufacturing."
      ],
      quote: {
        text: "Aerospace engineering leaves zero margin for assumption—every subsystem succeeds only because teams listen carefully to the data.",
        source: "National Technology Day Address"
      },
      archivalNote: "Contemporary editorial portrait representing India's expanding cohort of women directing national engineering missions.",
      reading: "DRDO Technical Monographs & Women in Indian Engineering Archives."
    }
  ];

  const DISCIPLINE_DIRECTORY = [
    {
      index: "01",
      id: "medicine",
      name: "Medicine & Cell Biology",
      desc: "Breaking into clinical wards, building India's first tissue culture labs, and fighting endemic disease."
    },
    {
      index: "02",
      id: "life-sciences",
      name: "Life Sciences & Botany",
      desc: "Hybridizing crops, cataloging plant chromosomes, and defending India's fragile ecosystems."
    },
    {
      index: "03",
      id: "chemistry-physics",
      name: "Chemistry & Physics",
      desc: "Natural-product therapeutics, alkaloid stereochemistry, and self-assembling peptide structures."
    },
    {
      index: "04",
      id: "earth-climate",
      name: "Earth, Climate & Oceans",
      desc: "Indigenous solar and ozone instrumentation, atmospheric physics, and Antarctic oceanography."
    },
    {
      index: "05",
      id: "engineering-space",
      name: "Engineering & Aerospace",
      desc: "Microwave waveguides, dielectric antennas, guidance navigation, and national aerospace leadership."
    }
  ];

  /* ------------------------------------------------------------------------
     Inline SVG Engravings for Archival Specimen Plates
     ------------------------------------------------------------------------ */
  function renderEngravingSVG(type) {
    switch (type) {
      case "caduceus":
        return `
          <svg viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <circle cx="100" cy="115" r="76" stroke-dasharray="3 4" opacity="0.45"/>
            <circle cx="100" cy="115" r="56" opacity="0.8"/>
            <line x1="100" y1="24" x2="100" y2="206"/>
            <line x1="36" y1="115" x2="164" y2="115" opacity="0.35"/>
            <path d="M100 58 C122 72, 124 94, 100 108 C76 122, 78 144, 100 158 C118 168, 114 182, 100 190"/>
            <path d="M100 58 C78 72, 76 94, 100 108 C124 122, 122 144, 100 158 C82 168, 86 182, 100 190" opacity="0.7"/>
            <circle cx="100" cy="46" r="10"/>
            <line x1="60" y1="214" x2="140" y2="214"/>
            <line x1="78" y1="222" x2="122" y2="222" opacity="0.5"/>
          </svg>`;
      case "cellular":
        return `
          <svg viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true">
            <circle cx="100" cy="120" r="78" opacity="0.65"/>
            <circle cx="100" cy="120" r="64" stroke-dasharray="2 3" opacity="0.5"/>
            <circle cx="80" cy="106" r="24"/>
            <circle cx="80" cy="106" r="8" fill="currentColor" fill-opacity="0.14"/>
            <circle cx="122" cy="134" r="22"/>
            <circle cx="122" cy="134" r="7" fill="currentColor" fill-opacity="0.14"/>
            <circle cx="124" cy="84" r="11" opacity="0.8"/>
            <circle cx="72" cy="150" r="9" opacity="0.7"/>
            <line x1="16" y1="120" x2="184" y2="120" opacity="0.28"/>
            <line x1="100" y1="36" x2="100" y2="204" opacity="0.28"/>
            <line x1="64" y1="214" x2="136" y2="214"/>
            <line x1="64" y1="209" x2="64" y2="219"/>
            <line x1="100" y1="210" x2="100" y2="218"/>
            <line x1="136" y1="209" x2="136" y2="219"/>
          </svg>`;
      case "waveguide":
        return `
          <svg viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <rect x="34" y="68" width="132" height="92" rx="1"/>
            <rect x="44" y="78" width="112" height="72" opacity="0.45"/>
            <path d="M44 114 Q72 48 100 114 T156 114" stroke-width="1.5"/>
            <path d="M44 114 Q72 180 100 114 T156 114" stroke-dasharray="3 3" opacity="0.7"/>
            <line x1="100" y1="32" x2="100" y2="196" opacity="0.3"/>
            <circle cx="100" cy="114" r="4" fill="currentColor"/>
            <circle cx="100" cy="114" r="34" stroke-dasharray="2 4" opacity="0.4"/>
            <line x1="34" y1="184" x2="166" y2="184" opacity="0.6"/>
            <line x1="34" y1="178" x2="34" y2="190"/>
            <line x1="166" y1="178" x2="166" y2="190"/>
          </svg>`;
      case "chromosome":
        return `
          <svg viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <line x1="30" y1="120" x2="170" y2="120" stroke-dasharray="3 3" opacity="0.35"/>
            <g transform="translate(76, 120)">
              <path d="M-16 -64 C-4 -64, 0 -22, 0 -4 C0 -22, 4 -64, 16 -64" stroke-width="2"/>
              <path d="M-16 64 C-4 64, 0 22, 0 4 C0 22, 4 64, 16 64" stroke-width="2"/>
              <circle cx="0" cy="0" r="5" fill="currentColor" fill-opacity="0.22"/>
              <line x1="-12" y1="-44" x2="-4" y2="-44"/>
              <line x1="4" y1="-44" x2="12" y2="-44"/>
              <line x1="-11" y1="40" x2="-3" y2="40"/>
              <line x1="3" y1="40" x2="11" y2="40"/>
            </g>
            <g transform="translate(128, 126) scale(0.82)">
              <path d="M-16 -64 C-4 -64, 0 -22, 0 -4 C0 -22, 4 -64, 16 -64" stroke-width="2"/>
              <path d="M-16 64 C-4 64, 0 22, 0 4 C0 22, 4 64, 16 64" stroke-width="2"/>
              <circle cx="0" cy="0" r="5" fill="currentColor" fill-opacity="0.22"/>
            </g>
            <rect x="28" y="34" width="144" height="172" stroke-dasharray="2 5" opacity="0.35"/>
          </svg>`;
      case "helix":
        return `
          <svg viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <ellipse cx="100" cy="64" rx="52" ry="18"/>
            <ellipse cx="100" cy="100" rx="52" ry="18" opacity="0.85"/>
            <ellipse cx="100" cy="136" rx="52" ry="18" opacity="0.7"/>
            <ellipse cx="100" cy="172" rx="52" ry="18" opacity="0.55"/>
            <line x1="48" y1="64" x2="48" y2="172" stroke-dasharray="3 3"/>
            <line x1="152" y1="64" x2="152" y2="172" stroke-dasharray="3 3"/>
            <line x1="100" y1="30" x2="100" y2="210" opacity="0.25"/>
            <circle cx="64" cy="76" r="4" fill="currentColor"/>
            <circle cx="136" cy="112" r="4" fill="currentColor"/>
            <circle cx="64" cy="148" r="4" fill="currentColor"/>
            <circle cx="136" cy="184" r="4" fill="currentColor"/>
          </svg>`;
      case "bathymetry":
      default:
        return `
          <svg viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true">
            <circle cx="100" cy="118" r="76" opacity="0.35"/>
            <path d="M36 130 C58 96, 134 74, 162 114 C174 134, 146 174, 102 170 C62 166, 28 148, 36 130 Z"/>
            <path d="M52 128 C70 102, 128 90, 146 118 C154 132, 132 156, 102 154 C74 152, 46 140, 52 128 Z" opacity="0.75"/>
            <path d="M72 126 C84 112, 118 106, 128 122 C132 130, 118 140, 100 139 C84 138, 68 133, 72 126 Z" opacity="0.55"/>
            <line x1="100" y1="24" x2="100" y2="210" opacity="0.4"/>
            <line x1="18" y1="118" x2="182" y2="118" opacity="0.4"/>
            <polygon points="100,26 95,40 105,40" fill="currentColor" opacity="0.7"/>
          </svg>`;
    }
  }

  /* ------------------------------------------------------------------------
     Bookmarks Persistence (localStorage)
     ------------------------------------------------------------------------ */
  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function persistSaved(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch {
      /* ignore storage errors in restricted contexts */
    }
  }

  const savedSet = loadSaved();

  function toggleSaved(id) {
    if (savedSet.has(id)) {
      savedSet.delete(id);
    } else {
      savedSet.add(id);
    }
    persistSaved(savedSet);
    syncBookmarkButtons();
  }

  function syncBookmarkButtons() {
    document.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
      const id = btn.getAttribute("data-bookmark-id");
      const active = savedSet.has(id);
      btn.setAttribute("aria-pressed", String(active));
      const label = btn.querySelector("[data-bookmark-label]");
      if (label) {
        label.textContent = active ? "Saved" : "Save";
      }
      const svg = btn.querySelector("svg");
      if (svg) {
        svg.setAttribute("fill", active ? "currentColor" : "none");
      }
      const scientist = SCIENTISTS.find((s) => s.id === id);
      if (scientist && btn.classList.contains("plate-bookmark")) {
        btn.setAttribute(
          "aria-label",
          active ? `Remove ${scientist.name} from saved list` : `Save ${scientist.name} for study`
        );
      }
    });

    const countEl = document.getElementById("saved-count-badge");
    if (countEl) {
      countEl.textContent = String(savedSet.size);
    }
  }

  /* ------------------------------------------------------------------------
     Reusable Portrait Visual Markup
     ------------------------------------------------------------------------ */
  function renderPlateVisual(s) {
    if (s.image) {
      const trimClass = s.imageClass ? ` class="${s.imageClass}"` : "";
      return `
        <div class="plate-visual">
          <img src="${s.image}" alt="Archival portrait plate of ${s.name}, ${s.disciplineLabel}" loading="lazy" referrerpolicy="no-referrer"${trimClass} />
        </div>`;
    }

    return `
      <div class="plate-visual">
        <div class="engraving-plate" data-tone="${s.tone}">
          <div class="engraving-top">
            <span>Plate ${s.plate}</span>
            <span>Engraved Folio</span>
          </div>
          <div class="engraving-art">
            ${renderEngravingSVG(s.engraving)}
          </div>
          <div class="engraving-bottom">
            <span>${s.specimenTag}</span>
            <span>${s.lifespan}</span>
          </div>
        </div>
      </div>`;
  }

  function renderPortraitCard(s) {
    const isSaved = savedSet.has(s.id);
    return `
      <article class="plate-card" data-scientist-id="${s.id}">
        <button type="button" class="plate-frame-button" data-open-bio="${s.id}" aria-label="Read monograph for ${s.name}">
          ${renderPlateVisual(s)}
        </button>
        <div class="plate-meta-row">
          <div class="plate-kicker">
            <span>Plate ${s.plate}</span><span class="sep">·</span><span>${s.disciplineLabel}</span><span class="sep">·</span><span>${s.lifespan}</span>
          </div>
          <button
            type="button"
            class="plate-bookmark"
            data-bookmark-id="${s.id}"
            aria-pressed="${isSaved}"
            aria-label="${isSaved ? `Remove ${s.name} from saved list` : `Save ${s.name} for study`}"
            title="Save for study"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>
        <button type="button" class="plate-frame-button" data-open-bio="${s.id}">
          <h3 class="plate-title">${s.name}</h3>
          <p class="plate-summary">${s.summary}</p>
        </button>
        <div class="plate-foot">
          <span>${s.institution}</span>
          <button type="button" class="ledger-action" data-open-bio="${s.id}">Read bio →</button>
        </div>
      </article>`;
  }

  /* ------------------------------------------------------------------------
     Smooth Bio Drawer (Shared Across All Pages)
     ------------------------------------------------------------------------ */
  let drawerOrder = SCIENTISTS.map((s) => s.id);
  let activeBioId = null;
  let lastFocusedEl = null;

  function ensureDrawerDOM() {
    if (document.getElementById("bio-drawer")) return;

    const backdrop = document.createElement("div");
    backdrop.id = "drawer-backdrop";
    backdrop.className = "drawer-backdrop";
    backdrop.setAttribute("aria-hidden", "true");

    const drawer = document.createElement("aside");
    drawer.id = "bio-drawer";
    drawer.className = "bio-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-labelledby", "drawer-scientist-name");
    drawer.setAttribute("tabindex", "-1");

    drawer.innerHTML = `
      <div class="drawer-topbar">
        <span class="drawer-plate-id" id="drawer-plate-label">Plate 01</span>
        <div class="drawer-top-actions">
          <span class="copy-toast" id="drawer-copy-status" aria-live="polite"></span>
          <button type="button" class="icon-btn" id="drawer-copy-btn" title="Copy direct link to this monograph">
            Copy link
          </button>
          <button type="button" class="icon-btn" id="drawer-bookmark-btn" data-bookmark-id="" aria-pressed="false">
            <span data-bookmark-label>Save</span>
          </button>
          <button type="button" class="icon-btn" id="drawer-close-btn" aria-label="Close biography drawer">
            Close ✕
          </button>
        </div>
      </div>
      <div class="drawer-scroll" id="drawer-scroll-region"></div>
      <div class="drawer-footer-nav">
        <button type="button" class="drawer-step-btn" id="drawer-prev-btn">
          <span class="drawer-step-label">← Previous Plate</span>
          <span class="drawer-step-name" id="drawer-prev-name">—</span>
        </button>
        <button type="button" class="drawer-step-btn" id="drawer-next-btn">
          <span class="drawer-step-label">Next Plate →</span>
          <span class="drawer-step-name" id="drawer-next-name">—</span>
        </button>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    backdrop.addEventListener("click", closeBioDrawer);
    document.getElementById("drawer-close-btn").addEventListener("click", closeBioDrawer);
    document.getElementById("drawer-prev-btn").addEventListener("click", () => stepDrawer(-1));
    document.getElementById("drawer-next-btn").addEventListener("click", () => stepDrawer(1));

    document.getElementById("drawer-bookmark-btn").addEventListener("click", () => {
      if (activeBioId) toggleSaved(activeBioId);
    });

    document.getElementById("drawer-copy-btn").addEventListener("click", () => {
      if (!activeBioId) return;
      const scientist = SCIENTISTS.find((s) => s.id === activeBioId);
      if (!scientist) return;
      const url = new URL(`profiles.html?plate=${scientist.plate}`, window.location.href).href;
      const status = document.getElementById("drawer-copy-status");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          status.textContent = "Link copied";
          setTimeout(() => { status.textContent = ""; }, 2200);
        }).catch(() => {
          status.textContent = `profiles.html?plate=${scientist.plate}`;
        });
      } else {
        status.textContent = `profiles.html?plate=${scientist.plate}`;
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!activeBioId) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeBioDrawer();
      } else if (event.key === "ArrowLeft") {
        stepDrawer(-1);
      } else if (event.key === "ArrowRight") {
        stepDrawer(1);
      }
    });
  }

  function renderDrawerContent(s) {
    document.getElementById("drawer-plate-label").textContent = `Plate ${s.plate} · ${s.disciplineLabel}`;
    const bmBtn = document.getElementById("drawer-bookmark-btn");
    bmBtn.setAttribute("data-bookmark-id", s.id);
    syncBookmarkButtons();

    const portraitMarkup = s.image
      ? `<img src="${s.image}" alt="Portrait of ${s.name}" referrerpolicy="no-referrer"${s.imageClass ? ` class="${s.imageClass}"` : ""} />`
      : `<div class="engraving-plate" data-tone="${s.tone}">
           <div class="engraving-top"><span>Plate ${s.plate}</span></div>
           <div class="engraving-art">${renderEngravingSVG(s.engraving)}</div>
         </div>`;

    const paragraphs = s.overview
      .map((para, idx) => `<p${idx === 0 ? ' class="drop-cap"' : ""}>${para}</p>`)
      .join("");

    const milestones = s.milestones
      .map((m) => `<li><span class="milestone-year">${m.year}</span><span>${m.text}</span></li>`)
      .join("");

    const discoveries = s.discoveries
      .map((d) => `<li>${d}</li>`)
      .join("");

    const scrollRegion = document.getElementById("drawer-scroll-region");
    scrollRegion.innerHTML = `
      <div class="drawer-hero">
        <div class="drawer-portrait">${portraitMarkup}</div>
        <div class="drawer-hero-copy">
          <div class="kicker">${s.disciplineLabel}</div>
          <h2 id="drawer-scientist-name">${s.name}</h2>
          <div class="drawer-lifespan">${s.lifespan} · ${s.city}</div>
          <p class="drawer-tagline">${s.summary}</p>
        </div>
      </div>
      <div class="drawer-body">
        <dl class="drawer-specs">
          <div>
            <dt>Primary Institution</dt>
            <dd>${s.institution}</dd>
          </div>
          <div>
            <dt>Recognition &amp; Distinction</dt>
            <dd>${s.honor}</dd>
          </div>
          <div>
            <dt>Historical Era</dt>
            <dd>${(ERAS.find((e) => e.id === s.era) || {}).label || s.era} (${(ERAS.find((e) => e.id === s.era) || {}).span || ""})</dd>
          </div>
          <div>
            <dt>Archive Reference</dt>
            <dd class="tabular">WIS / Plate ${s.plate}</dd>
          </div>
        </dl>

        <div class="drawer-essay">${paragraphs}</div>

        <div class="drawer-quote">
          <blockquote>“${s.quote.text}”</blockquote>
          <cite>— ${s.quote.source}</cite>
        </div>

        <section class="drawer-section">
          <h3 class="drawer-section-title">Selected Milestones</h3>
          <ol class="milestone-list">${milestones}</ol>
        </section>

        <section class="drawer-section">
          <h3 class="drawer-section-title">Notable Contributions</h3>
          <ul class="discovery-list">${discoveries}</ul>
        </section>

        <div class="drawer-archival-note">
          <strong>Archival &amp; Plate Note:</strong> ${s.archivalNote}<br />
          <strong>Further Reading:</strong> ${s.reading}
        </div>
      </div>
    `;
    scrollRegion.scrollTop = 0;

    // Update Prev/Next stepping
    const idx = drawerOrder.indexOf(s.id);
    const prevId = idx > 0 ? drawerOrder[idx - 1] : null;
    const nextId = idx >= 0 && idx < drawerOrder.length - 1 ? drawerOrder[idx + 1] : null;

    const prevBtn = document.getElementById("drawer-prev-btn");
    const nextBtn = document.getElementById("drawer-next-btn");
    const prevScientist = prevId ? SCIENTISTS.find((item) => item.id === prevId) : null;
    const nextScientist = nextId ? SCIENTISTS.find((item) => item.id === nextId) : null;

    prevBtn.disabled = !prevScientist;
    nextBtn.disabled = !nextScientist;
    document.getElementById("drawer-prev-name").textContent = prevScientist ? prevScientist.name : "First plate";
    document.getElementById("drawer-next-name").textContent = nextScientist ? nextScientist.name : "Final plate";
  }

  function openBioDrawer(id, orderedIds) {
    const scientist = SCIENTISTS.find((s) => s.id === id);
    if (!scientist) return;

    ensureDrawerDOM();
    if (Array.isArray(orderedIds) && orderedIds.length > 0) {
      drawerOrder = orderedIds.slice();
    } else if (!drawerOrder.includes(id)) {
      drawerOrder = SCIENTISTS.map((s) => s.id);
    }

    if (!activeBioId) {
      lastFocusedEl = document.activeElement;
    }

    activeBioId = id;
    renderDrawerContent(scientist);

    document.getElementById("drawer-backdrop").classList.add("is-open");
    const drawer = document.getElementById("bio-drawer");
    drawer.classList.add("is-open");
    document.body.classList.add("drawer-open");
    drawer.focus({ preventScroll: true });
  }

  function closeBioDrawer() {
    const drawer = document.getElementById("bio-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    if (!drawer || !backdrop) return;

    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    document.body.classList.remove("drawer-open");
    activeBioId = null;

    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  function stepDrawer(delta) {
    if (!activeBioId) return;
    const idx = drawerOrder.indexOf(activeBioId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < drawerOrder.length) {
      openBioDrawer(drawerOrder[nextIdx], drawerOrder);
    }
  }

  /* ------------------------------------------------------------------------
     Global Click Delegation (Bio Open + Bookmark Toggle)
     ------------------------------------------------------------------------ */
  function bindGlobalActions() {
    document.addEventListener("click", (event) => {
      const bmBtn = event.target.closest("[data-bookmark-id]");
      if (bmBtn && bmBtn.id !== "drawer-bookmark-btn") {
        event.stopPropagation();
        const id = bmBtn.getAttribute("data-bookmark-id");
        toggleSaved(id);
        // Re-render bookmark icon fill inline
        const svg = bmBtn.querySelector("svg");
        if (svg) {
          svg.setAttribute("fill", savedSet.has(id) ? "currentColor" : "none");
        }
        return;
      }

      const openTrigger = event.target.closest("[data-open-bio]");
      if (openTrigger) {
        const id = openTrigger.getAttribute("data-open-bio");
        openBioDrawer(id, drawerOrder);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const panel = document.getElementById("mobile-nav-panel");
    if (!toggle || !panel) return;

    toggle.addEventListener("click", () => {
      const open = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });

    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        panel.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Home (index.html)
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const grid = document.getElementById("featured-portrait-grid");
    if (grid) {
      const featured = SCIENTISTS.filter((s) => s.featured).slice(0, 6);
      drawerOrder = featured.map((s) => s.id);
      grid.innerHTML = featured.map(renderPortraitCard).join("");
    }

    const dir = document.getElementById("discipline-directory");
    if (dir) {
      dir.innerHTML = DISCIPLINE_DIRECTORY.map((d) => {
        const count = SCIENTISTS.filter((s) => s.discipline === d.id).length;
        return `
          <a class="discipline-row" href="profiles.html?discipline=${d.id}">
            <span class="discipline-index">${d.index}</span>
            <span class="discipline-name">${d.name}</span>
            <span class="discipline-desc">${d.desc}</span>
            <span class="discipline-count">${count} ${count === 1 ? "plate" : "plates"} →</span>
          </a>`;
      }).join("");
    }

    syncBookmarkButtons();
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Profiles (profiles.html)
     ------------------------------------------------------------------------ */
  function initProfilesPage() {
    const gridEl = document.getElementById("profiles-grid");
    const ledgerEl = document.getElementById("profiles-ledger");
    const ledgerBody = document.getElementById("profiles-ledger-body");
    const emptyEl = document.getElementById("profiles-empty");
    const tabsEl = document.getElementById("discipline-tabs");
    const searchEl = document.getElementById("profile-search");
    const sortEl = document.getElementById("profile-sort");
    const summaryEl = document.getElementById("results-count");
    const savedFilterBtn = document.getElementById("saved-only-btn");
    const viewGridBtn = document.getElementById("view-grid-btn");
    const viewLedgerBtn = document.getElementById("view-ledger-btn");
    const resetBtn = document.getElementById("reset-filters-btn");

    const params = new URLSearchParams(window.location.search);
    let state = {
      discipline: params.get("discipline") || "all",
      query: "",
      sort: "plate",
      savedOnly: false,
      view: "grid"
    };

    if (!DISCIPLINES.some((d) => d.id === state.discipline)) {
      state.discipline = "all";
    }

    tabsEl.innerHTML = DISCIPLINES.map(
      (d) => `<button type="button" class="filter-tab" data-discipline-tab="${d.id}" aria-pressed="${state.discipline === d.id}">${d.label}</button>`
    ).join("");

    function getFilteredList() {
      const q = state.query.trim().toLowerCase();
      let list = SCIENTISTS.filter((s) => {
        if (state.discipline !== "all" && s.discipline !== state.discipline) return false;
        if (state.savedOnly && !savedSet.has(s.id)) return false;
        if (!q) return true;
        const haystack = [
          s.name,
          s.disciplineLabel,
          s.city,
          s.institution,
          s.summary,
          s.honor,
          ...s.discoveries
        ].join(" ").toLowerCase();
        return haystack.includes(q);
      });

      if (state.sort === "year-asc") {
        list.sort((a, b) => a.birthYear - b.birthYear);
      } else if (state.sort === "year-desc") {
        list.sort((a, b) => b.birthYear - a.birthYear);
      } else if (state.sort === "name") {
        list.sort((a, b) => a.name.localeCompare(b.name));
      } else {
        list.sort((a, b) => Number(a.plate) - Number(b.plate));
      }
      return list;
    }

    function render() {
      const list = getFilteredList();
      drawerOrder = list.map((s) => s.id);

      tabsEl.querySelectorAll("[data-discipline-tab]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-discipline-tab") === state.discipline));
      });

      savedFilterBtn.setAttribute("aria-pressed", String(state.savedOnly));
      viewGridBtn.setAttribute("aria-pressed", String(state.view === "grid"));
      viewLedgerBtn.setAttribute("aria-pressed", String(state.view === "ledger"));

      summaryEl.textContent = `Showing ${list.length} of ${SCIENTISTS.length} monograph plates`;

      if (list.length === 0) {
        gridEl.hidden = true;
        ledgerEl.hidden = true;
        emptyEl.hidden = false;
        syncBookmarkButtons();
        return;
      }

      emptyEl.hidden = true;

      if (state.view === "grid") {
        gridEl.hidden = false;
        ledgerEl.hidden = true;
        gridEl.innerHTML = list.map(renderPortraitCard).join("");
      } else {
        gridEl.hidden = true;
        ledgerEl.hidden = false;
        ledgerBody.innerHTML = list.map((s) => `
          <tr class="ledger-row" data-open-bio="${s.id}">
            <td class="mono-meta">${s.plate}</td>
            <td><span class="ledger-name">${s.name}</span><br/><span class="mono-meta">${s.lifespan}</span></td>
            <td>${s.disciplineLabel}</td>
            <td>${s.institution}</td>
            <td>${s.city}</td>
            <td><button type="button" class="ledger-action" data-open-bio="${s.id}">Open bio →</button></td>
          </tr>`).join("");
      }

      syncBookmarkButtons();
    }

    tabsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-discipline-tab]");
      if (!btn) return;
      state.discipline = btn.getAttribute("data-discipline-tab");
      render();
    });

    searchEl.addEventListener("input", () => {
      state.query = searchEl.value;
      render();
    });

    sortEl.addEventListener("change", () => {
      state.sort = sortEl.value;
      render();
    });

    savedFilterBtn.addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      render();
    });

    viewGridBtn.addEventListener("click", () => {
      state.view = "grid";
      render();
    });

    viewLedgerBtn.addEventListener("click", () => {
      state.view = "ledger";
      render();
    });

    resetBtn.addEventListener("click", () => {
      state = { discipline: "all", query: "", sort: "plate", savedOnly: false, view: state.view };
      searchEl.value = "";
      sortEl.value = "plate";
      render();
    });

    // Update grid immediately if savedOnly filter is active and user unbookmarks
    document.addEventListener("click", (event) => {
      if (state.savedOnly && event.target.closest("[data-bookmark-id]")) {
        setTimeout(render, 20);
      }
    });

    render();

    // Support direct URL linking ?plate=02
    const deepPlate = params.get("plate");
    if (deepPlate) {
      const match = SCIENTISTS.find((s) => s.plate === deepPlate || s.id === deepPlate);
      if (match) {
        setTimeout(() => openBioDrawer(match.id, drawerOrder), 120);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Timeline (timeline.html)
     ------------------------------------------------------------------------ */
  function initTimelinePage() {
    const spine = document.getElementById("timeline-spine");
    const eraBar = document.getElementById("era-filter-tabs");
    const progressFill = document.getElementById("reading-progress-fill");
    let activeEra = "all";

    eraBar.innerHTML = ERAS.map(
      (e) => `<button type="button" class="filter-tab" data-era-tab="${e.id}" aria-pressed="${activeEra === e.id}">${e.label}</button>`
    ).join("");

    const chronological = SCIENTISTS.slice().sort((a, b) => a.milestoneYear - b.milestoneYear);
    drawerOrder = chronological.map((s) => s.id);

    function render() {
      const erasToShow = ERAS.filter((e) => e.id !== "all" && (activeEra === "all" || e.id === activeEra));
      const html = erasToShow.map((era) => {
        const items = chronological.filter((s) => s.era === era.id);
        if (items.length === 0) return "";
        const entries = items.map((s) => {
          const milestone = s.milestones.find((m) => Number(m.year) === s.milestoneYear) || s.milestones[0];
          return `
            <article class="timeline-entry">
              <div class="timeline-year">${s.milestoneYear}</div>
              <div class="timeline-card">
                <div class="timeline-meta">
                  Plate ${s.plate} · ${s.disciplineLabel} · ${s.city}
                </div>
                <h3>${s.name}</h3>
                <p class="timeline-body">${milestone ? milestone.text : s.summary}</p>
                <div class="timeline-actions">
                  <button type="button" class="ledger-action" data-open-bio="${s.id}">Read full monograph →</button>
                  <button type="button" class="icon-btn" data-toggle-note="${s.id}" aria-expanded="false">
                    Field note
                  </button>
                </div>
                <div class="timeline-note-panel" id="note-${s.id}" hidden>
                  <strong>${s.institution}</strong> — ${s.discoveries[0]}
                  <div class="timeline-note-meta">Recognition: ${s.honor}</div>
                </div>
              </div>
            </article>`;
        }).join("");

        return `
          <div class="era-heading-row">
            <span class="era-span-tag">${era.span}</span>
            <h2>${era.label}</h2>
          </div>
          ${entries}`;
      }).join("");

      spine.innerHTML = html;

      eraBar.querySelectorAll("[data-era-tab]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-era-tab") === activeEra));
      });
    }

    eraBar.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-era-tab]");
      if (!btn) return;
      activeEra = btn.getAttribute("data-era-tab");
      render();
    });

    spine.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-toggle-note]");
      if (!btn) return;
      const id = btn.getAttribute("data-toggle-note");
      const panel = document.getElementById(`note-${id}`);
      if (!panel) return;
      const isHidden = panel.hasAttribute("hidden");
      if (isHidden) {
        panel.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
        btn.textContent = "Hide note";
      } else {
        panel.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Field note";
      }
    });

    // Compositor-only reading progress line
    if (progressFill) {
      const updateProgress = () => {
        const scrollTop = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
        progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    bindGlobalActions();
    ensureDrawerDOM();

    const page = document.body.getAttribute("data-page");
    if (page === "home") {
      initHomePage();
    } else if (page === "profiles") {
      initProfilesPage();
    } else if (page === "timeline") {
      initTimelinePage();
    }
    syncBookmarkButtons();
  });
})();
