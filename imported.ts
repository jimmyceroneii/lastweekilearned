import * as pulumi from "@pulumi/pulumi";
import * as cloudflare from "@pulumi/cloudflare";

const a_ghost = new cloudflare.DnsRecord("a-ghost", {
    comment: "setup for ghost alternative",
    content: "143.244.223.207",
    name: "ghost.lastweekilearned.com",
    proxied: true,
    ttl: 1,
    type: "A",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const a_root = new cloudflare.DnsRecord("a-root", {
    comment: "Moving over to digital ocean",
    content: "143.244.223.207",
    name: "lastweekilearned.com",
    proxied: true,
    ttl: 1,
    type: "A",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const a_www_ghost = new cloudflare.DnsRecord("a-www-ghost", {
    content: "143.244.223.207",
    name: "www.ghost.lastweekilearned.com",
    proxied: true,
    ttl: 1,
    type: "A",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const a_www = new cloudflare.DnsRecord("a-www", {
    comment: "moving over to digital ocean",
    content: "143.244.223.207",
    name: "www.lastweekilearned.com",
    proxied: true,
    ttl: 1,
    type: "A",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const aaaa_root = new cloudflare.DnsRecord("aaaa-root", {
    content: "2604:a880:800:14::40d1:e000",
    name: "lastweekilearned.com",
    proxied: true,
    ttl: 1,
    type: "AAAA",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const aaaa_www = new cloudflare.DnsRecord("aaaa-www", {
    content: "2604:a880:800:14::40d1:e000",
    name: "www.lastweekilearned.com",
    proxied: true,
    ttl: 1,
    type: "AAAA",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const cname_email = new cloudflare.DnsRecord("cname-email", {
    content: "mailgun.org",
    name: "email.lastweekilearned.com",
    ttl: 3600,
    type: "CNAME",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const mx_google = new cloudflare.DnsRecord("mx-google", {
    content: "smtp.google.com",
    name: "lastweekilearned.com",
    priority: 10,
    ttl: 300,
    type: "MX",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const txt_dmarc = new cloudflare.DnsRecord("txt-dmarc", {
    content: "\"v=DMARC1; p=none; pct=100; fo=1; ri=3600; rua=mailto:9bd92329cd494ecfa9a5dfed07f61e7b@dmarc-reports.cloudflare.net,mailto:f12a102f@dmarc.mailgun.org,mailto:1fee1399@inbox.ondmarc.com; ruf=mailto:f12a102f@dmarc.mailgun.org,mailto:1fee1399@inbox.ondmarc.com\" \";\"",
    name: "_dmarc.lastweekilearned.com",
    ttl: 1,
    type: "TXT",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const txt_dkim_google = new cloudflare.DnsRecord("txt-dkim-google", {
    content: "\"v=DKIM1;k=rsa;p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAl30gZHpOE0C6WMtExUivgaxLUtg/If4jkXQbT+Wh536OvC4QMug3scOrcca85/babz2FDcBcoD7E+iPSaUhhI8hsAq8Vpbj4mHmOpZ2Rdz8vtarl205yizIASPAcsOSrKZ01b4EDVNW1vspQu5cD9qeESZ2rt7ieblJA7QhG0DIaFZ57HmyNnedQKQocQmeoePU\" \"WUGDK0zQ4szJQ4Ey/MdiruWQpzmWKhz7CVNkOFTjhEBn3ZxaE0C94Z5X9Ad8PtQC9mMZAoYt1gqV4Tyho9L9D7I2224LpTcmDizVBnvfdZgZDP4j+nzin4AmNOJRdpnLvATnG0JR5viJ7dR1nHQIDAQAB\"",
    name: "google._domainkey.lastweekilearned.com",
    ttl: 3600,
    type: "TXT",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const txt_spf = new cloudflare.DnsRecord("txt-spf", {
    content: "\"v=spf1 include:mailgun.org include:_spf.google.com ~all\"",
    name: "lastweekilearned.com",
    ttl: 3600,
    type: "TXT",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const txt_gsv_1 = new cloudflare.DnsRecord("txt-gsv-1", {
    content: "\"google-site-verification=RoHNLOSXb0vOiHuR0CYLtL2slBuBJ2iGLxIA1E3OpXI\"",
    name: "lastweekilearned.com",
    ttl: 3600,
    type: "TXT",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const txt_gsv_2 = new cloudflare.DnsRecord("txt-gsv-2", {
    content: "\"google-site-verification=re5CUs5HjYF7IbXVWbVUp87bGcBYD2i0lCumZnUN-2Q\"",
    name: "lastweekilearned.com",
    ttl: 3600,
    type: "TXT",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const txt_dkim_pic = new cloudflare.DnsRecord("txt-dkim-pic", {
    content: "\"k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDM2BTVG68Q287nRa0JxFytc1KF5Dzta+cg9O4KF33/k2Sz0cy/zobUAQ7TDDt4S4mY54B1prJ+SndBR3Z5u1YSOdBYLA7VZe9t5n20JFulcwOMWCrpJR7jkd5Rw3gA5aHAWuqVpXNjIIa20UZZcmT/AEfawmm9PYTv9oHZI5nmIwIDAQAB\"",
    name: "pic._domainkey.lastweekilearned.com",
    ttl: 3600,
    type: "TXT",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
const txt_shopify = new cloudflare.DnsRecord("txt-shopify", {
    content: "\"P0FLWXKS\"",
    name: "shopify_verification.lastweekilearned.com",
    ttl: 1,
    type: "TXT",
    zoneId: "2492988521474e5746a08b362564cd24",
}, {
    protect: true,
});
