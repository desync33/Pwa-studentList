// Register the service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        console.log('Service Worker registered with scope:', registration.scope);
      })
      .catch((error) => {
        console.error('Service Worker registration failed:', error);
      });
  });
}

// Function to fetch and display students
const displayStudents = async () => {
  const container = document.getElementById('student-list-container');

  try {
    const response = await fetch('/students.json');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const students = await response.json();

    // Clear the loading message
    container.innerHTML = '';

    if (students.length === 0) {
      container.innerHTML = '<p>No students are currently enrolled.</p>';
      return;
    }

    // Create and append a card for each student
    students.forEach(student => {
      const card = document.createElement('div');
      card.className = 'student-card';
      card.innerHTML = `
        <h3>${student.name}</h3>
        <p><strong>ID:</strong> ${student.id}</p>
        <p><strong>Course:</strong> ${student.course}</p>
      `;
      container.appendChild(card);
    });

  } catch (error) {
    console.error('Failed to fetch students:', error);
    container.innerHTML = '<p>Could not load student data. Please try again later.</p>';
  }
};

// Call the function when the page loads
window.addEventListener('load', displayStudents);