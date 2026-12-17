import { useState, useEffect } from "react";
import axios from "axios";
import Greetings from "../../Components/Greetings";
import Cards from "../../Components/Cards";

function Home() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://dattebayo-api.onrender.com/characters?page=1&limit=20"
      );
      const list = (res.data.characters || []).filter(
        (char) => !char.name?.toLowerCase().includes("jiraiya")
      );
      const formatted = list.slice(0, 20).map((char, idx) => ({
        id: char.id ?? idx + 1,
        name: char.name,
        image:
          char.images?.[0] ||
          "https://placehold.co/200x200?text=Naruto",
        info: Array.isArray(char.personal?.affiliation)
          ? char.personal.affiliation.slice(0, 2).join(", ")
          : char.personal?.affiliation || char.personal?.sex || "Shinobi",
      }));
      setData(formatted);
    } catch (error) {
      console.error("Error fetching Naruto characters:", error);
      setData([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h2>Hidden Leaf Roster — Naruto</h2>
      <Greetings
        pageTitle="Home"
        greetingFrom="Naruto Universe"
        defaultInput="shinobi_keiko"
        defaultEmail="keiko.shinobi@example.edu.ph"
      />
      <Cards itemsData={data} label="Naruto characters" />
    </>
  );
}

export default Home;