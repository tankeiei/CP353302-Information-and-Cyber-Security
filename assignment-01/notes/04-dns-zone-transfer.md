# 04 — DNS Enumeration & Zone Transfer (AXFR)

- **Targets:**
  - Public Authorized Test Domain: `zonetransfer.me` (DigiNinja — https://digi.ninja/projects/zonetransferme.php)
  - Local Lab Target: Metasploitable 2 (`192.168.48.128`, port `53/tcp` & `53/udp`)
- **Attacker:** Kali Linux (`192.168.48.129`)
- **TryHackMe References (Verified):**
  - [DNS in Detail](https://tryhackme.com/room/dnsindetail)
  - [Passive Reconnaissance](https://tryhackme.com/room/passiverecon)

---

## Step 1: Querying Basic DNS Records & Name Servers (`dig`)

- **Commands:**
  ```bash
  dig ns zonetransfer.me
  dig mx zonetransfer.me +short
  dig txt zonetransfer.me +short
  ```
- **Screenshot:** ![dig NS, MX, and TXT Records](../screenshots/04-dns-zone-transfer/01-dig-ns-records.png)
- **Output Summary:**
  - **Authoritative Name Servers (`NS`):** `nsztm1.digi.ninja.` and `nsztm2.digi.ninja.` (`status: NOERROR`, query time `16 msec` via UDP port 53).
  - **Mail Exchangers (`MX`):** 7 Google mail records (`0 aspmx.l.google.com.`, `10 alt1/alt2.aspmx.l.google.com.`, `20 aspmx2–5.googlemail.com.`).
  - **Text Records (`TXT`):** `"google-site-verification=tyP28J7JAUHA9fw2sHXMgcCC0I6XBmmoVi04VlMewxA"`.
- **Findings:** Standard DNS lookups identified both authoritative name servers (`nsztm1.digi.ninja`, `nsztm2.digi.ninja`) needed as targets for testing DNS Zone Transfer (`AXFR`), while MX and TXT records disclosed third-party email/verification services.

---

## Step 2: Executing DNS Zone Transfer (`AXFR`) via `dig`

- **Command:** `dig @nsztm2.digi.ninja zonetransfer.me axfr`
- **Screenshot:** ![dig AXFR Full Zone Dump](../screenshots/04-dns-zone-transfer/02-dig-axfr.jpg)
- **Output Summary:**
  - Full zone transfer succeeded in **`192 msec`** over **`TCP` port 53** (`SERVER: 5.196.105.10#53(nsztm2.digi.ninja) (TCP)`).
  - **Leaked Subdomains & Infrastructure (`A`/`CNAME`/`NS`):** `vpn.zonetransfer.me` (`174.36.59.154`), `owa.zonetransfer.me` (`207.46.197.32`), `dc-office.zonetransfer.me` (`143.228.181.132`), `canberra-office.zonetransfer.me` (`202.14.81.230`), `office.zonetransfer.me` (`4.23.39.254`), `internal.zonetransfer.me` (`intns1`/`intns2`), `staging.zonetransfer.me`, `testing.zonetransfer.me`, `alltcpportsopen.firewall.test.zonetransfer.me`.
  - **Leaked Metadata & Reconnaissance Clues (`TXT`/`HINFO`/`LOC`/`SRV`/`RP`):**
    - `contact.zonetransfer.me TXT`: internal staff contact (`Pippa`, phone `+44 123 4567890`, `pippa@zonetransfer.me`) — high social-engineering risk.
    - `HINFO`: `"Casio fx-700G" "Windows XP"` — OS/hardware disclosure.
    - `dr.zonetransfer.me LOC`: GPS coordinates (`53°20'56.558"N 1°38'33.526"W`) — physical facility disclosure.
    - `_sip._tcp` (`SRV` port `5060`) and `CERT` / `DNSKEY` records.
- **Findings:** A single unauthenticated `AXFR` query dumped the entire DNS database of `zonetransfer.me`, exposing hidden subdomains (VPN, OWA, staging, internal NS), employee contact details, OS hints, and physical GPS coordinates.

---

## Step 3: Cross-Checking with `host -l` & `dnsrecon`

- **Commands:**
  ```bash
  host -l zonetransfer.me nsztm2.digi.ninja | head -n 15
  dnsrecon -d zonetransfer.me -t axfr
  ```
- **Screenshots:**
  - ![host -l and dnsrecon AXFR Part 1](../screenshots/04-dns-zone-transfer/03a-host-dnsrecon-axfr.jpg)
  - ![dnsrecon AXFR Part 2](../screenshots/04-dns-zone-transfer/03b-dnsrecon-axfr-complete.jpg)
- **Output Summary:**
  - `host -l` displayed zone records in concise human-readable format (`has address`, `name server`, `domain name pointer`, `has IPv6 address`).
  - `dnsrecon -d zonetransfer.me -t axfr` automatically enumerated `SOA` and `NS` servers (`nsztm1` `81.4.108.41` & `nsztm2` `5.196.105.10`), verified `port 53 TCP Open`, reported **`Zone Transfer was successful!!`**, and additionally resolved `MX` and `CNAME` targets (e.g., `staging.zonetransfer.me`) to their live IPv4/IPv6 addresses.
- **Findings:** `dnsrecon` automates multi-nameserver AXFR testing and enriches CNAME/MX resolution, making it ideal for real-world assessments compared to manually querying one nameserver at a time with `dig` or `host`.

---

## Step 4: DNS Version Fingerprinting (Metasploitable 2) & Secured vs Misconfigured Comparison

- **Commands:**
  ```bash
  dig version.bind chaos txt @192.168.48.128 +short
  dig @ns1.google.com google.com axfr
  ```
- **Screenshot:** ![BIND Version Disclosure and Secured AXFR Refusal](../screenshots/04-dns-zone-transfer/04-dns-bind-version-and-refused.png)
- **Output Summary:**
  - **Metasploitable 2 (`192.168.48.128`):** Returned **`"9.4.2"`** (ISC BIND 9.4.2 — an outdated DNS server version vulnerable to legacy DNS issues such as Kaminsky cache poisoning CVE-2008-1447).
  - **Hardened Control (`ns1.google.com`):** Returned **`; Transfer failed.`** — confirming that properly configured authoritative DNS servers reject unauthorized `AXFR` requests.
- **Findings:** Even without zone transfer enabled, DNS servers can leak exact software versions via `CHAOS TXT version.bind` unless hardened (`version "not disclosed";`). Comparing `zonetransfer.me` against `google.com` clearly contrasts misconfigured vs properly restricted `allow-transfer` policies.

---

## Summary & Key Takeaways

### DNS Enumeration Evidence Matrix

| Technique / Tool | Command | Target | Key Findings | Security Risk |
| :--- | :--- | :--- | :--- | :--- |
| **Basic DNS Query (`dig`)** | `dig ns`, `dig mx +short`, `dig txt +short` | `zonetransfer.me` | Identified `nsztm1.digi.ninja` & `nsztm2.digi.ninja`; Google Mail `MX`; `google-site-verification` `TXT` | Low — normal public DNS metadata |
| **Zone Transfer (`dig axfr`)** | `dig @nsztm2.digi.ninja zonetransfer.me axfr` | `nsztm2.digi.ninja` | Full zone dumped over **TCP/53** in 192 ms: `vpn`, `owa`, `internal`, `staging`, staff phone/email (`TXT`), OS (`HINFO`), GPS (`LOC`) | High — complete internal & external DNS exposure |
| **Automated AXFR (`host`, `dnsrecon`)** | `host -l ...` & `dnsrecon -d zonetransfer.me -t axfr` | `nsztm1` & `nsztm2` | Automatically tested all NS servers, confirmed `Zone Transfer was successful!!`, resolved `CNAME`/`MX` to live IPs | High — rapid automated reconnaissance |
| **BIND Version & Hardened Control** | `dig version.bind chaos txt @192.168.48.128` & `dig @ns1.google.com google.com axfr` | Metasploitable 2 / `google.com` | Metasploitable 2 leaked **ISC BIND `9.4.2`**; `google.com` returned **`; Transfer failed.`** | Medium (version leak on lab VM) / Safe baseline (`google.com`) |

### Defensive Remediation Recommendations
1. **Restrict Zone Transfers (`allow-transfer`):** In BIND (`named.conf`), explicitly whitelist only authorized Secondary DNS server IPs (`allow-transfer { <secondary-ip>; };` or `allow-transfer { none; };` if unused) and authenticate transfers with **TSIG** keys.
2. **Disable Version Disclosure:** Configure `version "none";` (or suppress `CHAOS` `version.bind` responses) and keep BIND patched to a supported release.
3. **Avoid Sensitive Metadata in Public DNS:** Never store employee phone numbers, internal hostnames, `HINFO`, or physical `LOC` coordinates in public-facing DNS zones; use **Split-Horizon DNS** to separate internal and external zones.
