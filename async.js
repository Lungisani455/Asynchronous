const studentDatabase = [
  { id: 1, firstName: "Lungi", lastName: "Sani", email: "lungi@gmail.com", course: "Web Dev", age: 29 },
  { id: 2, firstName: "Thabo", lastName: "Mkhize", email: "thabo@gmail.com", course: "Data Science", age: 34 },
  { id: 3, firstName: "Aisha", lastName: "Patel", email: "aisha@gmail.com", course: "AI Danger", age: 23 },
  { id: 4, firstName: "Nomsa", lastName: "Zulu", email: "nomsa@gmail.com", course: "Cybersecurity", age: 25 },
  { id: 5, firstName: "Sipho", lastName: "Dlamini", email: "sipho@gmail.com", course: "Networking", age: 21 }
];

function syncExample() {
  console.log("Step-1 - The function is starting");
  console.log("Step-2 - The Process is in action");
  console.log("Step-3 - The function reached the final stage");
}
syncExample();

function displayStudents() {
  console.log("Fetching student records...");
  setTimeout(() => {
    console.log("Student Records:");
    studentDatabase.forEach(s => {
      console.log(`${s.id}: ${s.firstName} ${s.lastName} - ${s.course} (${s.age} years old)`);
    });
  }, 3000);
}
displayStudents();

