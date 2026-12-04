const COOKIE_NAME = "ft_todo_list";

function getTodosFromCookie() {
	const cookies = document.cookie ? document.cookie.split("; ") : [];
	for (const item of cookies) {
		const eqIdx = item.indexOf("=");
		if (eqIdx === -1) continue;
		const key = item.slice(0, eqIdx);
		if (key === COOKIE_NAME) {
			const rawValue = item.slice(eqIdx + 1);
			try {
				const parsed = JSON.parse(decodeURIComponent(rawValue));
				return Array.isArray(parsed) ? parsed : [];
			} catch {
				return [];
			}
		}
	}
	return [];
}

function saveTodosToCookie() {
	const listContainer = document.getElementById("ft_list");
	const todos = Array.from(listContainer.children).map((el) => el.textContent);
	const encoded = encodeURIComponent(JSON.stringify(todos));
	// ตั้งอายุ cookie เช่น 30 วัน และกำหนด path=/
	const maxAge = 60 * 60 * 24 * 30;
	document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${maxAge}; path=/; SameSite=Lax`;
}

function createTodoElement(text) {
	const todoDiv = document.createElement("div");
	todoDiv.textContent = text;

	todoDiv.addEventListener("click", () => {
		const shouldRemove = window.confirm("Do you want to remove this to-do item?");
		if (shouldRemove) {
			todoDiv.remove();
			saveTodosToCookie();
		}
	});

	return todoDiv;
}

function addTodoToTop(text) {
	const listContainer = document.getElementById("ft_list");
	const todoDiv = createTodoElement(text);
	listContainer.prepend(todoDiv);
}

function initTodos() {
	const savedTodos = getTodosFromCookie();
	// savedTodos เก็บลำดับจากบนลงล่างอยู่แล้ว จึง append ตามลำดับเดิมได้เลย
	for (const text of savedTodos) {
		const listContainer = document.getElementById("ft_list");
		listContainer.appendChild(createTodoElement(text));
	}
}

document.getElementById("new_btn").addEventListener("click", () => {
	const input = window.prompt("Enter a new TO DO:");
	if (input !== null && input.trim() !== "") {
		addTodoToTop(input.trim());
		saveTodosToCookie();
	}
});

document.addEventListener("DOMContentLoaded", initTodos);
