let currentUser = null;

function showSection(id) {
	// Only 'login' is public
	const protectedSections = ["students", "books", "profiles", "di", "admin"];

	// Require auth for nav
	if (protectedSections.includes(id) && !currentUser) {
		alert("You must be logged in to access this section!");
		activateSection("login");
		return;
	}
	// Only admin can access admin panel
	if (id === "admin" && currentUser !== "admin") {
		alert("You must be logged in as admin to access the Admin Panel!");
		activateSection("login");
		return;
	}
	activateSection(id);
}

function activateSection(id) {
	document.querySelectorAll("section").forEach((sec) => sec.classList.remove("active"));
	document.getElementById(id).classList.add("active");
	setActiveNav(id);
}

function setActiveNav(id) {
	document.querySelectorAll("nav a").forEach((link) => {
		if (link.dataset.section === id) link.classList.add("active");
		else link.classList.remove("active");
	});
}

function login() {
	const user = document.getElementById("username").value;
	const pass = document.getElementById("password").value;
	const msg = document.getElementById("loginMessage");

	if (user === "admin" && pass === "admin123") {
		currentUser = "admin";
		msg.innerHTML = `<div class="output-status">✓ Welcome Admin! Login successful.</div>`;
		document.getElementById("adminMsg").style.display = "none";
		document.getElementById("adminContent").style.display = "block";
		document.getElementById("logoutBtn").style.display = "inline-block";
		activateSection("students");
	} else if (user === "user" && pass === "user123") {
		currentUser = "user";
		msg.innerHTML = `<div class="output-status">✓ Welcome User! Login successful.</div>`;
		document.getElementById("logoutBtn").style.display = "inline-block";
		activateSection("students");
	} else {
		msg.innerHTML = `<div class="output-error">✗ Invalid credentials! Please try again.</div>`;
	}
}

// Student
const studentList = document.getElementById("studentList");
document.getElementById("studentForm").addEventListener("submit", (e) => {
	e.preventDefault();
	const name = document.getElementById("studentName").value;
	const dept = document.getElementById("studentDept").value;
	studentList.innerHTML += `<tr><td>${name}</td><td>${dept}</td></tr>`;
	e.target.reset();
});

// Book
const bookList = document.getElementById("bookList");
document.getElementById("bookForm").addEventListener("submit", (e) => {
	e.preventDefault();
	const title = document.getElementById("bookTitle").value;
	const author = document.getElementById("bookAuthor").value;
	bookList.innerHTML += `<tr><td>${title}</td><td>${author}</td></tr>`;
	e.target.reset();
});

// Profiles
function switchProfile() {
	const profile = document.getElementById("profileSelect").value;
	const o = document.getElementById("profileOutput");
	o.textContent = `Current Profile: ${profile === "mysql" ? "MySQL Database connected" : "PostgreSQL Database connected"}`;
}

// DI
function switchRepo() {
	const repo = document.getElementById("repoSelect").value;
	const o = document.getElementById("repoOutput");
	o.textContent = `Active Repository: ${repo === "mysqlRepo" ? "MySQL Repository injected into EmployeeService." : "PostgreSQL Repository injected into EmployeeService."}`;
}

// Nav/Logout event binding
document.querySelectorAll("nav a[data-section]").forEach((link) => {
	link.addEventListener("click", function (e) {
		e.preventDefault();
		showSection(link.dataset.section);
	});
});
// Logout
document.getElementById("logoutBtn").addEventListener("click", function (e) {
	e.preventDefault();
	currentUser = null;
	document.getElementById("adminMsg").style.display = "";
	document.getElementById("adminContent").style.display = "none";
	document.getElementById("logoutBtn").style.display = "none";
	document.getElementById("loginMessage").innerHTML = "";
	activateSection("login");
	setActiveNav("");
});
