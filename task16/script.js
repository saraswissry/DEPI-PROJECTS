document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const studentName = document.getElementById('studentName').value.trim();
    const studentGrade = document.getElementById('studentGrade').value;
    const tableBody = document.querySelector('#studentTable tbody');

    if (studentName === '' || isNameInTable(studentName)) {
        alert('Student name cannot be empty or repeated.');
        return;
    }

    if (studentGrade < 0 || studentGrade > 100) {
        alert('Student grade must be between 0 and 100.');
        return;
    }

    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${capitalizeFirstLetter(studentName)}</td>
        <td>${studentGrade}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;
    tableBody.appendChild(row);

    row.querySelector('.delete-btn').addEventListener('click', function() {
        row.remove();
    });

    // Clear the form
    document.getElementById('studentForm').reset();
});

document.getElementById('sort').addEventListener('change', sortTable);
document.getElementById('filter').addEventListener('change', filterTable);

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function isNameInTable(name) {
    const rows = document.querySelectorAll('#studentTable tbody tr');
    return Array.from(rows).some(row => row.cells[0].innerText.toLowerCase() === name.toLowerCase());
}

function sortTable() {
    const table = document.getElementById('studentTable');
    const rows = Array.from(table.rows).slice(1);
    const sortBy = document.getElementById('sort').value;

    rows.sort((a, b) => {
        if (sortBy === 'name') {
            return a.cells[0].innerText.localeCompare(b.cells[0].innerText);
        } else if (sortBy === 'grade') {
            return parseInt(b.cells[1].innerText) - parseInt(a.cells[1].innerText);
        }
    });

    rows.forEach(row => table.appendChild(row));
}

function filterTable() {
    const filterBy = document.getElementById('filter').value;
    const rows = document.querySelectorAll('#studentTable tbody tr');

    rows.forEach(row => {
        const grade = parseInt(row.cells[1].innerText);
        if (filterBy === 'passed' && grade < 60) {
            row.style.display = 'none';
        } else if (filterBy === 'failed' && grade >= 60) {
            row.style.display = 'none';
        } else {
            row.style.display = '';
        }
    });
}
