
<?php

header("Content-Type: application/json");

$city = $_GET['city'] ?? 'dhaka';
$apiKey = "83323abf57eff7a99847f1d70828315c";

$url = "https://api.openweathermap.org/data/2.5/forecast?q="
     . urlencode($city)
     . "&appid=$apiKey&units=metric";

$response = @file_get_contents($url);

if ($response === false) {
    echo json_encode([
        "cod" => "500",
        "message" => "API request failed"
    ]);
    exit;
}

echo $response;
?>