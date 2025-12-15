function showSection(id){
document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

function addExpense(){
let val = document.getElementById('amount').value;
if(!val) return;
let li = document.createElement('li');
li.textContent = 'R$ ' + val;
document.getElementById('expenseList').appendChild(li);
document.getElementById('amount').value='';
}

function addTask(){
let task = document.getElementById('task').value;
let time = document.getElementById('time').value;
if(!task) return;
let li = document.createElement('li');
li.textContent = task + (time ? ' ⏰ '+time : '');
document.getElementById('taskList').appendChild(li);
document.getElementById('task').value='';
}