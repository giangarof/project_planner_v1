import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Layout from "./layout/Layout";
import Home from "./screen/Home";
import Notes from "./screen/Notes";
import NoteById from "./screen/NoteById";

function App() {
	const [notes, setNotes] = useState([]);
	return (
		<BrowserRouter>
			<ToastContainer position="top-right" autoClose={3000} theme="colored" />
			<Routes>
				<Route element={<Layout />}>
					<Route
						path="/"
						element={<Home notes={notes} setNotes={setNotes} />}
					/>
					<Route
						path="/notes"
						element={<Notes noteList={notes} setNotes={setNotes} />}
					/>
					<Route
						path="/notes/:id"
						element={<NoteById noteList={notes} setNotes={setNotes} />}
					/>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
