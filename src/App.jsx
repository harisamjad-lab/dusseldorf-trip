import "./App.css";

const img = (query) =>
  `https://source.unsplash.com/1200x800/?${query}`;

const places = [
  {
    id: 1,
    title: "Altstadt — Düsseldorf Old Town",
    subtitle: "Marktplatz • Rathaus • historic streets",
    entry: "FREE",
    time: "9:30 AM",
    duration: "60 min",
    image: img("dusseldorf,old-town,germany"),
    maps: "https://www.google.com/maps/search/D%C3%BCsseldorf+Altstadt",
    hours: "Always open",
    text: "Start your Düsseldorf day in the famous Old Town. Walk through historic streets, see the Rathaus, enjoy the lively atmosphere, and take photos around Marktplatz.",
    tip: "Start early before it gets crowded. The Old Town is best explored slowly on foot.",
    walk: "Walk from Düsseldorf Hbf toward Altstadt",
    distance: "1.7 km • ~22 min walk or 6 min U-Bahn",
  },
  {
    id: 2,
    title: "Rhine Promenade — Best River Views",
    subtitle: "Rheinuferpromenade • river walk • skyline views",
    entry: "FREE",
    time: "10:45 AM",
    duration: "45 min",
    image: img("rhine,dusseldorf,river"),
    maps: "https://www.google.com/maps/search/Rheinuferpromenade+D%C3%BCsseldorf",
    hours: "Always open",
    text: "Walk beside the Rhine and enjoy one of Düsseldorf’s most beautiful free experiences. Perfect for photos, relaxing, and seeing the city from the waterfront.",
    tip: "Sit near the river steps for a cheap break instead of buying expensive drinks nearby.",
    walk: "Walk west from Altstadt to the Rhine waterfront",
    distance: "500 m • ~6 min walk",
  },
  {
    id: 3,
    title: "Königsallee — Luxury Boulevard",
    subtitle: "Kö canal • shopping street • famous photo spot",
    entry: "FREE",
    time: "11:45 AM",
    duration: "40 min",
    image: img("dusseldorf,konigsallee,canal"),
    maps: "https://www.google.com/maps/search/K%C3%B6nigsallee+D%C3%BCsseldorf",
    hours: "Always open",
    text: "Königsallee is one of Germany’s most famous shopping streets. You do not need to shop — the canal, bridges, trees, and architecture make it worth visiting for free.",
    tip: "Take photos on the small bridges over the canal.",
    walk: "Walk from Rhine Promenade toward Königsallee",
    distance: "900 m • ~12 min walk",
  },
  {
    id: 4,
    title: "Little Tokyo — Budget Lunch Stop",
    subtitle: "Immermannstraße • Japanese food area",
    entry: "LOW COST",
    time: "12:45 PM",
    duration: "60 min",
    image: img("japanese-food,ramen,sushi"),
    maps: "https://www.google.com/maps/search/Little+Tokyo+D%C3%BCsseldorf",
    hours: "Restaurants usually open around lunch",
    text: "Düsseldorf has one of Europe’s best Japanese districts. For a budget meal, choose takeaway, bakery food, supermarket snacks, döner, or simple ramen.",
    tip: "Check prices before sitting inside. Takeaway is usually cheaper.",
    walk: "Walk from Königsallee toward Immermannstraße",
    distance: "900 m • ~12 min walk",
  },
  {
    id: 5,
    title: "Hofgarten — Peaceful Green Break",
    subtitle: "central park • calm walk • free rest stop",
    entry: "FREE",
    time: "2:00 PM",
    duration: "45 min",
    image: img("city-park,germany,garden"),
    maps: "https://www.google.com/maps/search/Hofgarten+D%C3%BCsseldorf",
    hours: "Always open",
    text: "After lunch, relax in Hofgarten. It is a peaceful park in the city center and a good place to rest before continuing the day.",
    tip: "Carry water and snacks here. It is a nice place to sit without spending money.",
    walk: "Walk from Little Tokyo to Hofgarten",
    distance: "800 m • ~10 min walk",
  },
  {
    id: 6,
    title: "MedienHafen — Modern Architecture",
    subtitle: "Gehry Buildings • harbor • Rhine Tower outside",
    entry: "FREE",
    time: "3:15 PM",
    duration: "60 min",
    image: img("dusseldorf,medienhafen,architecture"),
    maps: "https://www.google.com/maps/search/MedienHafen+D%C3%BCsseldorf",
    hours: "Always open",
    text: "MedienHafen is the modern side of Düsseldorf. See the famous architecture, harbor views, and the Rhine Tower from outside.",
    tip: "The Rhine Tower observation deck is paid, but outside photos are completely free.",
    walk: "Take tram/U-Bahn or walk toward MedienHafen",
    distance: "2.4 km • ~30 min walk or faster by tram",
  },
  {
    id: 7,
    title: "Japanese Garden — Nordpark",
    subtitle: "quiet garden • photo spot • peaceful atmosphere",
    entry: "FREE",
    time: "4:45 PM",
    duration: "45 min",
    image: img("japanese-garden,park"),
    maps: "https://www.google.com/maps/search/Japanese+Garden+Nordpark+D%C3%BCsseldorf",
    hours: "Usually open during park hours",
    text: "A calm Japanese-style garden inside Nordpark. It is one of the nicest free places in Düsseldorf for a peaceful evening walk.",
    tip: "Go here if you want a slower, calm ending after the busy city center.",
    walk: "Take U-Bahn/tram from city center toward Nordpark",
    distance: "Public transport recommended",
  },
  {
    id: 8,
    title: "Schloss Benrath Park — Optional Nearby Spot",
    subtitle: "palace park • gardens • beautiful outside views",
    entry: "PARK FREE",
    time: "6:30 PM",
    duration: "60 min",
    image: img("palace,garden,germany"),
    maps: "https://www.google.com/maps/search/Schloss+Benrath+D%C3%BCsseldorf",
    hours: "Park usually open",
    text: "If you still have energy, visit Benrath Palace Park. The palace museum is paid, but walking around the park and outside area is free.",
    tip: "Only add this if you are not tired. Otherwise end the day at the Rhine.",
    walk: "Take S-Bahn/U-Bahn toward Benrath",
    distance: "Nearby trip • public transport needed",
  },
];

