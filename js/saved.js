const dialoguesUl = document.getElementById('dialoguesUl');
const emptyMessage = document.getElementById('emptyMessage');
const clearButton = document.querySelector('.clear-button');

function loadSavedDialogues() {
    dialoguesUl.innerHTML = '';
    const saved = JSON.parse(localStorage.getItem('pirateDialogues')) || [];

    if (saved.length === 0) {
        emptyMessage.textContent = "No dialogues in yer chest yet, matey. Go save some!";
        emptyMessage.style.display = 'block';
        clearButton.style.display = 'none';
    } else {
        emptyMessage.style.display = 'none';
        clearButton.style.display = 'inline-flex';
        saved.forEach(dialogue => {
            const listItem = document.createElement('li');
            listItem.textContent = dialogue;
            dialoguesUl.appendChild(listItem);
        });
    }
}

function clearSavedDialogues() {
    const confirmClear = confirm("Are ye sure ye want to clear yer entire treasure chest, matey? This cannot be undone!");
    if (confirmClear) {
        localStorage.removeItem('pirateDialogues');
        loadSavedDialogues();
        emptyMessage.textContent = "Yer treasure chest be empty now, argggh!";
        emptyMessage.style.color = '#e74c3c';
        emptyMessage.style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadSavedDialogues();
    
    clearButton.addEventListener('click', clearSavedDialogues);
});