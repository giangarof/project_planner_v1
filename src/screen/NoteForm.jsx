import { useState } from "react";
import "../styles/FormNote.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const NoteForm = ({ notes, setNotes }) => {
	// const [id, setId] = useState(0);
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		id: crypto.randomUUID(),
		title: "",
		description: "",
		priority: "Low",
		status: "Not started",
	});

	// // Alternative of using formData
	// const [title, setTitle] = useState("");
	// const [description, setDescription] = useState("");
	// const [priority, setPriority] = useState("low");
	// const [status, setStatus] = useState("Not started");
	// onChange={(e) => setTitle(e.target.value)}

	// handles the change of the form data
	const handleChange = (e) => {
		// console.log(e.target.name);
		// console.log(e.target.value);
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		// console.log("submitted", formData);

		setNotes((prev) => [
			{
				formData: {
					...formData,
					id: crypto.randomUUID(),
				},
			},
			...prev,
		]);

		// reset form
		setFormData({
			id: crypto.randomUUID(),
			title: "",
			description: "",
			priority: "Low",
			status: "Not started",
		});
		toast.success("Note created successfully!");
		void navigate("/notes");
	};

	return (
		<div className="form-page">
			<div className="form-card">
				<div className="form-header">
					<span className="form-subtitle">CREATE SOMETHING NEW</span>
					<h1>Project planner</h1>
					<p>Start planning future projects</p>
				</div>

				<form onSubmit={handleSubmit}>
					{/* Title */}
					<div className="mb-4">
						<label htmlFor="title" className="form-label">
							Project title
						</label>

						<input
							name="title"
							type="text"
							className="form-control"
							id="title"
							placeholder="Enter your title"
							value={formData.title}
							onChange={handleChange}
							required
						/>
					</div>

					{/* Description */}
					<div className="mb-4">
						<label htmlFor="title" className="form-label">
							Project description
						</label>

						<input
							name="description"
							type="text"
							className="form-control"
							id="description"
							placeholder="What is your project about?"
							value={formData.description}
							onChange={handleChange}
							required
						/>
					</div>

					{/* Priority */}
					<div className="mb-4">
						<label htmlFor="priority" className="form-label">
							Priority
						</label>

						<select
							name="priority"
							className="form-select"
							id="priority"
							value={formData.priority}
							onChange={handleChange}
						>
							<option value="low">Low</option>
							<option value="medium">Medium</option>
							<option value="high">High</option>
						</select>
					</div>

					{/* Status */}
					<div className="mb-4">
						<label htmlFor="status" className="form-label">
							Status
						</label>

						<select
							name="status"
							className="form-select"
							id="status"
							value={formData.status}
							onChange={handleChange}
						>
							<option value="not started">Not started</option>
							<option value="draft">Draft</option>
							<option value="under development">Under development</option>
							<option value="published">Published</option>
						</select>
					</div>

					<button type="submit" className="btn btn-primary submit-btn">
						Publish post
					</button>
				</form>
			</div>
		</div>
	);
};

export default NoteForm;
