// Function to show the second page (when user clicks "Let's Get Started")
function showSecondPage() {
  const header = document.querySelector('header');
  const secondPage = document.getElementById('secondPage');
  
  // Hide header with fade-out effect
  header.classList.add('fade-out');
  
  // After fade-out finishes (1 second), show second page
  setTimeout(() => {
    header.style.display = 'none';
    secondPage.style.display = 'flex';
    secondPage.classList.add('fade-in');
  }, 1000);
}

// Function to show the third page (when user clicks "Ok")
function showThirdPage() {
  const secondPage = document.getElementById('secondPage');
  const thirdPage = document.getElementById('thirdPage');
  
  // Hide second page
  secondPage.style.display = 'none';
  
  // Show third page
  thirdPage.style.display = 'flex';
  thirdPage.classList.add('fade-in');
}

// Function to show difficulty page (when user clicks "Next")
function showDifficultyPage() {
  const thirdPage = document.getElementById('thirdPage');
  const difficultyPage = document.getElementById('difficultyPage');
  
  // Hide third page
  thirdPage.style.display = 'none';
  
  // Show difficulty page
  difficultyPage.style.display = 'flex';
  difficultyPage.classList.add('fade-in');
}

// Function to handle difficulty submission
function submitDifficulty() {
  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;
  const difficulty = document.getElementById('difficulty').value;
  
  // You can do something with this data here
  console.log('Name:', name, 'Age:', age, 'Difficulty:', difficulty);
  showProjectsPage();
}

// ========== PROJECTS PAGE FUNCTIONALITY ==========

// Array of projects (NO image property needed - will be generated automatically)
const allProjects = [
    { 
        title: "Build a Calculator", 
        description: "Create a simple calculator app with basic math operations", 
        difficulty: "Beginner"
    },
    { 
        title: "Todo List App", 
        description: "Build a to-do list where users can add, delete, and mark tasks complete", 
        difficulty: "Beginner"
    },
    { 
        title: "Weather App", 
        description: "Create an app that fetches weather data and displays it beautifully", 
        difficulty: "Intermediate"
    },
    { 
        title: "Rock Paper Scissors", 
        description: "Build a game where users can play against the computer", 
        difficulty: "Beginner"
    },
    { 
        title: "Password Generator", 
        description: "Create a tool that generates random secure passwords", 
        difficulty: "Beginner"
    },
    { 
        title: "Quiz Game", 
        description: "Build an interactive quiz with questions and scoring", 
        difficulty: "Intermediate"
    },
    { 
        title: "Expense Tracker", 
        description: "Create an app to track daily expenses and show statistics", 
        difficulty: "Intermediate"
    },
    { 
        title: "Memory Game", 
        description: "Build a game where users match pairs of cards", 
        difficulty: "Beginner"
    },
    { 
        title: "Pomodoro Timer", 
        description: "Create a productivity timer app with work and break intervals", 
        difficulty: "Intermediate"
    }
];

// Store selected project
let selectedProject = null;

// Function to shuffle array and pick 3 random projects
function getRandomProjects() {
    let shuffled = allProjects.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
}

// Function to display 3 random projects WITH AUTOMATIC IMAGES FROM PICSUM
function displayRandomProjects() {
    const randomProjects = getRandomProjects();
    
    for (let i = 0; i < 3; i++) {
        document.getElementById(`project${i + 1}-title`).textContent = randomProjects[i].title;
        document.getElementById(`project${i + 1}-desc`).textContent = randomProjects[i].description;
        
        // Generate random image using Picsum (more reliable)
        const randomId = Math.floor(Math.random() * 1000);
        const randomImageUrl = `https://picsum.photos/500/300?random=${randomId}`;
        document.getElementById(`project${i + 1}-image`).src = randomImageUrl;
        
        // Store image URL in project object for later use
        randomProjects[i].imageUrl = randomImageUrl;
        randomProjects[i].id = i + 1;
    }
    
    // Store for later use
    window.currentProjects = randomProjects;
}

// Function to show projects page
function showProjectsPage() {
    const difficultyPage = document.getElementById('difficultyPage');
    const projectsPage = document.getElementById('projectsPage');
    
    difficultyPage.style.display = 'none';
    projectsPage.style.display = 'flex';
    
    // Generate and display random projects
    displayRandomProjects();
}

// Function to handle project selection
function selectProject(projectNumber) {
    selectedProject = window.currentProjects[projectNumber - 1];
    
    // Update details page with selected project info
    document.getElementById('selected-project-title').textContent = selectedProject.title;
    document.getElementById('selected-project-desc').textContent = selectedProject.description;
    document.getElementById('difficulty-level').textContent = selectedProject.difficulty;
    document.getElementById('selected-project-image').src = selectedProject.imageUrl;
    
    // Transition to details page
    const projectsPage = document.getElementById('projectsPage');
    const projectDetailsPage = document.getElementById('projectDetailsPage');
    
    projectsPage.style.display = 'none';
    projectDetailsPage.style.display = 'flex';
}

// Function to go back to projects
function backToProjects() {
    const projectsPage = document.getElementById('projectsPage');
    const projectDetailsPage = document.getElementById('projectDetailsPage');
    
    projectDetailsPage.style.display = 'none';
    projectsPage.style.display = 'flex';
}

// Function to go back to difficulty page
function backToDifficulty() {
    const projectDetailsPage = document.getElementById('projectDetailsPage');
    const difficultyPage = document.getElementById('difficultyPage');
    
    projectDetailsPage.style.display = 'none';
    difficultyPage.style.display = 'flex';
}

// Function to start the project
function startProject() {
    alert('Starting: ' + selectedProject.title);
    // Add your code here to show the actual project content
}

// Function to go back to difficulty page
function backToDifficulty() {
    const projectDetailsPage = document.getElementById('projectDetailsPage');
    const difficultyPage = document.getElementById('difficultyPage');
    
    projectDetailsPage.style.display = 'none';
    difficultyPage.style.display = 'flex';
}