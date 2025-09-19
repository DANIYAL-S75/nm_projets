// script.js
document.getElementById("commentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const commentText = document.getElementById("commentText").value.trim();

  if (username && commentText) {
    const comment = {
      name: username,
      text: commentText,
      timestamp: new Date().toLocaleString()
    };

    addCommentToDOM(comment);
    saveComment(comment);

    this.reset();
  }
});

function addCommentToDOM(comment) {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${comment.name}</strong> <em>(${comment.timestamp})</em><br>${comment.text}`;
  document.getElementById("commentList").appendChild(li);
}

function saveComment(comment) {
  const comments = JSON.parse(localStorage.getItem("comments") || "[]");
  comments.push(comment);
  localStorage.setItem("comments", JSON.stringify(comments));
}

function loadComments() {
  const comments = JSON.parse(localStorage.getItem("comments") || "[]");
  comments.forEach(addCommentToDOM);
}

window.onload = loadComments;