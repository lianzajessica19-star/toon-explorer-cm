import { useState, useEffect } from "react";
import axios from "axios";
import Greetings from "../../Components/Greetings";
import Cards from "../../Components/Cards";

function About() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://bobsburgers-api.herokuapp.com/characters/?limit=20"
      );
      const list = res.data || [];
      const formatted = list.slice(0, 20).map((char, idx) => ({
        id: char.id ?? idx + 1,
        name: char.name,
        image: char.image,
        info: char.occupation || char.gender || "Citizen",
      }));
      setData(formatted);
    } catch (error) {
      console.error("Error fetching Bob's Burgers characters:", error);
      setData([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Belcher Family & Friends — Bob's Burgers</h1>
      <Greetings
        pageTitle="About"
        greetingFrom="Ocean Avenue"
        defaultInput="bob_belcher"
        defaultEmail="bobsburgers@example.edu.ph"
      />
      <Cards itemsData={data} label="Bob's Burgers characters" />
    </>
  );
}

export default About;