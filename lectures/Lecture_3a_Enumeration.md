# Lecture 3 (Part A): Enumeration

- **Course:** CP353 302 — Information and Cyber Security
- **Instructor:** Asst. Prof. Dr. Arfat Ahmad Khan, Department of Computer Science, College of Computing, Khon Kaen University
- **Slides:** [View PDF](./slides/Lecture_3a_Enumeration.pdf) | [Download PPTX](./slides/Lecture_3a_Enumeration.pptx) (26 slides)

---

## 1. What is Enumeration? (Slides 1–4)

### Definition (Slide 2)
- **Enumeration** is the process of **actively connecting** to a target system and extracting **detailed, structured information** such as:
  - Usernames & group lists
  - Shared resources / network shares
  - Network services & routing tables
  - System configurations & policies
  - Banner & application details
- **Position in Ethical Hacking:**
  - Follows **Scanning** (which finds live hosts & open ports)
  - Precedes **Vulnerability Assessment** and **Exploitation**
  - *Reconnaissance → Scanning → **Enumeration** → Vulnerability Assessment → Exploitation*

### Scanning vs. Enumeration (Slide 3)
| Aspect | Scanning | Enumeration |
| :--- | :--- | :--- |
| **Purpose** | Discover live hosts, open ports, and services | Extract detailed system, user, and resource info |
| **Interaction Level** | Low to moderate (probes packets/ports) | **High / intrusive** (establishes active connections & queries) |
| **Data Obtained** | IP addresses, open ports, OS/service versions | Usernames, shares, DNS records, SNMP MIBs, LDAP entries |
| **Detection Risk** | Medium | **High** (leaves clear traces in logs) |

### What Information is Extracted During Enumeration? (Slide 4)
- Network resources & shared folders
- User accounts, groups, and password policies
- Routing tables, ARP tables, and network topology
- DNS zone records & subdomains
- SNMP system details & configurations
- Services, banners, and misconfigurations

---

## 2. Types of Enumeration & Common Ports (Slides 5–6)

| Service / Protocol | Default Port(s) | What Can Be Enumerated |
| :--- | :--- | :--- |
| **NetBIOS** | `137` (UDP), `138` (UDP), `139` (TCP) | Hostnames, workgroups/domains, logged-in users |
| **SMB (Server Message Block)** | `445` (TCP), `139` (TCP) | Shared folders, users, groups, OS version, password policies |
| **SNMP (Simple Network Management Protocol)** | `161` (UDP), `162` (UDP trap) | Device info, interfaces, routing tables, running processes, users |
| **LDAP (Lightweight Directory Access Protocol)** | `389` (TCP/UDP), `636` (LDAPS) | Active Directory users, groups, emails, org units, policies |
| **DNS (Domain Name System)** | `53` (UDP/TCP) | Subdomains, hostnames, IP mappings, full zone transfers (AXFR) |
| **NFS (Network File System)** | `2049` (TCP/UDP), `111` (RPC) | Exported/shared Linux/Unix directories & mount permissions |
| **SMTP (Simple Mail Transfer Protocol)** | `25` (TCP) | Valid email usernames (via `VRFY`, `EXPN`, `RCPT TO`) |
| **NTP (Network Time Protocol)** | `123` (UDP) | Connected clients, internal IPs, OS & system info |

---

## 3. NetBIOS & SMB Enumeration (Slides 7–11)

### NetBIOS Enumeration
- **What is NetBIOS?** *Network Basic Input/Output System* — allows applications on separate computers in a LAN to communicate (mostly Windows environments).
- **Ports:** UDP 137 (Name Service), UDP 138 (Datagram), TCP 139 (Session).
- **Tools:** `nbtscan`, `nbtstat` (Windows).

### SMB Enumeration
- **What is SMB?** *Server Message Block* — network file-sharing protocol used mainly by Windows (and Samba on Linux) to share files, printers, and serial ports.
- **Ports:** TCP 445 (direct SMB), TCP 139 (SMB over NetBIOS).
- **Null Session:** An unauthenticated connection (`username=""`, `password=""`) to an SMB share (e.g., `IPC$`) that allows attackers to query users, groups, and shares without credentials!
- **Key Tools & Commands:**
  - `enum4linux -a <target IP>` — Comprehensive Linux tool to enumerate Windows/Samba SMB info (users, shares, OS, password policy)
  - `smbclient -L //<target IP> -N` — List available SMB shares using a null/anonymous session
  - `nmap --script smb-enum-shares,smb-enum-users -p 445 <target IP>`
  - `rpcclient -U "" <target IP>`

---

## 4. SNMP Enumeration (Slides 12–14)

### What is SNMP?
- **SNMP (Simple Network Management Protocol):** Application-layer protocol used to **monitor and manage network devices** (routers, switches, servers, printers).
- **Ports:** UDP **161** (agent queries) and UDP **162** (traps/alerts).
- **Key Components:**
  - **SNMP Manager** (monitoring station)
  - **SNMP Agent** (runs on managed device)
  - **MIB (Management Information Base):** Hierarchical database of device parameters.
  - **OID (Object Identifier):** Unique numeric ID pointing to a specific value in the MIB (e.g., `1.3.6.1.2.1.1.1.0` = system description).
