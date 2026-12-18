let userRole = "admin";
let accessLevel;

if (userRole === "admin") {
    accessLevel = "Full access granted";
} else if (userRole === "manager") {
    accessLevel = "Limited access granted";
} else {
    accessLevel = "No access granted";
}

console.log("Access Level:", accessLevel);

let isLoggedIn = true;
let userMessage;

if (isLoggedIn) {
    if (userRole === "admin") {
        userMessage = "Welcome, Admin!";
    } else {
        userMessage = "Welcome, User!";
    }
} else {
    userMessage = "Please log in to access the system.";
}

console.log("User Message:", userMessage);

let userType = "subscriber";
let userCategory;

switch (userType) {
    case "admin":
        userCategory = "Administrator";
        break;
    case "manager":
        userCategory = "Manager";
        break;
    case "subscriber":
        userCategory = "Subscriber";
        break;
    default:
        userCategory = "Unknown";
}

console.log("User Category:", userCategory);

let isAuthenticated = true;
let authenticationStatus = isAuthenticated ? "Authenticated" : "Not authenticated";

console.log("Authentication Status:", authenticationStatus);

let personRole = "Enrolled Member"; // Можливі значення: "Employee", "Enrolled Member", "Subscriber", "Non-Subscriber"
let dietaryAccessMessage;

switch (personRole) {
    case "Employee":
        dietaryAccessMessage = "You are authorized to have access to Dietary Services.";
        break;
    case "Enrolled Member":
        dietaryAccessMessage = "You are authorized to have access to Dietary Services and one-on-one interaction with a dietician.";
        break;
    case "Subscriber":
        dietaryAccessMessage = "You are authorized to have partial access to facilitate Dietary Services only.";
        break;
    case "Non-Subscriber":
        dietaryAccessMessage = "You need to enroll or at least subscribe first to avail this facility.";
        break;
    default:
        dietaryAccessMessage = "Unknown role. Please enroll or subscribe to access Dietary Services.";
}

console.log("Dietary Services Access:", dietaryAccessMessage);