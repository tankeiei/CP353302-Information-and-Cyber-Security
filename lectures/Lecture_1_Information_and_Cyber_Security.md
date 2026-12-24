# Lecture 1: Information and Cyber Security (Footprinting, Reconnaissance & OSINT)

- **Course:** CP353 302 — Information and Cyber Security
- **Instructor:** Asst. Prof. Dr. Arfat Ahmad Khan, Department of Computer Science, College of Computing, Khon Kaen University
- **Slides:** [View PDF](./slides/Lecture_1_Information_and_Cyber_Security.pdf) | [Download PPTX](./slides/Lecture_1_Information_and_Cyber_Security.pptx) (62 slides)

---

## 1. Introduction & Course Basics (Slides 1–9)

### Course Overview & Syllabus
- **Course:** Information and Cyber Security
- **Assessment Breakdown (Slide 3):**
  - **70%**: Midterm Exam + Final Exam
  - **15%**: Assignments + Quizzes
  - **15%**: Project
- **Reference Book (Slide 4):** *Principles of Computer Security: CompTIA Security+ and Beyond* (Wm. Arthur Conklin, Greg White, Chuck Cothren, Roger L. Davis, Dwayne Williams) — McGraw Hill

### Core Definitions: Cyber Security & Information Security (Slides 5–6)
- **Cyber Security:** The practice of protecting systems, networks, and programs from digital attacks. These attacks usually aim at accessing, changing, or destroying sensitive information, extorting money from users, or interrupting normal business processes.
  - *"Think of cybersecurity as the digital version of locking your doors, setting alarms, and hiring security guards — but for computers, phones, and the internet!"*
- **Information Security (InfoSec):** The practice of protecting information — both **digital** (files, emails, databases) and **physical** (paper documents, ID cards) — from unauthorized access, use, disclosure, modification, or destruction.
  - *"It's about keeping your data safe, private, accurate, and available whenever you need it."*
- **Key Difference:** Cybersecurity protects **digital** systems/networks/programs; Information Security protects **information in both digital and physical forms**.

### Course Topics Overview (Slides 7–9)
- Footprinting and Reconnaissance
- Network Scanning & Enumeration
- Vulnerability Assessment
- System Hacking & Exploitation
- Malware & Social Engineering
- Web Application Security
- Cryptography & Network Defense

---

## 2. Footprinting & Reconnaissance (Slides 10–25)

### What is Footprinting? (Slides 10–13)
- **Footprinting** (also called **Reconnaissance** or **Information Gathering**) is the **first phase of ethical hacking** — the process of collecting as much information as possible about a target system, network, or organization before launching an attack.
- **Analogy:** Like a thief studying a bank's blueprints, security cameras, guard schedules, and exits before planning a heist.
- **Why Footprinting Matters:**
  - Reduces the attack surface to focus on high-value targets
  - Identifies vulnerabilities and weak entry points
  - Maps the target's network architecture, IP ranges, domains, employees, and technologies
  - Helps build a target profile for later phases (scanning, enumeration, exploitation)

### Types of Reconnaissance: Passive vs. Active (Slides 14–19)

| Aspect | Passive Reconnaissance | Active Reconnaissance |
| :--- | :--- | :--- |
| **Definition** | Gathering information **without directly interacting** with the target system | Gathering information by **directly interacting** with the target system |
| **Detection Risk** | Very low / virtually undetectable (leaves no logs on target) | High / detectable (may trigger IDS/IPS, firewalls, or server logs) |
| **Examples / Methods** | Public websites, search engines (Google Dorks), WHOIS, DNS records, social media, Shodan, Censys, job postings, metadata | Ping, traceroute, port scanning (Nmap), banner grabbing, direct queries to target servers |
| **Speed & Depth** | Slower, limited to publicly exposed info | Faster, more accurate and detailed |

### What Information is Collected in Footprinting? (Slides 20–25)
1. **Organization Information:** Employee details, org chart, locations, business partners, phone numbers, email formats, job postings.
2. **Network Information:** Domain names, subdomains, IP address ranges, network blocks, DNS records, routing tables, VPNs, firewalls.
3. **System Information:** Operating systems, web servers, software versions, user/group names, system banners, open services.

---

## 3. OSINT — Open Source Intelligence (Slides 26–30)

