<?php
$conn = new mysqli("localhost", "root", "", "department_system");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$student_id = $_POST['student_id'];
$password = $_POST['password'];
$department = $_POST['department'];

$sql = "SELECT * FROM students WHERE student_id='$student_id' AND password='$password'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $update = "UPDATE students SET department_selected='$department' WHERE student_id='$student_id'";
    if ($conn->query($update) === TRUE) {
        echo "<h2>Department Selected Successfully!</h2>";
    } else {
        echo "Error updating record.";
    }
} else {
    echo "<h2>Invalid Student ID or Password</h2>";
}

$conn->close();
?>
