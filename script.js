let reminders = [];

function addTask() {
    let task = document.getElementById("task").value;
    let time = document.getElementById("time").value;

    if (task === "" || time === "") {
        alert("Enter both task and reminder time!");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        ${task} <span style="font-size:12px;color:#444">(${new Date(time).toLocaleString()})</span>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;
    document.getElementById("taskList").appendChild(li);

    reminders.push({ task, time });

    document.getElementById("task").value = "";
    document.getElementById("time").value = "";
    
}

function deleteTask(btn) {
    btn.parentElement.remove();
}

// check reminder every second
setInterval(() => {
    let now = new Date();
    reminders.forEach((item, index) => {
        if (new Date(item.time) <= now) {
            alert("Reminder: " + item.task);
            reminders.splice(index, 1); // remove after alert
        }
    });
}, 1000);
function toggleTemplates() {
    let templateList = document.getElementById("templateList");
    if (templateList.style.display === "none") {
        templateList.style.display = "grid";
    } else {
        templateList.style.display = "none";
    }
}

function addFromTemplate(taskName, hoursFromNow) {
    let now = new Date();
    now.setHours(now.getHours() + hoursFromNow);
    
    let year = now.getFullYear();
    let month = String(now.getMonth() + 1).padStart(2, '0');
    let day = String(now.getDate()).padStart(2, '0');
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    
    let formattedTime = ${year}-${month}-${day}T${hours}:${minutes};
    
    let li = document.createElement("li");
    li.innerHTML = `
        ${taskName} <span style="font-size:12px;color:#444">(${now.toLocaleString()})</span>
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;
    document.getElementById("taskList").appendChild(li);

    reminders.push({ task: taskName, time: formattedTime, alerted: false });
    
    document.getElementById("templateList").style.display = "none";
}