### What is OSINT?
- **OSINT (Open Source Intelligence):** Intelligence collected from **publicly available sources** (websites, social media, public records, search engines, news, forums, technical databases).
- **Legal & Ethical Note:** Using publicly accessible data is generally legal, but **never exploit or access systems without explicit permission**.

### Common Footprinting / OSINT Techniques
1. **WHOIS Lookup**
2. **DNS Reconnaissance**
3. **Google Dorking (Google Hacking)**
4. **Social Media Enumeration**
5. **Email Harvesting**
6. **Metadata Extraction**
7. **Device Discovery (Shodan & Censys)**
8. **Competitive Intelligence**

---

## 4. WHOIS & DNS Reconnaissance (Slides 31–36)

### WHOIS Lookup
- **What is WHOIS?** A query-and-response protocol / public database that stores registration details of domain names and IP blocks.
- **What You Can Find:**
  - Domain owner / Registrant name & organization
  - Registrar (e.g., GoDaddy, Namecheap)
  - Creation date, updated date, and expiration date
  - Name servers (NS)
  - Contact emails / phone numbers (unless privacy-protected)
- **Tools:** `whois <domain>`, `who.is`, `whois.domaintools.com`, ICANN Lookup.

### DNS Reconnaissance (Domain Name System)
- **What is DNS?** The "phonebook of the internet" that translates human-readable domain names (e.g., `example.com`) into IP addresses.
- **Important DNS Record Types:**
  - **A**: Maps domain name → IPv4 address
  - **AAAA**: Maps domain name → IPv6 address
  - **MX (Mail Exchange)**: Mail servers handling email for the domain
  - **NS (Name Server)**: Authoritative DNS servers for the domain
  - **TXT**: Arbitrary text records (often SPF, DKIM, DMARC, domain verification)
  - **CNAME**: Canonical name / alias pointing one domain to another
  - **PTR**: Reverse DNS lookup (IP → domain)
  - **SOA (Start of Authority)**: Primary DNS server & admin info
- **Tools:** `nslookup`, `dig`, `host`, `dnsenum`, `dnsrecon`, `DNSDumpster`.

---

## 5. Google Dorking / Google Hacking (Slides 37–42)

### What is Google Dorking?
- **Google Dorking (Google Hacking):** Using **advanced Google search operators** to find hidden, sensitive, or publicly exposed information, files, login pages, and misconfigurations indexed by search engines.
- **Google Hacking Database (GHDB):** Maintained by Exploit-DB, containing curated dorks.

### Common Google Dork Operators

| Operator | Purpose | Example |
| :--- | :--- | :--- |
| `site:` | Restrict search to a specific domain or TLD | `site:example.com` |
| `filetype:` / `ext:` | Search for specific file extensions | `filetype:pdf`, `filetype:xls`, `filetype:sql` |
| `intitle:` | Find pages with specific word(s) in the `<title>` | `intitle:"index of"` |
| `inurl:` | Find pages with specific text in the URL | `inurl:admin`, `inurl:login` |
| `intext:` | Search for specific text inside page body | `intext:"password"`, `intext:@example.com` |
| `cache:` | View Google's cached version of a page | `cache:example.com` |
| `""` (quotes) | Exact phrase match | `"confidential"` |
| `-` (minus) | Exclude term from results | `site:example.com -www` |

### Example Google Dorks
- `intitle:"index of" "parent directory"` — Find open directory listings
- `site:example.com filetype:pdf` — Find all PDF files on a domain
- `site:example.com "@example.com"` — Find company emails
- `filetype:xls intext:@example.com` — Find Excel spreadsheets containing emails
- `site:github.com "@example.com"` — Find leaked emails/code on GitHub

---

## 6. Social Media Enumeration (Slides 43–45, 47)

### What is Social Media Enumeration?
- **Definition:** Extracting valuable intelligence from social media platforms to build a digital profile of the target.
  - *"Looks normal... but a hacker sees gold."*
- **What You Can Find:**
  - Employee roles & organizational structure (**LinkedIn**)
  - Birthdays, locations, events (**Facebook, Instagram**)
  - Code leaks & usernames (**GitHub, GitLab**)
  - Email IDs, username reuse (**Twitter/X, Reddit, forums**)