- **Community Strings (Weakness!):** Act like passwords in SNMPv1 and SNMPv2c!
  - Default read-only string: **`public`**
  - Default read-write string: **`private`**
  - *SNMPv1 & v2c transmit community strings in plaintext; **SNMPv3** adds authentication and encryption!*
- **Key Tools & Commands:**
  - `snmpwalk -v 2c -c public <target IP>` — Walk the MIB tree to dump device info
  - `snmp-check <target IP>`
  - `onesixtyone` — Fast SNMP community string brute-forcer

---

## 5. LDAP Enumeration (Slides 15–16)

### What is LDAP?
- **LDAP (Lightweight Directory Access Protocol):** Protocol for querying and modifying **directory services** (such as Microsoft **Active Directory** or OpenLDAP).
- **Ports:** **389** (plaintext LDAP) and **636** (encrypted LDAPS).
- **What Can Be Enumerated:**
  - Usernames, full names, email addresses
  - Department / Organizational Units (OUs)
  - Group memberships (e.g., Domain Admins)
  - Password policies & account attributes
- **Key Tools & Commands:**
  - `ldapsearch -x -h <target IP> -s base namingcontexts` — Anonymous bind (`-x`) query
  - `nmap -p 389 --script ldap-search <target IP>`
  - JXplorer / Softerra LDAP Browser

---

## 6. DNS Enumeration (Slides 17–19)

### What is DNS Enumeration?
- Locating all DNS servers, hostnames, IP addresses, and records belonging to a target organization.
- **DNS Zone Transfer (`AXFR`):**
  - Mechanism designed to replicate DNS databases from a **primary** DNS server to a **secondary** DNS server (uses **TCP port 53**).
  - **Misconfiguration Risk:** If a DNS server allows zone transfers from *any* IP, an attacker can download the **entire internal/external DNS map** in one command!
- **Key Tools & Commands:**
  - `dig @<dns-server> <domain> axfr` — Attempt a DNS zone transfer
  - `host -l <domain> <dns-server>` — List all hosts via zone transfer
  - `dnsenum <domain>` / `dnsrecon -d <domain>` / `fierce`

---

## 7. NFS Enumeration (Slides 20–21)

### What is NFS?
- **NFS (Network File System):** Distributed file system protocol allowing **Linux/Unix** systems to mount and access remote directories over a network as if they were local.
- **Ports:** **2049** (NFS), **111** (RPC portmapper).
- **Misconfiguration Risks:**
  - World-readable/writable shares (`*` wildcard export)
  - `no_root_squash` option (allows remote root user to retain root privileges on the mounted share → privilege escalation!)
- **Key Tools & Commands:**
  - `showmount -e <target IP>` — Show exported (shared) NFS directories
  - `mount -t nfs <target IP>:/share /mnt/target` — Mount remote share locally
  - `nmap --script nfs-ls,nfs-showmount -p 111,2049 <target IP>`

---

## 8. SMTP & NTP Enumeration (Slides 22–23)

### SMTP Enumeration (Port 25)
- **What is SMTP?** *Simple Mail Transfer Protocol* — used for sending emails.
- **Built-in Commands Abused for User Enumeration:**
  - **`VRFY`** — Verifies whether a username/mailbox exists
  - **`EXPN`** — Expands a mailing list / alias to show actual email addresses
  - **`RCPT TO`** — Identifies valid recipient addresses during mail delivery
- **Tools:** `smtp-user-enum`, `telnet <IP> 25`, `nmap --script smtp-enum-users`.

### NTP Enumeration (Port 123 UDP)
- **What is NTP?** *Network Time Protocol* — synchronizes clocks across networked computers.
- **What Can Be Extracted:** List of hosts connected to the NTP server, client internal IP addresses, OS versions, and system uptime.
- **Tools:** `ntpq`, `ntpdc`, `ntptrace`.

---

## 9. Enumeration Countermeasures / Defense (Slides 24–26)

### How to Defend Against Enumeration
1. **Disable unnecessary services & close unused ports** (NetBIOS, SMB, SNMP, NFS, RPC if not needed).
2. **SMB / NetBIOS Hardening:**
   - Disable **SMB null sessions** (anonymous access)
   - Disable SMBv1; use SMBv3 with signing/encryption
   - Restrict port 139/445 via firewall
3. **SNMP Hardening:**
   - Upgrade from SNMPv1/v2c to **SNMPv3** (authentication + encryption)
   - Change default community strings (`public` / `private`)
   - Restrict SNMP access by IP ACL
4. **DNS Hardening:**
   - **Disable unauthorized DNS Zone Transfers (AXFR)** — allow only trusted secondary DNS servers
   - Separate internal and external DNS (Split-Horizon DNS)
5. **LDAP Hardening:**
   - Disable anonymous LDAP binds
   - Enforce **LDAPS (port 636)** with TLS encryption
6. **NFS Hardening:**
   - Restrict exports to specific trusted IPs (never `*`)
   - Enforce `root_squash` (never `no_root_squash`)
   - Set read-only (`ro`) where write isn't required
7. **SMTP Hardening:**
   - Disable `VRFY` and `EXPN` commands
8. **Monitoring & Defense-in-Depth:**
   - Use **Firewalls**, **IDS/IPS**, and strong logging/monitoring
   - Apply **Principle of Least Privilege**
