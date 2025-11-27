const API_BASE = ""; // same origin (http://localhost:5000)

// get query parameter
function getParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/* ---------- NAV ---------- */
function goTo(page) {
  window.location.href = page;
}

/* ---------- LOGIN ---------- */
function initLoginPage() {
  const form = document.getElementById("login-form");
  if (!form) return;

  const errorBox = document.getElementById("login-error");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.textContent = "";

    const email = form.email.value.trim();
    const password = form.password.value.trim();

    if (!email || !password) {
      errorBox.textContent = "Please fill all fields.";
      return;
    }

    try {
      const res = await fetch(API_BASE + "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        errorBox.textContent = "Wrong email or password.";
        return;
      }

      window.location.href = "home.html";
    } catch (err) {
      console.error(err);
      errorBox.textContent = "Server error.";
    }
  });
}

/* ---------- AVAILABLE BOOKS ---------- */
async function loadAvailableBooks() {
  const tbody = document.getElementById("books-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  try {
    const res = await fetch(API_BASE + "/api/books/available");
    const books = await res.json();

    books.forEach((b) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${b._id}</td>
        <td>${b.title}</td>
        <td>${b.author}</td>
        <td>${b.category}</td>
        <td>${b.available ? "Available" : "Not Available"}</td>
        <td>
          <input type="radio" name="selectedBook"
                 value="${b._id}"
                 data-bookname="${b.title}"
                 data-author="${b.author}">
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

function initAvailableBooksPage() {
  const form = document.getElementById("available-form");
  if (!form) return;
  const errorBox = document.getElementById("available-error");

  loadAvailableBooks();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const selected = document.querySelector("input[name='selectedBook']:checked");
    if (!selected) {
      errorBox.textContent = "Please select at least one book.";
      return;
    }
    errorBox.textContent = "";

    const bookId = selected.value;
    const bookName = selected.dataset.bookname;
    const author = selected.dataset.author;

    window.location.href =
      `issue-book.html?bookId=${bookId}&bookName=${encodeURIComponent(bookName)}&author=${encodeURIComponent(author)}`;
  });
}

/* ---------- ISSUE BOOK ---------- */
function initIssueBookPage() {
  const form = document.getElementById("issue-form");
  if (!form) return;
  const errorBox = document.getElementById("issue-error");

  const bookIdInput = document.getElementById("issue-book-id");
  const bookNameInput = document.getElementById("book-name");
  const authorInput = document.getElementById("author-name");
  const issueDateInput = document.getElementById("issue-date");
  const returnDateInput = document.getElementById("return-date");

  const bookId = getParam("bookId");
  const bookName = getParam("bookName");
  const author = getParam("author");
  if (bookId) bookIdInput.value = bookId;
  if (bookName) bookNameInput.value = bookName;
  if (author) authorInput.value = author;

  // today & +15
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];
  issueDateInput.value = todayStr;
  issueDateInput.min = todayStr;

  const max = new Date();
  max.setDate(max.getDate() + 15);
  const maxStr = max.toISOString().split("T")[0];
  returnDateInput.value = maxStr;
  returnDateInput.min = todayStr;
  returnDateInput.max = maxStr;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.textContent = "";

    if (!bookNameInput.value.trim()) {
      errorBox.textContent = "Book name is required.";
      return;
    }

    const ret = returnDateInput.value;
    if (new Date(ret) > new Date(maxStr)) {
      errorBox.textContent = "Return date cannot be more than 15 days from today.";
      return;
    }

    try {
      const res = await fetch(API_BASE + "/api/issues/issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId: bookIdInput.value,
          remarks: document.getElementById("remarks").value
        })
      });
      const data = await res.json();
      if (!res.ok) {
        errorBox.textContent = data.message || "Error issuing book.";
        return;
      }
      alert("Book issued successfully.");
      window.location.href = "home.html";
    } catch (err) {
      console.error(err);
      errorBox.textContent = "Server error.";
    }
  });
}

/* ---------- RETURN BOOK ---------- */
function initReturnBookPage() {
  const form = document.getElementById("return-form");
  if (!form) return;

  const serialInput = document.getElementById("serial-no");
  const bookNameInput = document.getElementById("return-book-name");
  const authorInput = document.getElementById("return-author");
  const issueDateInput = document.getElementById("return-issue-date");
  const returnDateInput = document.getElementById("return-return-date");
  const errorBox = document.getElementById("return-error");

  async function loadIssue() {
    const serial = serialInput.value.trim();
    if (!serial) return;

    try {
      const res = await fetch(API_BASE + "/api/issues/by-serial/" + encodeURIComponent(serial));
      const data = await res.json();
      if (!res.ok) {
        errorBox.textContent = data.message || "Issue not found.";
        return;
      }
      errorBox.textContent = "";

      bookNameInput.value = data.book.title;
      authorInput.value = data.book.author;
      issueDateInput.value = data.issueDate.slice(0, 10);
      const due = data.dueDate.slice(0, 10);
      returnDateInput.value = due;
    } catch (err) {
      console.error(err);
      errorBox.textContent = "Server error.";
    }
  }

  serialInput.addEventListener("blur", loadIssue);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.textContent = "";

    if (!serialInput.value.trim()) {
      errorBox.textContent = "Serial number is mandatory.";
      return;
    }

    try {
      const res = await fetch(API_BASE + "/api/issues/return", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serialNumber: serialInput.value.trim(),
          returnDate: returnDateInput.value
        })
      });
      const data = await res.json();
      if (!res.ok) {
        errorBox.textContent = data.message || "Error returning book.";
        return;
      }

      window.location.href = "pay-fine.html?issueId=" + data._id;
    } catch (err) {
      console.error(err);
      errorBox.textContent = "Server error.";
    }
  });
}

/* ---------- PAY FINE ---------- */
function initPayFinePage() {
  const form = document.getElementById("fine-form");
  if (!form) return;
  const issueId = getParam("issueId");
  const errorBox = document.getElementById("fine-error");
  const successBox = document.getElementById("fine-success");

  const bookNameInput = document.getElementById("fine-book-name");
  const fineAmountInput = document.getElementById("fine-amount");
  const finePaidCheckbox = document.getElementById("fine-paid");

  async function loadFine() {
    if (!issueId) return;
    try {
      const res = await fetch(API_BASE + "/api/issues/" + issueId);
      const data = await res.json();
      if (!res.ok) {
        errorBox.textContent = data.message || "Issue not found.";
        return;
      }
      bookNameInput.value = data.book.title;
      fineAmountInput.value = data.fineAmount;
    } catch (err) {
      console.error(err);
      errorBox.textContent = "Server error.";
    }
  }

  loadFine();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.textContent = "";
    successBox.textContent = "";

    const fine = parseInt(fineAmountInput.value || "0", 10);
    if (fine > 0 && !finePaidCheckbox.checked) {
      errorBox.textContent = "Fine is pending. Tick 'Fine Paid' to complete.";
      return;
    }

    try {
      if (fine > 0) {
        await fetch(API_BASE + "/api/issues/" + issueId + "/pay", {
          method: "POST"
        });
      }
      successBox.textContent = "Transaction completed successfully.";
    } catch (err) {
      console.error(err);
      errorBox.textContent = "Server error.";
    }
  });
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initLoginPage();
  initAvailableBooksPage();
  initIssueBookPage();
  initReturnBookPage();
  initPayFinePage();
});