- **Live Tools / Demos:**
  - `linkedin.com`: Search employees (e.g., "Company X employees in Delhi")
  - `hunter.io`: Extract emails and company email structure from a domain
  - `namechk.com`: Check username availability across platforms
  - GitHub dork: `site:github.com "@company.com"`

---

## 7. Email Harvesting (Slides 46–47)

### What is Email Harvesting?
- **Definition:** Gathering email addresses from public sources to build a target list for phishing, spam, or further reconnaissance.
- **Live Tool: `theHarvester`**
  ```bash
  theHarvester -d example.com -b google
  ```
  - `-d` → domain name
  - `-b` → data source (`google`, `bing`, `baidu`, etc.)
- **Other Sources for Email Hunting:**
  - `hunter.io` — company email structure
  - Google Dorks: `site:example.com "@example.com"`, `filetype:xls intext:@example.com`
  - GitHub leaks: `site:github.com "@example.com"`
- **Pro Tip:** Combine `theHarvester` + `hunter.io` + Google Dorks = Ultimate Email Recon Power.

---

## 8. Metadata Extraction (Slides 48–52)

### What is Metadata?
- **Definition:** Hidden data inside files like images, PDFs, and DOCX — includes camera info, GPS coordinates, authors, software version, creation timestamps, etc.
- **How Hackers Use Metadata:**
  - Trace physical location (GPS)
  - Identify target or document creator (author name)
  - Detect company structure / software versions used
- **MS Office PDFs & DOCs often contain:**
  - Author name
  - Company name
  - File creation time
  - Hidden revisions
- **Metadata Extraction Tools:**
  - **`exiftool`** (Linux / macOS / Windows) — CLI tool to inspect/extract metadata
  - **`FOCA`** (Fingerprinting Organizations with Collected Archives) — GUI tool for extracting metadata from PDFs, DOCs, XLS, etc.

### Recon Tools Overview (Slide 52)
- **`theHarvester`** — Emails, hosts
- **`Maltego`** — Visual relationships (link analysis / graphing)
- **`Recon-ng`** — Automated recon framework
- **`FOCA`** — Extract metadata from docs, PDFs

---

## 9. Shodan & Censys for Device Discovery (Slides 53–56)

> *"Google is for websites. Shodan is for devices on the internet."*
> These tools expose the real face of the internet — routers, webcams, servers, industrial machines (SCADA)... LIVE and vulnerable.

### 1. Shodan.io
- **Use:** Search for IoT devices, exposed services, open ports.
- **Real Use:** Find unsecured webcams, databases, traffic lights, servers.
- **Example Searches:**
  - `webcamxp`
  - `port:22 country:"IN"`
  - `default password`
  - `SCADA`

### 2. Censys.io
- **Use:** Search SSL/TLS certificates, hosts, IPs, open services.
- **Focus:** More focused on **TLS, HTTPS, and large-scale internet scanning**.
- **Example Searches:**
  - `services.service_name: "http"`
  - `443.https.tls.certificate.parsed.subject.common_name: "example.com"`
- **Good for Identifying:**
  - Expired certificates
  - Misconfigured HTTPS
  - Leaked subdomains

> **Important Ethical Note:** Never exploit or access these devices without permission. Educational purposes only.

---

## 10. Competitive Intelligence Techniques (Slides 57–60)

> *"Hackers don't just break things — they study their targets deeply. Before you attack... know their army, weapons, and walls."*

1. **Job Postings = Tech Stack Leak**
   - Companies often reveal tools/technologies in job descriptions (JD).
   - Example: *"Looking for React.js developer with AWS, NGINX, and MongoDB experience"* → Reveals backend, hosting, and database.
2. **BuiltWith.com / Wappalyzer**
   - Analyze any website's full technology stack (`https://builtwith.com`, `https://wappalyzer.com`).
   - **Reveals:**
     - Hosting provider
     - Frameworks (React, Django, etc.)
     - Tracking tools (Google Analytics, Hotjar)
     - CDN / Firewall info (Cloudflare, Akamai)
3. **Crunchbase / LinkedIn**
   - Gather company growth, funding, leadership, location, and employee info.
   - Hacker POV: *"Know the org before you hack the tech."*

---

## 11. Homework / Mini Challenge (Slide 61)
1. Find 3 email addresses of any company using Google Dorks.
2. Use Shodan to find a publicly exposed device near your location.
