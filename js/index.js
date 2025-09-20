document.addEventListener("DOMContentLoaded", function() {
		const BOOKS_URL = "http://localhost:3000/books";
		const listUl = document.getElementById("list");
		const showPanel = document.getElementById("show-panel");

		// Fetch books and display titles
		fetch(BOOKS_URL)
			.then(res => res.json())
			.then(books => {
				books.forEach(book => {
					const li = document.createElement("li");
					li.textContent = book.title;
					li.dataset.id = book.id;
					li.addEventListener("click", () => {
						showBookDetails(book.id);
					});
					listUl.appendChild(li);
				});
			});

			function showBookDetails(bookId) {
				fetch(`${BOOKS_URL}/${bookId}`)
					.then(res => res.json())
					.then(book => {
						// Current user
						const currentUser = { id: 1, username: "pouros" };

						showPanel.innerHTML = `
							<h2>${book.title}</h2>
							<img src="${book.img_url}" alt="${book.title}" style="max-width:200px;">
							<p>${book.description}</p>
							<ul id="users-list">
								${book.users.map(user => `<li>${user.username}</li>`).join("")}
							</ul>
							<button id="like-btn">${book.users.some(u => u.id === currentUser.id) ? "UNLIKE" : "LIKE"}</button>
						`;

						const likeBtn = document.getElementById("like-btn");
						likeBtn.addEventListener("click", function() {
							let updatedUsers;
							if (book.users.some(u => u.id === currentUser.id)) {
								// Unlike: remove user
								updatedUsers = book.users.filter(u => u.id !== currentUser.id);
							} else {
								// Like: add user
								updatedUsers = [...book.users, currentUser];
							}

							fetch(`${BOOKS_URL}/${bookId}`, {
								method: "PATCH",
								headers: {
									"Content-Type": "application/json"
								},
								body: JSON.stringify({ users: updatedUsers })
							})
								.then(res => res.json())
								.then(updatedBook => {
									// Re-render details with updated users
									showBookDetails(bookId);
								});
						});
					});
			}
});
