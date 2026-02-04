<?php

require_once("database.php");


$conn->query("UPDATE cookiecounter set `counter`= `counter` + 1");

// Counter auslesen
$result = $conn->query("SELECT `counter` FROM cookiecounter");
$row = $result->fetch_assoc();

// Wert ausgeben
echo "Counter: ". $row["counter"];

?>