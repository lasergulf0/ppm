<?php
// send_email.php

// 1. Allow access from your domain (CORS) - Optional if same domain
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");

// 2. Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["message" => "Method Not Allowed"]);
    exit;
}

// 3. Get the JSON input
$data = json_decode(file_get_contents("php://input"));

if (!$data || !isset($data->to) || !isset($data->html)) {
    http_response_code(400);
    echo json_encode(["message" => "Missing required fields (to, html)"]);
    exit;
}

// 4. SMTP Settings (UPDATE THESE WITH YOUR GODADDY DETAILS)
$smtp_host = 'smtpout.secureserver.net'; // GoDaddy standard SMTP
$smtp_port = 465; // or 587 or 80 or 25
$smtp_user = 'customer-service@laser-gulf.com';
$smtp_pass = 'YOUR_EMAIL_PASSWORD_HERE'; // <--- IMPORTANT: User must edit this

// 5. Send Email using PHP mail() or simple headers (Basic approach)
// Note: For reliable SMTP on shared hosting, usually the internal mail() function works 
// if defined correctly in php.ini, OR we use a library like PHPMailer. 
// For "Smooth and Simple" without libraries, we will try standard mail() first, 
// but often GoDaddy requires authenticated SMTP.
//
// Since we can't install PHPMailer easily without Composer, we will assume 
// the server's local mail server is configured or use a simple socket connection 
// if mail() is blocked or goes to spam. 
//
// HOWEVER, mostly on GoDaddy, just using the standard PHP mail() function 
// sends from the local server. Let's try the simplest standard PHP mail() headers.

$to = $data->to;
$subject = $data->subject ?? "PPM Report";
$message = $data->html;

// Headers
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: " . $smtp_user . "\r\n";
$headers .= "Cc: lasergulf.social@gmail.com" . "\r\n";

if(mail($to, $subject, $message, $headers)) {
    http_response_code(200);
    echo json_encode(["message" => "Email sent successfully via PHP mail()"]);
} else {
    http_response_code(500);
    echo json_encode(["message" => "Failed to send email. Check server logs."]);
}
?>
