let taskList = document.getElementById('task-list');
let addTaskButton = document.getElementById('add-task');
let taskInput = document.getElementById('task');

addTaskButton.addEventListener('click', addTask);

function addTask() {
	let task = taskInput.value.trim();
	if (task) {
		let taskListItem = document.createElement('li');
		taskListItem.textContent = task;
		let removeButton = document.createElement('button');
		removeButton.textContent = 'Remove';
		removeButton.className = 'remove-button';
		removeButton.addEventListener('click', removeTask);
		taskListItem.appendChild(removeButton);
		taskList.appendChild(taskListItem);
		taskInput.value = '';
	}
}

taskList.addEventListener('click', toggleTask);

function toggleTask(event) {
	if (event.target.tagName === 'LI') {
		event.target.classList.toggle('completed');
	}
}

function removeTask(event) {
	let taskListItem = event.target.parentNode;
	taskList.removeChild(taskListItem);
}