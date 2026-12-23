# CP353 302 — Information and Cyber Security (Sec 1)

Coursework, lecture notes, exam study guide, and lab reports portfolio for **CP353 302: Information and Cyber Security**, Section 1, College of Computing, Khon Kaen University (KKU).

- **Course Code:** CP353 302 (Sec 1)
- **Course Name:** Information and Cyber Security
- **Instructor:** Asst. Prof. Dr. Arfat Ahmad Khan
- **Student:** แทนคุณ พันธ์กุล (`673380301-0`)
- **Faculty:** College of Computing, KKU

---

## Exam Study Guide & Lecture Notes (อ่านสอบง่ายๆ คลิกที่นี่!)

> - **แบบละเอียดครบทุกหัวข้อ + ข้อสอบจำลอง 50 ข้อ:** [**`EXAM_STUDY_GUIDE.md`**](./lectures/EXAM_STUDY_GUIDE.md)
> - **แบบสรุปรวบเดียวสั้นๆ อ่านไวก่อนเข้าห้องสอบ:** [**`EXAM_QUICK_SUMMARY.md`**](./lectures/EXAM_QUICK_SUMMARY.md)

| Lecture | Topic | Summary (Markdown) | Original Slides (PPTX) |
| :--- | :--- | :--- | :--- |
| **Exam (ละเอียด)** | **คู่มืออ่านสอบฉบับเต็ม อธิบายละเอียดทุกเรื่อง + ข้อสอบจำลอง 50 ข้อ** | [**EXAM_STUDY_GUIDE.md**](./lectures/EXAM_STUDY_GUIDE.md) | — |
| **Exam (สรุปรวบเดียว)** | **สรุปสั้นกระชับหน้าเดียว + โพยคำย่อ/พอร์ต + เช็กความแม่น 27 ข้อ** | [**EXAM_QUICK_SUMMARY.md**](./lectures/EXAM_QUICK_SUMMARY.md) | — |
| **Lecture 1** | Information & Cyber Security, Footprinting & OSINT | [Lecture 1 Notes](./lectures/Lecture_1_Information_and_Cyber_Security.md) | [Download PPTX](./lectures/slides/Lecture_1_Information_and_Cyber_Security.pptx) |
| **Lecture 2** | Network Scanning (Nmap, SYN/ACK/XMAS/NULL, Banner Grabbing, Evasion) | [Lecture 2 Notes](./lectures/Lecture_2_Network_Scanning.md) | [Download PPTX](./lectures/slides/Lecture_2_Scanning.pptx) |
| **Lecture 3a** | Enumeration (NetBIOS, SMB, SNMP, LDAP, DNS, NFS, SMTP, NTP) | [Lecture 3a Notes](./lectures/Lecture_3a_Enumeration.md) | [Download PPTX](./lectures/slides/Lecture_3a_Enumeration.pptx) |
| **Lecture 3b** | Vulnerability Assessment (VA vs PenTest, CVE/CWE/CVSS, Tools) | [Lecture 3b Notes](./lectures/Lecture_3b_Vulnerability_Assessment.md) | [Download PPTX](./lectures/slides/Lecture_3b_Vulnerability_Assessment.pptx) |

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

> **Disclaimer:** All reconnaissance, scanning, enumeration, and vulnerability assessment materials in this repository are strictly for educational purposes within authorized/isolated lab environments.
