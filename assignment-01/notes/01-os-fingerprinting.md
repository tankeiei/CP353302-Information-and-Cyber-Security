# 01 — OS Fingerprinting

- **Target:** Metasploitable 2 (`192.168.48.128`)
- **Attacker:** Kali Linux (`192.168.48.129`)
- **TryHackMe References:**
  - [Active Reconnaissance](https://tryhackme.com/room/activerecon)
  - [Nmap (furthernmap)](https://tryhackme.com/room/furthernmap)

---

## Step 1: TTL Analysis via `ping`

- **Command:** `ping -c 3 192.168.48.128`
- **Screenshot:** ![Ping TTL Result](../screenshots/01-os-fingerprinting/01-ping-ttl.png)
- **Output Summary:**
  - `3 packets transmitted, 3 received, 0% packet loss`
  - `ttl=64` (consistent across all 3 ICMP Echo Replies)
  - Average RTT: `0.392 ms` (confirms local VMware NAT subnet, 0 hops)
- **Findings:** An initial TTL of **64** strongly indicates a **Linux / Unix-like** operating system (compared to ~128 for Windows or ~255 for Cisco/network devices). However, TTL alone cannot identify the exact kernel version or Linux distribution, and can be spoofed/modified via OS configuration.

---

## Step 2: Nmap OS Detection (`-O`)

- **Command:** `sudo nmap -O 192.168.48.128`
- **Screenshot:** ![Nmap OS Detection](../screenshots/01-os-fingerprinting/02-nmap-os-detection.jpg)
- **Output Summary:**
  - **23 open TCP ports** discovered (`21, 22, 23, 25, 53, 80, 111, 139, 445, 512, 513, 514, 1099, 1524, 2049, 2121, 3306, 5432, 5900, 6000, 6667, 8009, 8180`) and **977 closed TCP ports (reset)**.
  - **MAC Address:** `00:0C:29:FA:DD:2A (VMware)` — OUI `00:0C:29` reveals the target is a **VMware virtual machine**.
  - **OS Detection Result:** `No exact OS matches for host` — Nmap output the raw `TCP/IP fingerprint` block (notably `T=40` in hex = `64` decimal, matching the Linux TTL observed in Step 1).
  - **Network Distance:** `1 hop` (same local Layer 2 subnet).
- **Findings:** Strict TCP/IP stack matching (`-O`) did not produce a 100% exact match in Nmap 7.993's signature database (common for older kernels like Linux 2.6 running inside virtualized/NATed environments). This demonstrates why pentesters combine `-O` with `--osscan-guess` (fuzzy matching) and `-sV` / `-A` (service banner & version detection) rather than relying on a single technique.

### Step 2b: Fuzzy OS Guessing (`-O --osscan-guess`)

- **Command:** `sudo nmap -O --osscan-guess 192.168.48.128`
- **Screenshot:** ![Nmap OS Scan Guess](../screenshots/01-os-fingerprinting/02b-nmap-osscan-guess.jpg)
- **Output Summary:**
  - `Running (JUST GUESSING): Linux 2.6.X|2.4.X (97%), Linksys embedded (95%), Extreme Networks ExtremeXOS 15.X|12.X (94%), AXIS embedded (94%)`
  - `OS CPE: cpe:/o:linux:linux_kernel:2.6 ...`
  - `Aggressive OS guesses: Linux 2.6.9 - 2.6.33 (97%), Linux 2.6.22 (97%), Linux 2.6.22 - 2.6.23 (97%)`
- **Findings:** Adding `--osscan-guess` successfully identified the target kernel as **Linux 2.6.9–2.6.33 (97% confidence)** — which accurately encompasses Metasploitable 2's actual **Linux 2.6.24** kernel. Embedded devices (Linksys/AXIS/ExtremeXOS) also appear at 94–95% because they use similar Linux 2.6 kernels internally, showing why TCP/IP fingerprinting identifies the *kernel* rather than the exact Linux *distribution*.

---

## Step 3: Service Version & Aggressive Scan (`-sV` / `-A`)

- **Command:** `sudo nmap -A -p 21,22,80,139,445 192.168.48.128`
- **Screenshot:** ![Nmap Aggressive Scan](../screenshots/01-os-fingerprinting/03-nmap-aggressive.jpg)
- **Output Summary:**
  - **21/tcp (`ftp`):** `vsftpd 2.3.4` — Anonymous FTP login allowed (`FTP code 230`)
  - **22/tcp (`ssh`):** `OpenSSH 4.7p1 Debian 8ubuntu1 (protocol 2.0)` → directly reveals **Ubuntu (Debian-based)**
  - **80/tcp (`http`):** `Apache httpd 2.2.8 ((Ubuntu) DAV/2)`, `http-title: Metasploitable2 - Linux` → confirms **Ubuntu Linux**
  - **139/445 (`netbios-ssn`):** `Samba smbd 3.0.20-Debian (workgroup: WORKGROUP)`
  - **Host Script (`smb-os-discovery`):** `OS: Unix (Samba 3.0.20-Debian)`, `Computer name: metasploitable`, `FQDN: metasploitable.localdomain`, `message_signing: disabled`
  - **Traceroute:** `1 hop` (`0.25 ms` → `192.168.48.128`)
  - **OS Detection Warning:** `Warning: OSScan results may be unreliable because we could not find at least 1 open and 1 closed port` (all 5 specified ports were open).
- **Findings:** Combining `-sV` and `-sC` inside `-A` bypassed the kernel-only limitation of `-O`: application banners from OpenSSH (`Debian 8ubuntu1`), Apache (`(Ubuntu)`), and Samba (`3.0.20-Debian`) definitively pinpointed the OS as **Ubuntu Linux (8.04 LTS / Metasploitable 2)** and revealed the hostname `metasploitable.localdomain`. The OS-scan warning also demonstrated why Nmap requires at least one open and one closed port for reliable TCP/IP stack fingerprinting.

---

## Step 4: Active Recon Tools — `traceroute`, `telnet`, & `nc` (Banner Grabbing)

- **TryHackMe Link:** `activerecon` Tasks 4–6
- **Commands:**
  ```bash
  traceroute 192.168.48.128
  echo "" | nc -nv -w 2 192.168.48.128 22
  echo "" | nc -nv -w 2 192.168.48.128 21
  printf "HEAD / HTTP/1.0\r\n\r\n" | nc -nv -w 2 192.168.48.128 80
  ```
- **Screenshot:** ![Traceroute and Manual Banner Grabbing](../screenshots/01-os-fingerprinting/04-manual-banner-grab.png)
- **Output Summary:**
  - **Traceroute:** Hop 1 `* * *` (virtual/NAT hop not replying to UDP TTL=1 probes), Hop 2 `192.168.48.128` (~6.8 ms).
  - **Port 22 (`ssh`):** `SSH-2.0-OpenSSH_4.7p1 Debian-8ubuntu1`
  - **Port 21 (`ftp`):** `220 (vsFTPd 2.3.4)`
  - **Port 80 (`http`):** `Server: Apache/2.2.8 (Ubuntu) DAV/2` and **`X-Powered-By: PHP/5.2.4-2ubuntu5.10`**
- **Findings:** Lightweight manual banner grabbing with Netcat (`nc`) confirmed **Ubuntu Linux** across multiple services without generating heavy Nmap scan noise, and even uncovered extra application metadata (`PHP/5.2.4-2ubuntu5.10`) not printed in the default `nmap -A` summary.

---

## Step 5: Nmap Scan Types (`-sn`, `-sS`, `-sU`)

- **TryHackMe Link:** `furthernmap` Tasks 5–9
- **Commands:**
  ```bash
  sudo nmap -sn 192.168.48.0/24
  sudo nmap -sS -p 21,22,80 --reason 192.168.48.128
  sudo nmap -sU -p 53,111,137,2049 --reason 192.168.48.128
  ```
- **Screenshot:** ![Nmap Scan Types](../screenshots/01-os-fingerprinting/05-nmap-scan-types.jpg)
- **Output Summary:**
  - **Ping Sweep (`-sn`):** Scanned 256 IPs in `2.94 s`, discovered **5 live hosts** (`192.168.48.1` host adapter, `.2` NAT gateway, `.128` Metasploitable 2, `.254` DHCP server, `.129` Kali Linux).
  - **TCP SYN Scan (`-sS --reason`):** `21/tcp`, `22/tcp`, `80/tcp` all returned **`open`** with reason **`syn-ack ttl 64`** (`0.67 s`, host discovery via `arp-response`).
  - **UDP Scan (`-sU --reason`):** `53/udp` (`domain`), `111/udp` (`rpcbind`), `137/udp` (`netbios-ns`), and `2049/udp` (`nfs`) all returned **`open`** with reason **`udp-response ttl 64`** (`0.70 s`).
- **Findings:** Using `--reason` confirmed the exact protocol mechanics behind each scan type (`arp-response` for local host discovery, `syn-ack` for half-open TCP SYN scans, and `udp-response` for open UDP services) while reinforcing the `ttl 64` Linux signature across both TCP and UDP stacks. The open UDP services (`137` NetBIOS, `111`/`2049` RPC/NFS) also lay the groundwork for SMB and NFS enumeration.

---

## Step 6: NSE Scripts for OS & Banner Discovery

- **TryHackMe Link:** `furthernmap` Tasks 3, 10–12
- **Commands:**
  ```bash
  ls /usr/share/nmap/scripts/ | grep -i "os-discovery"
  nmap -p 21,22,80,139,445 --script banner,smb-os-discovery -oN os_fingerprint_nse.txt 192.168.48.128
  ```
- **Screenshot:** ![NSE OS Discovery and Banner](../screenshots/01-os-fingerprinting/06-nse-os-discovery.jpg)
- **Output Summary:**
  - Script lookup located `smb-os-discovery.nse` inside `/usr/share/nmap/scripts/`.
  - `banner` NSE script captured unsolicited service banners on `21/tcp` (`220 (vsFTPd 2.3.4)`) and `22/tcp` (`SSH-2.0-OpenSSH_4.7p1 Debian-8ubuntu1`), while `80/tcp` returned no banner because HTTP requires an explicit client request (`HEAD`/`GET`).
  - `smb-os-discovery` reported: `OS: Unix (Samba 3.0.20-Debian)`, `Computer name: metasploitable`, `Domain name: localdomain`, `FQDN: metasploitable.localdomain`.
  - Scan results were saved in Nmap normal output format to `os_fingerprint_nse.txt` via `-oN`.
- **Findings:** Targeted NSE scripts extract high-confidence OS and hostname information cleanly without requiring full `-A` noise, and `-oN` preserves reproducible scan evidence for reporting.

---

## Summary & Key Takeaways

### OS Fingerprinting Evidence Matrix (`192.168.48.128`)

| Technique / Tool | Command | Key Indicator Observed | OS / Environment Conclusion |
| :--- | :--- | :--- | :--- |
| **ICMP TTL (`ping`)** | `ping -c 3 192.168.48.128` | `ttl=64`, RTT `0.392 ms` | Linux / Unix-like OS, local subnet |
| **Nmap OS Detection (`-O`)** | `sudo nmap -O 192.168.48.128` | MAC `00:0C:29` (VMware), raw TCP/IP fingerprint (`T=40` = 64), 23 open / 977 closed ports | VMware VM, Linux TCP/IP stack (older kernel missed strict DB match) |
| **Fuzzy OS Guess (`--osscan-guess`)** | `sudo nmap -O --osscan-guess 192.168.48.128` | `Linux 2.6.9 - 2.6.33 (97%)`, `cpe:/o:linux:linux_kernel:2.6` | **Linux Kernel 2.6.x** (actual: 2.6.24) |
| **Aggressive Scan (`-A`)** | `sudo nmap -A -p 21,22,80,139,445 192.168.48.128` | `OpenSSH 4.7p1 Debian 8ubuntu1`, `Apache/2.2.8 (Ubuntu)`, `Metasploitable2 - Linux` | **Ubuntu Linux (8.04 LTS / Metasploitable 2)** |
| **Manual Banner Grab (`nc`)** | `nc -nv -w 2 192.168.48.128 <port>` | `Debian-8ubuntu1`, `Apache/2.2.8 (Ubuntu)`, `PHP/5.2.4-2ubuntu5.10` | Confirms **Ubuntu** + leaks PHP version with minimal traffic |
| **Scan Types (`-sn`, `-sS`, `-sU`)** | `nmap -sn`, `-sS --reason`, `-sU --reason` | 5 hosts up; `syn-ack ttl 64`, `udp-response ttl 64` (ports 53, 111, 137, 2049) | Confirms Linux `ttl 64` across TCP & UDP; identifies SMB/NFS attack surface |
| **NSE Scripts (`--script`)** | `--script banner,smb-os-discovery -oN ...` | `Debian-8ubuntu1`, `Unix (Samba 3.0.20-Debian)`, `FQDN: metasploitable.localdomain` | Confirms OS, Samba stack, and hostname cleanly |

### Key Takeaways
1. **No single technique tells the whole story:** `ping` only hints at the OS family (Linux), `-O` / `--osscan-guess` narrows down the kernel (`Linux 2.6.x`), and service banners / NSE scripts reveal the exact distribution (**Ubuntu 8.04 / Metasploitable 2**) and hostname (`metasploitable.localdomain`).
2. **Nmap `-O` conditions matter:** Strict `-O` needs at least **1 open and 1 closed port** (and `sudo` for raw sockets); when an older or virtualized kernel returns `No exact OS matches for host`, combining `--osscan-guess` with `-sV` / NSE resolves the ambiguity.
3. **Security / Hardening insight:** Default verbose banners (OpenSSH, Apache, PHP `X-Powered-By`, Samba) leak exact OS and package versions — defenders should minimize/disable version disclosure headers (`ServerTokens Prod`, `expose_php = Off`) and restrict unnecessary open services.
