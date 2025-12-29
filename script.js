function generateFields() {
    const n = document.getElementById("subjects").value;
    const form = document.getElementById("cgpaForm");

    if (!n || n <= 0) {
        alert("Please enter valid number of subjects");
        return;
    }

    form.innerHTML = "";

    for (let i = 1; i <= n; i++) {
        form.innerHTML += `
            <h4>Subject ${i}</h4>

            <select id="grade${i}">
                <option value="10">O</option>
                <option value="9">A+</option>
                <option value="8">A</option>
                <option value="7">B+</option>
                <option value="6">B</option>
                <option value="5">C</option>
                <option value="0">F</option>
            </select>

            <input type="number" id="credit${i}" min="1" placeholder="Credits">
        `;
    }
}

function calculateCGPA() {
    const n = document.getElementById("subjects").value;
    let totalCredits = 0;
    let totalPoints = 0;

    for (let i = 1; i <= n; i++) {
        const grade = parseFloat(document.getElementById(`grade${i}`).value);
        const credit = parseFloat(document.getElementById(`credit${i}`).value);

        if (!credit || credit <= 0) {
            alert("Please enter valid credits");
            return;
        }

        totalCredits += credit;
        totalPoints += grade * credit;
    }

    const cgpa = (totalPoints / totalCredits).toFixed(2);
    document.getElementById("result").innerText = `Your CGPA is ${cgpa}`;
}
