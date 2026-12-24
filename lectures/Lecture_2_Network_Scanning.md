# Lecture 2: Network Scanning

- **Course:** CP353 302 — Information and Cyber Security
- **Instructor:** Asst. Prof. Dr. Arfat Ahmad Khan, Department of Computer Science, College of Computing, Khon Kaen University
- **Slides:** [View PDF](./slides/Lecture_2_Scanning.pdf) | [Download PPTX](./slides/Lecture_2_Scanning.pptx) (63 slides)

---

## 1. What is Network Scanning? (Slides 1–3)

### Definition
- **Network Scanning** is the process of **probing a network** to discover:
  - **Live hosts** (active devices on the network)
  - **Open ports** (listening services)
  - **Running services & versions**
  - **Operating Systems (OS fingerprinting)**
  - **Network architecture & firewalls / security controls**
- **Phase in Ethical Hacking:** Comes **after Footprinting/Reconnaissance** and **before Enumeration**.
- **Analogy:** If footprinting is looking at a building from across the street, **scanning is walking up and checking which doors and windows are unlocked**.

---

## 2. Networking Basics for Scanning (Slides 4–21)

### OSI Model & Key Protocols (Slide 4)
| Layer | Protocols / Concepts | Role in Scanning |
| :--- | :--- | :--- |
| **Layer 2: Data Link** | ARP, MAC addresses | Local host discovery (ARP scan) |
| **Layer 3: Network** | IP, ICMP | Routing, Ping Sweep (`ICMP Echo Request/Reply`) |
| **Layer 4: Transport** | TCP, UDP | Port scanning (SYN, ACK, XMAS, NULL, Connect) |
| **Layer 7: Application** | HTTP, DNS, FTP, SSH, etc. | Banner grabbing, service & version detection |

### IP Addressing, Subnets & CIDR
- **IPv4 Address:** 32-bit numerical identifier for devices on a network (e.g., `192.168.1.10`).
- **Private IP Ranges (RFC 1918):**
  - `10.0.0.0/8`
  - `172.16.0.0/12`
  - `192.168.0.0/16`
- **Subnetting & CIDR (e.g., `/24`):** Defines network portion vs. host portion (e.g., `192.168.1.0/24` = 256 addresses, 254 usable hosts).
- **MAC Address:** 48-bit physical hardware address used at Layer 2 (LAN).

### TCP vs. UDP & TCP 3-Way Handshake
- **TCP (Transmission Control Protocol):** Connection-oriented, reliable, uses a **3-Way Handshake**:
  1. Client → Server: **`SYN`** (Synchronize — "Can we talk?")
  2. Server → Client: **`SYN-ACK`** (Synchronize-Acknowledge — "Yes, let's talk!")
  3. Client → Server: **`ACK`** (Acknowledge — "Great, connection established!")
- **UDP (User Datagram Protocol):** Connectionless, faster, no handshake, no guaranteed delivery (e.g., DNS, SNMP, DHCP).

### TCP Flags (Important for Scanning!)
- **`SYN`** (Synchronize) — Initiates a connection
- **`ACK`** (Acknowledge) — Acknowledges received packets
- **`RST`** (Reset) — Abruptly closes/refuses a connection (typically returned by closed ports)
- **`FIN`** (Finish) — Gracefully terminates a connection
- **`PSH`** (Push) — Pushes buffered data immediately to application
- **`URG`** (Urgent) — Marks data as urgent

### Common Ports Mentioned
- **Port 21** — FTP
- **Port 22** — SSH
- **Port 53** — DNS
- **Port 80** — HTTP
- **Port 443** — HTTPS

### Bonus Tools Overview (Slide 21)
| Tool | Purpose |
| :--- | :--- |
| `nmap` | All-in-one network scanner |
| `fping` | Fast ping sweep across multiple hosts |
| `tcpdump` | Sniff / capture network packets |
| `subnetcalc` | Calculate subnet masks |

---

## 3. Port Scanning Techniques (Slides 22–36)

### What is Port Scanning? (Slides 22–24)
- **Definition:** *"Port Scanning = knocking on digital doors to see who answers."*
- Servers run services on ports (e.g., Port 80 = HTTP, Port 22 = SSH, Port 443 = HTTPS).
- **What a Hacker Wants to Know:**
  1. Which ports are **open**?
  2. Which **service** is running?
  3. Any **weak point** to attack?

### 1. SYN Scan / Half-Open Scan / Stealth Scan (Slides 25–27)
- **How it works:**
  - **Open Port:** Attacker sends `SYN` → Server replies `SYN+ACK` → Attacker sends `RST` (never completes the 3-way handshake, hence "half-open").
  - **Closed Port:** Attacker sends `SYN` → Server replies `RST`.
  - **Filtered Port:** No reply or ICMP error.
- **Real-Life Analogy:** *"Like you knock on someone's door (SYN), they peek through window (SYN-ACK), and you disappear (no ACK). They get suspicious, but don't know who it was."*
- **Nmap Command:** `nmap -sS <target IP>`

