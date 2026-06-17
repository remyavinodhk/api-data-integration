const API_URL = "https://jsonplaceholder.typicode.com/posts";

const loadBtn = document.getElementById("load-btn");
const clearBtn = document.getElementById("clear-btn");
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const postsContainer = document.getElementById("posts-container");
const searchInput = document.getElementById("search");

let allPosts = [];

// Fetch posts
async function fetchPosts() {
  try {
    showLoading(true);
    showError("");

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const data = await response.json();
    allPosts = data;

    displayPosts(allPosts);
  } catch (err) {
    showError(err.message);
  } finally {
    showLoading(false);
  }
}

// Display posts
function displayPosts(posts) {
  postsContainer.innerHTML = "";

  posts.forEach(post => {
    const card = document.createElement("div");
    card.classList.add("post-card");

    card.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
      <span class="post-id">Post #${post.id}</span>
    `;

    postsContainer.appendChild(card);
  });
}

// Loading state
function showLoading(isLoading) {
  loadingEl.style.display = isLoading ? "block" : "none";
}

// Error state
function showError(message) {
  errorEl.textContent = message;
  errorEl.style.display = message ? "block" : "none";
}

// Search filter
searchInput.addEventListener("input", (e) => {
  const text = e.target.value.toLowerCase();

  const filtered = allPosts.filter(post =>
    post.title.toLowerCase().includes(text)
  );

  displayPosts(filtered);
});

// Clear posts
clearBtn.addEventListener("click", () => {
  postsContainer.innerHTML = "";
  searchInput.value = "";
  allPosts = [];
});

// Load posts
loadBtn.addEventListener("click", fetchPosts);
  