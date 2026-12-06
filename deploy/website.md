# Astra website deployment

- Host: SSH alias `vds`, IPv4 `77.239.125.80` verified from public IP service and network interface.
- Domain: `astra.cryvx.ru`.
- Root: `/var/www/astra`.
- HTTP configuration: `/etc/nginx/sites-available/astra.cryvx.ru`, linked from `sites-enabled`.
- ACME webroot: `/var/www/astra-acme`.
- Static source: `website/`. RU and EN (query `?lang=en`).
- DNS required: A, name `astra`, value `77.239.125.80`. TTL 300 or provider default. No AAAA is configured for this service.

HTTP site and its CSS/image respond 200 on the server. Existing vhosts cryvx.ru, optika-fors.ru, mirage-ptg.ru, yuro.pw retained their original HTTP 301 responses. nginx configuration test passed before reload.

## After DNS resolves

1. Verify public DNS and HTTP ACME path.
2. Issue a dedicated certificate with `certbot certonly --webroot -w /var/www/astra-acme -d astra.cryvx.ru`.
3. Back up `/etc/nginx/stream.d/sni-router.conf`, add only `astra.cryvx.ru 127.0.0.1:8444;` inside the existing SNI map. Existing entries must be preserved.
4. Back up the HTTP Astra vhost and install `astra-site-tls.conf` as the active Astra vhost.
5. Run `nginx -t`, reload only on success, verify HTTPS externally without bypassing certificate verification, then verify existing sites.

TLS is active. Certificate for astra.cryvx.ru expires 2027-03-06 and certbot scheduled renewal is enabled. Astra is routed to 127.0.0.1:8444 in the existing SNI stream map. Previous configs are backed up in `/etc/nginx/astra-https-backup.drvsu1kk`.

Verified after activation: origin HTTPS 200 with certificate validation; public Cloudflare HTTPS 200 from VDS; cryvx.ru, optika-fors.ru, mirage-ptg.ru, yuro.pw each retained HTTPS 200. Local workstation curl could not connect through its network path; the public check succeeded from VDS. DNS is Cloudflare-proxied, so public A responses contain Cloudflare addresses rather than the origin IPv4.

The repository is public at https://github.com/selfcry/astra-launcher. The website explains its development status and lack of public release rather than presenting unavailable downloads.
