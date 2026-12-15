import { useState } from "react";
import NoteForm from "./NoteForm";
const Home = ({ notes, setNotes }) => {
	// const [notes, setNotes] = useState([]);
	return <NoteForm notes={notes} setNotes={setNotes} />;
};

export default Home;
