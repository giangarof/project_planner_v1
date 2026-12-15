import "../styles/Notes.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Notes = ({ noteList, setNotes }) => {
	const navigate = useNavigate();

	if (noteList.length === 0) {
		return (
			<div className="empty-notes text-center py-5">
				<div className="empty-icon mb-3">📝</div>
				<h4>No notes yet</h4>
				<p className="text-muted">
					Your notes will appear here once you create one.
				</p>
			</div>
		);
	}

	// Using Filter to setNotes all the notes id's that do not match with the selected id
	const deleteNote = (id) => {
		// e.preventDefault();
		// console.log(id);
		setNotes((prev) => {
			const data = prev.filter((note) => note.formData.id !== id);
			// console.log(data);
			return data;
		});
		toast.success("Note deleted successfully!");
	};

	return (
		<div className="container py-4">
			<div className="mb-4">
				<h2 className="fw-bold">My Upcoming Projects</h2>
				<p className="text-muted">Keep your projects and tasks organized.</p>
			</div>

			<div className="row g-4">
				{noteList.map((x) => (
					<div className="col-12 col-md-6 col-lg-4" key={x.formData.id}>
						<div className="note-card h-100">
							<div className="note-card-header">
								<div className="note-heading">
									<h5 className="note-title mb-2">Title: {x.formData.title}</h5>

									<span
										className={`priority-badge priority-${String(x.formData.priority).toLowerCase()}`}
									>
										{x.formData.priority}
									</span>
								</div>

								<button
									type="button"
									className="delete-note-btn"
									aria-label="Delete note"
									onClick={() => deleteNote(x.formData.id)}
								>
									&times;
								</button>
							</div>

							<p className="note-description">
								Description: {x.formData.description}
							</p>

							<div className="note-footer">
								<span
									className={`status-badge status-${String(x.formData.status).toLowerCase()}`}
								>
									{x.formData.status}
								</span>
								<button
									type="button"
									className="update-note-btn"
									onClick={() => navigate(`/notes/${x.formData.id}`)}
								>
									Update
								</button>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Notes;
