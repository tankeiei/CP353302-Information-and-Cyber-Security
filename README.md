# CP353 302 — Information and Cyber Security (Sec 1)

Coursework and lab reports for **CP353 302: Information and Cyber Security (Introduction to Cybersecurity)**, Section 1, College of Computing, Khon Kaen University (KKU).

- **Course Code:** CP353 302 (Sec 1)
- **Course Name:** Information and Cyber Security
- **Instructor:** Arfat Ahmad Khan
- **Student:** แทนคุณ พันธ์กุล (`673380301-0`)
- **Faculty:** College of Computing, KKU

---

## Lab Reports Index

| Lab | Topic | Status | PDF Report | Word / Google Docs | Original Backup |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lab 1** | OSINT: Google Dorks & Shodan | Completed | [PDF](./lab-01-osint/Lab1_OSINT_Google_Dorks_and_Shodan.pdf) | [DOCX](./lab-01-osint/Lab1_OSINT_Google_Dorks_and_Shodan.docx) | [Original](./lab-01-osint/original/Lab1_OSINT_original.docx) |
| **Lab 2** | Network Scanning with Kali Linux & Metasploitable 2 (Nmap) | Completed | [PDF](./lab-02-network-scanning/Lab2_Network_Scanning_Nmap.pdf) | [DOCX](./lab-02-network-scanning/Lab2_Network_Scanning_Nmap.docx) | [Original](./lab-02-network-scanning/original/Lab2_Network_Scanning_original.docx) |
| **Lab 3** | Network & Service Enumeration (SMB, DNS, NFS, SNMP, LDAP, OS) | In Progress | [PDF](./lab-03-enumeration/Lab3_Enumeration.pdf) | [DOCX](./lab-03-enumeration/Lab3_Enumeration.docx) | [Raw Backup](./lab-03-enumeration/original/Lab3_Enumeration_raw.docx) |

---

## Lab 3 — Remaining Checklist

- [ ] Capture `snmpwalk -v 2c -c public 192.168.151.129` output screenshot
- [ ] Capture `ldapsearch -x -h <target-ip>` output screenshot (note lowercase `l`)
- [ ] Re-run `host -l zonetransfer.me nsztm2.digi.ninja.` (fixing previous typo `zonrtransfer.me`) and capture `dig @nsztm2.digi.ninja zonetransfer.me axfr`
- [ ] Re-run `sudo nmap -O 192.168.151.129` (using uppercase `-O` instead of lowercase `-o`)
- [x] Fill in student Name & Student ID in [`config.json`](./config.json) and rebuild all reports

---

## Repository Structure

```text
.
├── config.json                    # Centralized student & course metadata
├── templates/
│   └── report.css                 # Unified A4 clean report stylesheet
├── scripts/
│   ├── build-html.js              # Generates report.html from content.json + config.json
│   ├── build-pdf.js               # Exports crisp A4 PDFs via headless Chrome
│   └── build-docx.js              # Generates matching styled .docx files for Word / Google Docs
├── lab-01-osint/                  # Lab 1 report, assets, PDF, DOCX, and original backup
├── lab-02-network-scanning/       # Lab 2 report, assets, PDF, DOCX, and original backup
└── lab-03-enumeration/            # Lab 3 report, assets, PDF, DOCX, and raw backup
```

## Updating & Rebuilding Reports

All lab reports share one unified template and pull student/course info from [`config.json`](./config.json).

1. Edit `student.name` and `student.studentId` in `config.json` (or update any lab's `content.json` / `assets/`).
2. Run:

```bash
npm install
npm run build
```

This automatically regenerates every lab's `report.html`, `.pdf`, and `.docx` with consistent styling.

---

> **Disclaimer:** All reconnaissance, scanning, and enumeration exercises documented in this repository were conducted strictly for educational purposes within an isolated local VMware lab environment (Kali Linux and Metasploitable 2) or using passive/publicly authorized test targets.