### 2. ACK Scan (Slides 28–30)
- **How it works:** Sends a probe packet with only the **`ACK`** flag set.
  - **Unfiltered (No Firewall / Stateless):** Target responds with **`RST`**.
  - **Filtered (Stateful Firewall Present):** **No response** or ICMP unreachable error.
- **Hacker Use:**
  - **Does NOT check open/closed** ports!
  - **Helps identify firewall rules** (maps stateful vs. stateless firewalls).
  - Often used before a full scan.
- **Real-Life Analogy:** *"Like sending a weird 'Yo!' message to a house. If someone replies 'Who the hell are you?' (RST) – house exists (unfiltered). If no reply – maybe there's a security guard (firewall) blocking strangers."*
- **Nmap Command:** `nmap -sA <target IP>`

### 3. XMAS Scan (Slides 31–32)
- **How it works:** Turns on multiple TCP flags ("lit up like a Christmas tree"): **`FIN + PSH + URG`**.
  - **Closed Port:** Replies with **`RST`**.
  - **Open|Filtered Port:** **No response**.
- **Real-Life Analogy:** *"Like ringing doorbell + throwing pebbles + shouting together. If no reaction, house might be open and empty."*
- **Nmap Command:** `nmap -sX <target IP>`

### 4. NULL Scan (Slides 33–34)
- **How it works:** Sends a TCP packet with **NO flags set** (all flags = 0; basically a blank message).
  - **Closed Port:** Replies with **`RST`**.
  - **Open|Filtered Port:** **No response**.
- **Real-Life Analogy:** *"You silently leave a blank sticky note on the door. If no one removes it, maybe no one is watching."*
- **Nmap Command:** `nmap -sN <target IP>` *(Note: capital `N` for NULL scan; slide text wrote uppercase `NMAP -SN` — be careful not to confuse with lowercase `-sn` which is Ping Sweep!)*

### Summary Comparison of Scanning Techniques (Slides 35–36)

| Technique | Flags Used | Nmap Flag | Detect Open? | Stealth Level | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SYN** | `SYN` | `-sS` | Yes | High | Half-open scan (fast & popular) |
| **ACK** | `ACK` | `-sA` | **No** | Medium | **Firewall detection** (filtered vs. unfiltered) |
| **XMAS** | `FIN, PSH, URG` | `-sX` | Sometimes (`open\|filtered`) | Stealthy | Confuses detection systems |
| **NULL** | `None` | `-sN` | Sometimes (`open\|filtered`) | Very High | Rarely detected |

---

## 4. Discovering Live Hosts: Ping Sweep & ARP Scan (Slides 37–41)

### What is Host Discovery? (Slide 37)
- **Definition:** Discovering live hosts = finding which devices are **online and reachable** on a network (*"Is anyone alive in this network jungle?"*).
- It is the **first step of scanning** before port scanning.

