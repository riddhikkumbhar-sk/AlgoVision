<?php
$host = "localhost";
$username = "root";
$password = "";
$dbname = "algovision";

$conn = new mysqli($host, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("❌ Connection failed: " . $conn->connect_error);
}

// Get form data
$email = $_POST['loginEmail'] ?? '';
$pass = $_POST['loginPassword'] ?? '';

// Validate
if (empty($email) || empty($pass)) {
    die("❗ Email and Password are required.");
}

// Lookup user
$stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();

    if (password_verify($pass, $user['password'])) {
        echo "✅ Login successful! Welcome, " . htmlspecialchars($user['username']);
    } else {
        echo "❌ Incorrect password.";
    }
} else {
    echo "❌ No user found with this email.";
}

$stmt->close();
$conn->close();
?>
