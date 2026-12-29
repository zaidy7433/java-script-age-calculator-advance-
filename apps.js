var dob = prompt("Enter your Date of Birth (YYYY-MM-DD):");
var birthDate = new Date(dob);
var today = new Date();
if (isNaN(birthDate.getTime()) || birthDate > today) {

    alert("Invalid Date of Birth!");
} else {

    var years = today.getFullYear() - birthDate.getFullYear();

    var months = today.getMonth() - birthDate.getMonth();

    var days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;

        var previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    alert("Your Age: " + years + "\n" + " Months: " + months + "\n" + " Days: " + days);
}