### Ping Sweep (Slide 38)
- **Definition:** Sending **ICMP Echo Requests** to multiple IP addresses and waiting for **ICMP Echo Replies** to find which devices are alive (*"Hello? Anyone there?" — a hacker's version of roll call*).
- **Commands:**
  ```bash
  nmap -sn 192.168.1.0/24
  fping -a -g 192.168.1.0/24
  ```
- **Limitation:** Fails if hosts or firewalls block ICMP traffic.

### ARP Scan (Slides 39–41)
- **What is ARP?** **Address Resolution Protocol** — used inside a **LAN** (local network) to map an **IP address to a MAC address**.
- **Why ARP Scan?**
  - **Works even if ICMP is blocked** (firewalls cannot easily block ARP inside a LAN)
  - Local network discovery with **high accuracy**
- **Workflow / Commands:**
  ```bash
  # Step 1: Find IP range
  ip a   # or ifconfig

  # Step 2: Discover devices on LAN
  sudo arp-scan 192.168.0.0/24

  # Step 3: Optional Nmap host discovery
  nmap -sn 192.168.0.0/24
  ```

---

## 5. Banner Grabbing (Slides 42–49)

### What is Banner Grabbing?
- Collecting **banner information** (software name, version, OS details) returned by network services to identify running services and search for known vulnerabilities.

### Types of Banner Grabbing (Slides 42–43)

| Type | How it Works | Characteristics | Tools | Analogy |
| :--- | :--- | :--- | :--- | :--- |
| **Passive Banner Grabbing** | **No direct interaction** with target; sniffs existing network traffic | Safe, stealthy, slow | **Wireshark**, **tcpdump** | A spy listening to a conversation from another table |
| **Active Banner Grabbing** | **Sends requests** directly to services and reads their responses | Fast, but **detectable** | **telnet**, **nc (netcat)**, **nmap**, **curl** | You walk up and say, "Hi, what's your name?" and they answer |

### Practical Banner Grabbing Tools & Commands (Slides 44–47)
1. **Telnet:**
   ```bash
   telnet <IP> 80
   GET / HTTP/1.1
   Host: <IP>
   # Output: Server: Apache/2.4.41 (Ubuntu)
   ```
2. **Netcat (`nc`):**
   ```bash
   nc <IP> 80
   HEAD / HTTP/1.0
   ```
3. **cURL:**
   ```bash
   curl -I http://<target IP>
   ```
   *(The `-I` flag fetches HTTP headers only)*
4. **Nmap Version / Banner Scan:**
   ```bash
   nmap -sV <target IP>
   # Example Output:
   # 22/tcp open ssh  OpenSSH 7.9 (protocol 2.0)
   # 80/tcp open http Apache httpd 2.4.29 ((Ubuntu))
   ```

### How Hackers Use Banner Info (Slide 48)
| Service | Version | Vulnerability Example |
| :--- | :--- | :--- |
| Apache 2.4.29 | Known vuln | CVE-2019-0211 |
| OpenSSH 7.2p2 | Known vuln | User Enumeration flaw |
| FTP vsftpd 2.3.4 | Evil backdoor | Metasploit ready exploit |

> Hackers search for exploits based on version, then load payloads in **Metasploit**, **Searchsploit**, or **GitHub**.

### How to Protect Against Banner Grabbing (Slide 49)
1. **Disable server banners:**
   - **Apache:** `ServerTokens Prod` & `ServerSignature Off`
   - **Nginx:** `server_tokens off;`
2. **Use firewalls** to restrict access
3. **Deploy Intrusion Detection Systems (IDS)**
4. **Avoid outdated services** (keep software patched/updated)

---

## 6. Nmap Hands-On: Basic to Advanced (Slides 50–58)

### What is Nmap? (Slide 50)
- **Nmap (Network Mapper):** Open-source network scanning tool (*"the Swiss Army Knife for hackers"*).
- **Capabilities:**
  - Discover live hosts
  - Scan ports
  - Detect services & versions
  - Fingerprint OS
  - Find vulnerabilities

### Basic Nmap Commands (Slides 51–53)
| Command | Purpose |
| :--- | :--- |
| `nmap <IP>` | Default scan (top 1,000 TCP ports) |
| `nmap -sP <subnet>` *(or `-sn`)* | Ping Sweep (discover live hosts, no port scan) |
| `nmap -F <IP>` | Fast scan (top 100 ports) |
| `nmap -p 80 <IP>` | Scan specific port |
| `nmap -sV <IP>` | Service & version detection |

### Advanced Nmap Scans (Slides 54–57)
| Scan Type | Command | Usage |
| :--- | :--- | :--- |
| **TCP SYN (Stealth)** | `nmap -sS <IP>` | Half-open; undetected by many firewalls |
| **TCP Connect** | `nmap -sT <IP>` | Full 3-way handshake connection scan |
| **Aggressive Scan** | `nmap -A <IP>` | OS detection + version detection + scripts + traceroute |
| **OS Detection** | `nmap -O <IP>` | Detect OS & kernel info |
| **All-in-One Punch** | `nmap -sS -sV -O -A <IP>` | Combined stealth, version, OS, and aggressive scan |

### Useful Extra Flags (Slide 57)
- `--top-ports 1000` — Scan top 1,000 common ports
- `-T4` — Faster timing template (T0 slowest → T5 fastest)
- `-oN <filename>` — Save output in normal text format

### Zenmap GUI (Slide 58)
- **Zenmap** is the **official GUI (Graphical User Interface) for Nmap**.
- Built for:
  - Beginners who prefer GUI over CLI
  - Advanced users for saving scan profiles
  - Visualizing scan results graphically (network topology map)

---

## 7. Firewall Evasion Techniques (Slides 59–62)

### What is Firewall Evasion? (Slides 59–60)
- **Firewalls** are like *"bouncers at a club"* — they block suspicious incoming or outgoing traffic.
- **Goal of Evasion:** Trick the firewall so scans or payloads sneak past without triggering alarms.
- **Why Evasion Matters:**
  - Bypass detection
  - Scan stealthily
  - Reach hidden services
  - Gain access in restricted environments

### Top Firewall Evasion Techniques (Slide 61)
| Technique | Description | Nmap Command (Slide 62) |
| :--- | :--- | :--- |
| **Fragmentation** | Break packets into small pieces to confuse the firewall | `nmap -f <target>` |
| **Timing** | Send packets slowly ("low and slow") to avoid threshold alerts | `nmap -T0` / `-T1` / `--scan-delay` |
| **Decoy Scans** | Add fake source IPs to hide the attacker's real IP | `nmap -D 192.168.1.1,192.168.1.2,ME <target>` |
| **Spoofed IP** | Send packets pretending to be from another IP address | `nmap -S <spoofed IP>` |
| **Custom Packets** | Craft packets with unusual/weird TCP flags (Nmap/Nikto/hping3) | `--scanflags` |
| **Source Port Manipulation** | Use commonly allowed source ports like **53 (DNS)** or **443 (HTTPS)** to sneak past rules | `nmap --source-port 443 <target>` |
