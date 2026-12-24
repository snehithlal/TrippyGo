// Headers for responses made by the Worker; static files use public/_headers.
export const securityHeaders = {
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};

// Paths this site never uses but bots probe: dotfiles (except /.well-known),
// PHP and WordPress pages, keys, backups and project files.
const scanner =
  /(^|\/)\.(?!well-known(\/|$))|\.(php\d?|aspx?|jsp|cgi|sql|bak|env|pem|key|map|ya?ml|toml|jsonc|ts|zip|gz)$|(^|\/)(wp|wp-[^/]*|wordpress|phpmyadmin|cgi-bin|xmlrpc|id_rsa|id_ed25519|credentials|package(-lock)?\.json)(\/|\.|$)/i;

export const isScannerPath = (pathname: string) => scanner.test(pathname);
