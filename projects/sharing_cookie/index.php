<?php

require_once("database.php");

$sql = "SELECT `counter` FROM cookiecounter LIMIT 1";
$result = $conn->query($sql);
$row = $result->fetch_assoc();

?>


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cookie Counter</title>
    <link href="style.css" rel="stylesheet">
</head>
<body>


    
    <h1>Multiplayer Cookie Clicker</h1>
    <div id="cookie"></div>
    <p id="counterDisplay">Counter: <?php echo $row["counter"];?></p>

    <script src="updateCounter.js"></script>

    <p>Click cookie to see counter changes!</p>

</body>
</html>