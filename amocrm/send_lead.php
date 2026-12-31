<?php
declare(strict_types=1);
/**
 * Estem Dental Clinic - Hardened Lead Endpoint (amoCRM / Telegram / Email)
 * No UTF-8 BOM, strict JSON validation, origin check, honeypot, IP rate limiting.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method Not Allowed']);
    exit;
}

// 1. Origin check
$allowedHosts = ['estem.kz', 'www.estem.kz'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = parse_url($origin, PHP_URL_HOST) ?: '';
    if (!in_array(strtolower($host), $allowedHosts, true)) {
        http_response_code(403);
        echo json_encode(['ok' => false, 'error' => 'Forbidden origin']);
        exit;
    }
}

// 2. Simple file-based IP rate limit (max 5 requests / 60s)
$ip = preg_replace('/[^0-9a-fA-F:.]/', '', $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
$rateFile = sys_get_temp_dir() . '/estem_rl_' . md5($ip) . '.json';
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $decoded = json_decode((string)@file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        $hits = array_values(array_filter($decoded, static fn($t) => is_int($t) && ($now - $t) < 60));
    }
}
if (count($hits) >= 5) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'Too many requests']);
    exit;
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits), LOCK_EX);

// 3. Parse and validate JSON payload
$raw = file_get_contents('php://input');
$data = json_decode((string)$raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON']);
    exit;
}

// Honeypot check
if (!empty($data['website_url'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$phoneRaw = trim((string)($data['phone'] ?? ''));
$phoneDigits = preg_replace('/\D+/', '', $phoneRaw);
if (strlen($phoneDigits) !== 11 || $phoneDigits[0] !== '7') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Invalid phone']);
    exit;
}

$clean = [
    'name'         => mb_substr(strip_tags(trim((string)($data['name'] ?? 'Заявка с сайта'))), 0, 80),
    'phone'        => '+' . $phoneDigits,
    'source'       => mb_substr(strip_tags(trim((string)($data['source'] ?? 'estem.kz'))), 0, 120),
    'service'      => mb_substr(strip_tags(trim((string)($data['service'] ?? 'Консультация'))), 0, 120),
    'quiz_answers' => mb_substr(strip_tags(trim((string)($data['quiz_answers'] ?? ''))), 0, 400),
    'lang'         => mb_substr(strip_tags(trim((string)($data['lang'] ?? 'RU'))), 0, 24),
    'page_url'     => mb_substr(filter_var((string)($data['page_url'] ?? ''), FILTER_SANITIZE_URL), 0, 300),
    'utm_source'   => mb_substr(strip_tags((string)($data['utm_source'] ?? '')), 0, 80),
    'utm_medium'   => mb_substr(strip_tags((string)($data['utm_medium'] ?? '')), 0, 80),
    'utm_campaign' => mb_substr(strip_tags((string)($data['utm_campaign'] ?? '')), 0, 120),
    'utm_term'     => mb_substr(strip_tags((string)($data['utm_term'] ?? '')), 0, 120),
    'utm_content'  => mb_substr(strip_tags((string)($data['utm_content'] ?? '')), 0, 120),
    'gclid'        => mb_substr(strip_tags((string)($data['gclid'] ?? '')), 0, 120),
    'yclid'        => mb_substr(strip_tags((string)($data['yclid'] ?? '')), 0, 120),
    'fbclid'       => mb_substr(strip_tags((string)($data['fbclid'] ?? '')), 0, 120),
    'created_at'   => gmdate('c'),
];

// Optional: load existing amoCRM credentials from private config outside webroot or amocrm/config.php
$configFile = __DIR__ . '/config.php';
if (is_file($configFile)) {
    require $configFile;
}

// Forward to amoCRM webhook if configured via env or config.php
$webhookUrl = getenv('AMOCRM_WEBHOOK_URL') ?: ($AMOCRM_WEBHOOK_URL ?? '');
if ($webhookUrl !== '') {
    $ch = curl_init($webhookUrl);
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 8,
        CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS     => json_encode($clean, JSON_UNESCAPED_UNICODE),
    ]);
    curl_exec($ch);
    curl_close($ch);
}

echo json_encode(['ok' => true]);
