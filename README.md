# CP353 302 — Information and Cyber Security (Sec 1)

Coursework and lab reports portfolio for **CP353 302: Information and Cyber Security**, Section 1, College of Computing, Khon Kaen University (KKU).

- **Course Code:** CP353 302 (Sec 1)
- **Course Name:** Information and Cyber Security
- **Instructor:** Arfat Ahmad Khan
- **Student:** แทนคุณ พันธ์กุล (`673380301-0`)
- **Faculty:** College of Computing, KKU

---

## Lab Reports

| Lab | Topic | Status | PDF | DOCX |
| :--- | :--- | :--- | :--- | :--- |
| **Lab 1** | OSINT: Google Dorks & Shodan | Completed | [View PDF](./lab-01-osint/Lab1_OSINT_Google_Dorks_and_Shodan.pdf) | [Download DOCX](./lab-01-osint/Lab1_OSINT_Google_Dorks_and_Shodan.docx) |
| **Lab 2** | Network Scanning with Kali Linux & Metasploitable 2 (Nmap) | Completed | [View PDF](./lab-02-network-scanning/Lab2_Network_Scanning_Nmap.pdf) | [Download DOCX](./lab-02-network-scanning/Lab2_Network_Scanning_Nmap.docx) |
| **Lab 3** | Network & Service Enumeration (SMB, DNS, NFS, SNMP, LDAP, OS) | In Progress | [View PDF](./lab-03-enumeration/Lab3_Enumeration.pdf) | [Download DOCX](./lab-03-enumeration/Lab3_Enumeration.docx) |

---

## Lab 3 — To-Do

- [ ] Capture `snmpwalk -v 2c -c public 192.168.151.129` output
- [ ] Capture `ldapsearch -x -h <target-ip>` output
- [ ] Re-run `host -l zonetransfer.me nsztm2.digi.ninja.` and `dig @nsztm2.digi.ninja zonetransfer.me axfr`
- [ ] Re-run `sudo nmap -O 192.168.151.129`

---

> **Disclaimer:** All reconnaissance, scanning, and enumeration exercises in this repository were conducted strictly for educational purposes within an isolated local VMware lab environment (Kali Linux and Metasploitable 2) or using passive/publicly authorized test targets.
