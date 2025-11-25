// Password hashing and verification functions
function hashPassword(password) {
    // Using a more reliable hash function
    let hash = 0;
    if (password.length === 0) return hash;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = Math.abs(hash & hash); // Convert to 32-bit integer and ensure positive
    }
    return hash.toString();
}

