function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if (taskInput.value.trim() === "") return;

    let li = document.createElement("li");

    li.innerHTML = `
        <input type="checkbox" onchange="toggleTask(this)">
        ${taskInput.value}
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    taskList.appendChild(li);

    saveTasks();
    updateTaskCount();

    taskInput.value = "";
}

function toggleTask(checkbox) {

    if (checkbox.checked) {
        checkbox.parentElement.style.textDecoration = "line-through";
        checkbox.parentElement.style.opacity = "0.6";
    } else {
        checkbox.parentElement.style.textDecoration = "none";
        checkbox.parentElement.style.opacity = "1";
    }

    saveTasks();
    updateTaskCount();
}

function deleteTask(button) {

    button.parentElement.remove();

    saveTasks();
    updateTaskCount();
}

function saveTasks() {

    let taskList = document.getElementById("taskList");

    localStorage.setItem("dadTasks", taskList.innerHTML);
}

function loadTasks() {

    let savedTasks = localStorage.getItem("dadTasks");

    if (savedTasks) {
        document.getElementById("taskList").innerHTML = savedTasks;
    }

    updateTaskCount();
}

function addPayment() {

    let paymentInput = document.getElementById("paymentInput");
    let paymentList = document.getElementById("paymentList");

    if (paymentInput.value.trim() === "") return;

    let li = document.createElement("li");

    li.innerHTML = `
        ${paymentInput.value}
        <button class="delete-btn" onclick="deletePayment(this)">Delete</button>
    `;

    paymentList.appendChild(li);

    savePayments();

    paymentInput.value = "";
}

function deletePayment(button) {

    button.parentElement.remove();

    savePayments();
}

function savePayments() {

    let paymentList = document.getElementById("paymentList");

    localStorage.setItem("dadPayments", paymentList.innerHTML);
}

function loadPayments() {

    let savedPayments = localStorage.getItem("dadPayments");

    if (savedPayments) {
        document.getElementById("paymentList").innerHTML = savedPayments;
    }
}

function showTip() {

    let tips = [
        "Complete important tasks first.",
        "Drink enough water today.",
        "Take a short walk.",
        "Review tomorrow's work tonight.",
        "Check pending payments regularly.",
        "Keep your day organized."
    ];

    let randomTip = tips[Math.floor(Math.random() * tips.length)];

    document.getElementById("assistantMessage").innerText = randomTip;
}

function updateDateTime() {

    let now = new Date();

    let dateTime = document.getElementById("dateTime");

    if (dateTime) {
        dateTime.innerText = now.toLocaleString();
    }
}

function toggleDarkMode() {

    document.body.classList.toggle("dark");
}

function updateTaskCount() {

    let remaining = document.querySelectorAll(
        "#taskList input[type='checkbox']:not(:checked)"
    ).length;

    let taskCount = document.getElementById("taskCount");

    if (taskCount) {
        taskCount.innerText = "Tasks Remaining: " + remaining;
    }
}

setInterval(updateDateTime, 1000);

updateDateTime();

loadTasks();
loadPayments();
updateTaskCount();   
function saveHealth() {

    let water = document.getElementById("waterInput").value;

    localStorage.setItem("waterIntake", water);

    document.getElementById("healthStatus").innerText =
        "Water Intake Today: " + water + " Glasses";
}

function loadHealth() {

    let water = localStorage.getItem("waterIntake");

    if (water) {

        document.getElementById("healthStatus").innerText =
            "Water Intake Today: " + water + " Glasses";
    }
}

loadHealth(); 
function callHelp() {

    alert(
        "Emergency Contact\n\nDaughter: 6309034538\nDoctor: 9876543211\nAmbulance: 108"
    );

}