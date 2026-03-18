class Camera {
  g = [
    {
      taskId: 1,
      editId: "edit_1",
      delId: "del_1",
      title: "哈喽",
      isDone: false,
      editMode: false,
    },
  ];

  constructor() {
    this.a = document.getElementById("title");
    this.b = document.getElementById("todolist");
    this.c = document.getElementById("donelist");
    this.d = document.getElementById("clearAll");
    this.form1 = document.getElementById("form");
    this.s = document.getElementById("todocount");
    this.s1 = document.getElementById("donecount");
    this.render();
    this.bindEvents();
  }

  bindEvents() {
    this.form1.addEventListener("submit", (e) => {
      e.preventDefault();
      this.addTask(false);
    });

    const handleListClick = (e) => {
      const target = e.target;
      const taskId =
        target.dataset.taskId || target.closest("li")?.dataset.taskId;
      if (!taskId) return;
      if (target.type === "checkbox") {
        this.toggleTaskStatus(taskId, target.checked);
      } else if (
        target.tagName === "A" &&
        target.classList.contains("del-btn")
      ) {
        this.deleteTask(taskId);
      } else if (
        target.tagName === "P" &&
        !target.querySelector(".edit-input")
      ) {
        this.enterEditMode(taskId);
      }
    };

    this.b.addEventListener("click", handleListClick);
    this.c.addEventListener("click", handleListClick);
    this.d.addEventListener("click", () => this.clearAllTasks());
    document.addEventListener(
      //给document绑定可以完成输入框失焦
      "blur",
      (e) => {
        if (e.target.classList.contains("edit-input")) {
          const taskId = e.target.dataset.taskId;
          this.saveEdit(taskId, e.target.value);
        }
      },
      true,
    );
  }

  enterEditMode(taskId) {
    const taskIndex = this.g.findIndex((item) => item.taskId == taskId);
    if (taskIndex === -1) return;
    this.g[taskIndex].editMode = true;
    this.render();
    const editInput = document.querySelector(
      `.edit-input[data-task-id="${taskId}"]`,
    );
    if (editInput) {
      editInput.focus();
      editInput.select();
    }
  }

  saveEdit(taskId, newValue) {
    const taskIndex = this.g.findIndex((item) => item.taskId == taskId);
    if (taskIndex === -1 || !newValue.trim()) return;
    this.g[taskIndex].title = newValue.trim();
    this.g[taskIndex].editMode = false;
    this.render();
  }

  toggleTaskStatus(taskId, isDone) {
    const taskIndex = this.g.findIndex((item) => item.taskId == taskId);
    if (taskIndex === -1) return;
    this.g[taskIndex].isDone = isDone;
    this.render();
  }

  deleteTask(taskId) {
    this.g = this.g.filter((item) => item.taskId != taskId);
    this.render();
  }

  clearAllTasks() {
    this.g = [];
    this.render();
  }

  addTask(isDone = false) {
    const inputValue = this.a.value.trim();
    if (!inputValue) {
      alert("请输入待办内容！");
      return;
    }
    const newTaskId = Date.now();
    this.g.push({
      taskId: newTaskId,
      editId: `edit_${newTaskId}`,
      delId: `del_${newTaskId}`,
      title: inputValue,
      isDone: isDone,
      editMode: false,
    });
    this.a.value = "";
    this.render();
  }

  render() {
    let todoHtml = "",
      doneHtml = "";
    const todoCount = this.g.filter((item) => !item.isDone).length;
    const doneCount = this.g.filter((item) => item.isDone).length;

    this.g.forEach((item) => {
      const contentHtml = item.editMode
        ? `<p data-task-id="${item.taskId}"><input type="text" class="edit-input" data-task-id="${item.taskId}" value="${item.title}"></p>`
        : `<p data-task-id="${item.taskId}">${item.title}</p>`;

      const liHtml = `
        <li data-task-id="${item.taskId}">
          <input type="checkbox" class="status-checkbox" data-task-id="${item.taskId}" ${item.isDone ? "checked" : ""}>
          ${contentHtml}
          <a href="javascript:;" class="del-btn" data-task-id="${item.taskId}">-</a>
        </li>
      `;

      if (!item.isDone) {
        todoHtml += liHtml;
      } else {
        doneHtml += liHtml;
      }
    });

    this.b.innerHTML = todoHtml;
    this.c.innerHTML = doneHtml;
    if (this.s) this.s.textContent = todoCount;
    if (this.s1) this.s1.textContent = doneCount;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new Camera();
});
