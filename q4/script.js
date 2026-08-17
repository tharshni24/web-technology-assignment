function calculateGrade() {

    // Variables and Data Types
    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let m4 = Number(document.getElementById("m4").value);
    let m5 = Number(document.getElementById("m5").value);

    // Operators
    let total = m1 + m2 + m3 + m4 + m5;
    let average = total / 5;

    let grade;
    let status;

    // Selection
    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    if (average >= 50) {
        status = "Pass";
    } else {
        status = "Fail";
    }

    // Display Result
    document.getElementById("result").innerHTML =
        "Total Marks: " + total + " / 500<br>" +
        "Average: " + average.toFixed(2) + "<br>" +
        "Grade: " + grade + "<br>" +
        "Status: " + status;
}