
/**
 * Sorts the table with id equal to "my-table" based on the data available
 * in the specified column.
 */
function sortTable(columnIndex) {

    // Get the table rows and remove the header.
    let table = document.getElementById("my-table");
    let rows = Array.from(table.rows).slice(1);

    // Generate the sorted rows.
    let sortedRows = rows.sort((a, b) => {
        let cellA = a.cells[columnIndex].innerText;             /*kein innerHTML verwenden, da sonst HTML-Tags mit sortiert werden*/
        let cellB = b.cells[columnIndex].innerText;
        return cellA.localeCompare(cellB);
    });

    // Update the table data.
    sortedRows.forEach(row => table.tBodies[0].appendChild(row));

}




function filterTable() {

    // Get the value in the search field.
    let input = document.getElementById('Filtern');
    let filter = input.value.toUpperCase();

    // Get the rows of the table.
    let table = document.getElementById('my-table');
    let rows = table.getElementsByTagName('tr');

    // Iterate over the rows.
    for (let i = 1; i < rows.length; i++) {

        // Get the cell in the iterated row.
        let cells = rows[i].getElementsByTagName('td');
        let match = false;

        // Iterate over the cells. If there is a match in one of the cell, assign true to the dedicated match variable.
        for (let j = 0; j < cells.length; j++) {
            if (cells[j].innerText.toUpperCase().includes(filter)) {
                match = true;
                break;
            }
        }

        // If there is a match, leave the row visible; otherwise, hide the row.
        rows[i].style.display = match ? "" : "none";

    }
}