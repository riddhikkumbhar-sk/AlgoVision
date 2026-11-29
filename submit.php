<?php
$host = "localhost";
$user = "root";
$password = "";
$dbname = "test_db";

// Connect to DB
$conn = new mysqli($host, $user, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("❌ Connection failed: " . $conn->connect_error);
}

// Get form data
$name = $_POST['name'];
$email = $_POST['email'];

// Insert into DB
$sql = "INSERT INTO users (name, email) VALUES (?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $name, $email);

if ($stmt->execute()) {
    echo "✅ Data saved successfully!";
} else {
    echo "❌ Failed to save data.";
}

$stmt->close();
$conn->close();
?>
