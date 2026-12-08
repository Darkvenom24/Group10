<?php
/**
 * router.php - Local Offline Router for `php -S 127.0.0.1:8080 router.php`
 * Mirrors Vercel cleanUrls + /laravel rewrite so the whole project works
 * 100% identically offline without internet and immediately reflects live edits.
 */
$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$uriPath = rawurldecode($uriPath);

if ($uriPath === '' || $uriPath === '/') {
    $uriPath = '/index.html';
} elseif ($uriPath === '/laravel' || $uriPath === '/laravel/') {
    $uriPath = '/laravel-hub.html';
} elseif ($uriPath === '/favicon.ico' && !is_file(__DIR__ . '/favicon.ico')) {
    http_response_code(204);
    return true;
}

$docRoot = __DIR__;
$fullPath = realpath($docRoot . $uriPath);

// Support Vercel cleanUrls (e.g. /about -> /about.html, /practical-9-1 -> /practical-9-1.html)
if ($fullPath === false && !pathinfo($uriPath, PATHINFO_EXTENSION)) {
    $htmlCandidate = realpath($docRoot . $uriPath . '.html');
    if ($htmlCandidate !== false) {
        $fullPath = $htmlCandidate;
    }
}

// Security check: keep requests inside workspace root
$rootReal = realpath($docRoot);
if ($fullPath !== false && strncmp($fullPath, $rootReal, strlen($rootReal)) === 0 && is_file($fullPath)) {
    $ext = strtolower(pathinfo($fullPath, PATHINFO_EXTENSION));

    // Let PHP built-in server execute existing .php files cleanly with proper SAPI context
    if ($ext === 'php') {
        return false;
    }

    // Force fresh reload on editable web assets so exam edits appear immediately on F5
    if (in_array($ext, ['html', 'htm', 'js', 'css'], true)) {
        $mime = [
            'html' => 'text/html; charset=UTF-8',
            'htm'  => 'text/html; charset=UTF-8',
            'js'   => 'application/javascript; charset=UTF-8',
            'css'  => 'text/css; charset=UTF-8',
        ][$ext];
        header('Content-Type: ' . $mime);
        if (strpos(basename($fullPath), 'angular') !== 0) {
            header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
            header('Pragma: no-cache');
        }
        readfile($fullPath);
        return true;
    }

    // Serve images/binaries natively via PHP built-in server
    if (str_replace('\\', '/', $fullPath) === str_replace('\\', '/', $docRoot . parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH))) {
        return false;
    }
}

return false;
