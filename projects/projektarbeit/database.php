<?php
$hostName = "localhost";
$dbUser = "root";
$dbPassword = "";
$dbName = ""; // databaseName = "cookiebase"

$conn = mysqli_connect($hostName, $dbUser, $dbPassword, $dbName);

if($conn->connect_error){
    echo "Failed to connect to MySQL";
    exit();
}


?>