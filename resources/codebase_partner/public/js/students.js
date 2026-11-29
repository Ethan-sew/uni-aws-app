"use strict";

// Use native browser validation and also reject whitespace-only required fields.
document.querySelectorAll("form input[required]").forEach(function (input) {
    function validateRequired() {
        input.setCustomValidity(input.value && !input.value.trim()
            ? "Please enter a value, not just spaces." : "");
    }
    input.addEventListener("input", validateRequired);
    validateRequired();
});

// Filter rendered rows only. Searching never sends a request or changes records.
const search = document.getElementById("student-search");
if (search) {
    const rows = Array.from(document.querySelectorAll("[data-student-row]"));
    const empty = document.getElementById("student-no-results");
    const status = document.getElementById("student-search-status");
    function filterStudents() {
        const query = search.value.trim().toLowerCase();
        let matches = 0;
        rows.forEach(function (row) {
            const matched = Array.from(row.querySelectorAll("[data-search-field]"))
                .some(function (cell) {
                    return cell.textContent.toLowerCase().includes(query);
                });
            row.hidden = !matched;
            if (matched) matches += 1;
        });
        empty.hidden = matches > 0;
        empty.cells[0].textContent = rows.length
            ? "No students match your search." : "No students have been added yet.";
        status.textContent = "Showing " + matches + " of " + rows.length + " students.";
    }
    search.addEventListener("input", filterStudents);
    filterStudents();
}
