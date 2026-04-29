import React, { useState, useEffect } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	const [inputValue, setInputValue] = useState("");
	const [todos, setTodos] = useState([]);
	const username = "fragoz22";
	const apiUrl = "https://playground.4geeks.com/todo";

	const fetchTasks = async () => {
		try {
			const resp = await fetch(`${apiUrl}/users/${username}`);
			if (resp.status === 404) {
				await createUser();
				return;
			}
			const data = await resp.json();
			setTodos(data.todos);
		} catch (error) {
			console.error("Error fetching tasks:", error);
		}
	};

	const createUser = async () => {
		try {
			const resp = await fetch(`${apiUrl}/users/${username}`, {
				method: "POST"
			});
			if (resp.ok) {
				fetchTasks();
			}
		} catch (error) {
			console.error("Error creating user:", error);
		}
	};

	const addTask = async (label) => {
		try {
			const resp = await fetch(`${apiUrl}/todos/${username}`, {
				method: "POST",
				body: JSON.stringify({
					label: label,
					is_done: false
				}),
				headers: {
					"Content-Type": "application/json"
				}
			});
			if (resp.ok) {
				fetchTasks();
			}
		} catch (error) {
			console.error("Error adding task:", error);
		}
	};

	const deleteTask = async (taskId) => {
		try {
			const resp = await fetch(`${apiUrl}/todos/${taskId}`, {
				method: "DELETE"
			});
			if (resp.ok) {
				fetchTasks();
			}
		} catch (error) {
			console.error("Error deleting task:", error);
		}
	};

	const clearAllTasks = async () => {
		try {
			const resp = await fetch(`${apiUrl}/users/${username}`, {
				method: "DELETE"
			});
			if (resp.ok) {
				setTodos([]);
				await createUser();
			}
		} catch (error) {
			console.error("Error clearing tasks:", error);
		}
	};

	useEffect(() => {
		fetchTasks();
	}, []);

	return (
		<div className="container mt-5">
			<h1 className="text-center todos-title">todos</h1>
			<div className="todo-container shadow-sm">
				<ul className="list-group list-group-flush">
					<li className="list-group-item">
						<input
							type="text"
							className="form-control border-0 shadow-none ps-0"
							placeholder="Agrega una tarea pendiente!"
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter" && inputValue.trim() !== "") {
									addTask(inputValue.trim());
									setInputValue("");
								}
							}}
						/>
					</li>
					{todos.length === 0 ? (
						<li className="list-group-item text-muted text-center py-4">
							No hay tareas, añadir tareas
						</li>
					) : (
						todos.map((item) => (
							<li
								key={item.id}
								className="list-group-item d-flex justify-content-between align-items-center todo-item py-3">
								{item.label}
								<span
									className="delete-icon text-danger"
									onClick={() => deleteTask(item.id)}>
									<i className="fa-solid fa-xmark"></i>
								</span>
							</li>
						))
					)}
					<li className="list-group-item footer-text text-muted py-2 d-flex justify-content-between align-items-center">
						<small>
							{todos.length} {todos.length === 1 ? "item" : "items"}{" "}
							left
						</small>
						<button 
							className="btn btn-sm btn-outline-danger"
							onClick={clearAllTasks}>
							Limpiar todas las tareas
						</button>
					</li>
				</ul>
			</div>
		</div>
	);
};

export default Home;