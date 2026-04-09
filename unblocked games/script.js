// Dynamic Greeting
const greeting = document.getElementById('greeting');
const hour = new Date().getHours();
if (hour < 12) greeting.textContent = "Good Morning";
else if (hour < 18) greeting.textContent = "Good Afternoon";
else greeting.textContent = "Good Evening";

// Search Functionality
const searchBar = document.getElementById('searchBar');
searchBar.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchBar.value;
        if (query.includes('.') && !query.includes(' ')) {
            window.location.href = `https://${query}`;
        } else {
            window.location.href = `https://www.google.com/search?q=${query}`;
        }
    }
});

// App Links
const apps = [
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'Canvas', url: 'https://canvas.instructure.com' },
    { name: 'StackOverflow', url: 'https://stackoverflow.com' },
    { name: 'CodePen', url: 'https://codepen.io' }
];

const grid = document.getElementById('linkGrid');
apps.forEach(app => {
    const card = document.createElement('a');
    card.className = 'card';
    card.href = app.url;
    card.textContent = app.name;
    card.target = "_blank";
    grid.appendChild(card);
});