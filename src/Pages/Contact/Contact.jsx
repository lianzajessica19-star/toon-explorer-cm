import { useState, useEffect } from "react";
import axios from "axios";
import Greetings from "../../Components/Greetings";
import Cards from "../../Components/Cards";

function Contact() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://rickandmortyapi.com/api/character?page=1"
      );
      const list = (res.data.results || []).filter(
        (char) => !char.name?.toLowerCase().includes("antenna rick")
      );
      const formatted = list.slice(0, 20).map((char) => ({
        id: char.id,
        name: char.name,
        image: char.image,
        info: `${char.species} • ${char.status}`,
      }));
      setData(formatted);
    } catch (error) {
      console.error("Error fetching Rick and Morty characters:", error);
      setData([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Contact — Rick and Morty</h1>
      <Greetings
        pageTitle="Contact"
        greetingFrom="Citadel of Ricks"
        defaultInput="rick_c137"
        defaultEmail="rick.c137@example.edu.ph"
      />
      <Cards itemsData={data} label="Rick and Morty characters" />
    </>
  );
}

export default Contact;