function App() {
  return (
    <main>
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow">🇩🇪 Düsseldorf • Mostly Free • One Day</p>
          <h1>Düsseldorf Budget Day Trip</h1>
          <p className="hero-text">
            A clean Copenhagen-style travel guide with famous attractions,
            free places, walking directions, Google Maps links, photo spots,
            and budget tips.
          </p>

          <div className="hero-buttons">
            <a href="#guide">Start the Guide</a>
            <a href="#route" className="secondary">Full Route</a>
          </div>
        </div>
      </section>

      <section className="quick">
        <div>
          <h3>Budget</h3>
          <p>Mostly Free</p>
        </div>
        <div>
          <h3>Best For</h3>
          <p>Photos + Walk</p>
        </div>
        <div>
          <h3>Transport</h3>
          <p>Walk + U-Bahn</p>
        </div>
      </section>

      <section id="guide" className="container">
        <h2>📍 Stop-by-Stop Guide</h2>
        <div className="gold-line"></div>

        {places.map((p) => (
          <div key={p.id}>
            <article className="place-card">
              <div className="place-header">
                <div className="number">{p.id}</div>

                <div className="title-area">
                  <h3>{p.title}</h3>
                  <p>{p.subtitle}</p>
                </div>

                <div className="badges">
                  <span className="badge green">{p.entry}</span>
                  <span className="badge blue">⏰ {p.time}</span>
                  <span className="badge yellow">⏱ {p.duration}</span>
                </div>
              </div>

              <div className="place-body">
                <div className="image-box">
                  <img src={p.image} alt={p.title} />
                  <span>{p.title}</span>
                </div>

                <div className="details">
                  <div className="info-row">
                    <b>📍 Maps</b>
                    <a href={p.maps} target="_blank">Open in Google Maps →</a>
                  </div>

                  <div className="info-row">
                    <b>🕘 Hours</b>
                    <p>{p.hours}</p>
                  </div>

                  <div className="info-row">
                    <b>💰 Entry</b>
                    <p>{p.entry}</p>
                  </div>

                  <p className="description">{p.text}</p>

                  <div className="tip">💡 Tip: {p.tip}</div>
                </div>
              </div>
            </article>

            {p.id !== places.length && (
              <div className="walk-box">
                <p>🚶 {p.walk}</p>
                <span>📏 {p.distance}</span>
              </div>
            )}
          </div>
        ))}
      </section>

      <section id="route" className="container">
        <h2>🗺️ Full Route at a Glance</h2>
        <div className="gold-line"></div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Place</th>
                <th>Arrive</th>
                <th>Duration</th>
                <th>Entry</th>
                <th>Getting There</th>
              </tr>
            </thead>
            <tbody>
              {places.map((p) => (
                <tr key={p.id}>
                  <td><span className="table-no">{p.id}</span></td>
                  <td>{p.title.split("—")[0]}</td>
                  <td>{p.time}</td>
                  <td>{p.duration}</td>
                  <td><span className="badge green">{p.entry}</span></td>
                  <td>{p.distance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container">
        <h2>📸 The Places You’ll Visit</h2>
        <div className="gold-line"></div>

        <div className="gallery">
          {places.slice(0, 6).map((p, index) => (
            <div className={index === 0 ? "photo big" : "photo"} key={p.id}>
              <img src={p.image} alt={p.title} />
              <span>{p.title}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;