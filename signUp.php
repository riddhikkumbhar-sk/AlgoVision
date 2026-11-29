<?php
$host = "localhost";
$username = "root";
$password = "";
$dbname = "algovision";

$conn = new mysqli($host, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$user = $_POST['signupUsername'] ?? '';
$email = $_POST['signupEmail'] ?? '';
$pass = $_POST['signupPassword'] ?? '';
$confirm = $_POST['signupConfirmPassword'] ?? '';

if ($pass !== $confirm) {
    die("❌ Passwords do not match.");
}

$hashed = password_hash($pass, PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $user, $email, $hashed);

if ($stmt->execute()) {
    echo "✅ Signup successful. You can now log in.";
} else {
    echo "❌ Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>


