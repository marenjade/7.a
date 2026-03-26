import "./App.css";
import Plant from "./PlantTemp";

import marantaImg from "./assets/images/maranta.jpeg";
import hoyaImg from "./assets/images/hoya.jpeg";
import orchidImg from "./assets/images/orchid.jpeg";
import bougainvilleaImg from "./assets/images/pink.jpeg";
import moneyTreeImg from "./assets/images/tree.jpeg";
import pileaImg from "./assets/images/cmp.jpeg";

function App() {
  const plants = [
    {
      name: "Maranta Leuconeura",
      nickname: "Prayer Plant",
      have: true,
      difficulty: "Moderate",
      rarity: "Common",
      image: marantaImg
    },
    {
      name: "Pilea Peperomioides",
      nickname: "Chinese Money Plant",
      have: true,
      difficulty: "Easy",
      rarity: "Common",
      image: pileaImg
    },
    {
      name: "Bougainvillea",
      nickname: "Paper Flower",
      have: false,
      difficulty: "Hard",
      rarity: "Uncommon",
      image: bougainvilleaImg
    },
    {
      name: "Phalaenopsis Orchid",
      nickname: "Moth Orchid",
      have: true,
      difficulty: "Moderate",
      rarity: "Common",
      image: orchidImg
    },
    {
      name: "Pachira Aquatica",
      nickname: "Money Tree",
      have: true,
      difficulty: "Easy",
      rarity: "Common",
      image: moneyTreeImg
    },
    {
      name: "Hoya Obscura",
      nickname: "Wax Plant",
      have: false,
      difficulty: "Moderate",
      rarity: "Rare",
      image: hoyaImg
    }
  ];

  return (
    <div className="container">
      <h1>My Plant Collection 🌿</h1>
      <p className="legend">Green = plants I own | Pink = plants I want</p>

      <div className="plant-grid">
        {plants.map((plant, index) => (
          <Plant
            key={index}
            name={plant.name}
            nickname={plant.nickname}
            have={plant.have}
            difficulty={plant.difficulty}
            rarity={plant.rarity}
            image={plant.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;