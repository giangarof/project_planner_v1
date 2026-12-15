import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const NoteById = ({ noteList, setNotes }) => {
	const navigate = useNavigate();
	const params = useParams();
	const id = params.id;

	const [formData, setFormData] = useState({
		title: "",
		description: "",
		priority: "Low",
		status: "Not started",
	});

	const current = noteList.find((note) => note.formData.id == id);
	console.log(current);

	useEffect(() => {
		if (current) {
			setFormData(current.formData);
		}
	}, [current]);

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setNotes((prevNotes) =>
			prevNotes.map((note) =>
				note.formData.id === id ? { ...note, formData: { ...formData } } : note,
			),
		);
		void navigate("/notes");
	};

	return (
		<div className="form-page">
			<div className="form-card">
				<div className="form-header">
					<span className="form-subtitle">Update Project</span>
					<h1>Project planner</h1>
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
						Submit Update
					</button>
				</form>
			</div>
		</div>
	);
};

export default NoteById;
