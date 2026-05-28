const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");

function addTask() {

    const task = taskInput.value.trim();

    if (task === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>

        <div class="actions">
          <button class="done-btn">✓</button>
          <button class="delete-btn">♥</button>
        </div>
      `;

    const doneBtn = li.querySelector(".done-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    doneBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    todoList.appendChild(li);

    taskInput.value = "";

}

// Enter key support
taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addTask();
    }

});

// Floating Background Text
const bgAnimation = document.getElementById("bgAnimation");

const words = [
    "STUDY ✨",
    "NOTES 🎀",
    "TODO 💕",
    "CSS 🌸",
    "HTML 💻",
    "JAVASCRIPT ✨",
    "GIRL DEV 👩‍💻",
    "PINK UI 🌷",
    "CUTE APP 💖",
    "FRONTEND 🎨"
];

function createFloatingWord() {

    const span = document.createElement("span");

    span.innerText =
        words[Math.floor(Math.random() * words.length)];

    span.style.left = Math.random() * 100 + "vw";

    span.style.fontSize =
        (Math.random() * 18 + 14) + "px";

    span.style.animationDuration =
        (Math.random() * 10 + 10) + "s";

    bgAnimation.appendChild(span);

    setTimeout(() => {
        span.remove();
    }, 20000);

}

setInterval(createFloatingWord, 700);