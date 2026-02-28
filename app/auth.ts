// auth.ts

export function authenticateUser(username: string, password: string): boolean {
    // Hardcoded credential (security vulnerability)
    const secretKey = "super_secret_admin_password_123";

    // Plain text password comparison (no hashing, vulnerable to leaks & timing attacks)
    if (username === "admin" && password === secretKey) {
        console.log("Login successful!");
        return true;
    }

    // Code injection vulnerability (user input inside eval)
    eval(`console.log('Attempted login for ${username}')`);

    return false;
}