# CP353 302 — Information and Cyber Security (Sec 1)

<!-- TEMP-EXAM-START (ลบส่วนนี้ได้ง่ายๆ หลังสอบเสร็จ) -->
## Exam Prep (ชั่วคราว — อ่านสอบ)

- **ฉบับกลาง — แนะนำสำหรับคืนก่อนสอบ (อ่านรวบรัด ~1 ชม. ไม่เน้นโค้ด + ซ้อม 20 ข้อ):** [เปิดอ่าน `EXAM_MID_GUIDE.md`](./lectures/EXAM_MID_GUIDE.md)
- **ฉบับละเอียด (ครบทุกหัวข้อ + วิเคราะห์แนวข้อสอบ + ข้อสอบจำลอง 50 ข้อ):** [เปิดอ่าน `EXAM_STUDY_GUIDE.md`](./lectures/EXAM_STUDY_GUIDE.md)
- **ฉบับย่อสุด (สรุปรวบเดียวหน้าเดียว ทวน 10 นาทีก่อนเข้าห้องสอบ):** [เปิดอ่าน `EXAM_QUICK_SUMMARY.md`](./lectures/EXAM_QUICK_SUMMARY.md)
- **พรีวิวสไลด์ PDF (เปิดดูในแอป GitHub มือถือได้ทันที):**
  - [Lecture 1: Information & Cyber Security (PDF)](./lectures/slides/Lecture_1_Information_and_Cyber_Security.pdf)
  - [Lecture 2: Network Scanning (PDF)](./lectures/slides/Lecture_2_Scanning.pdf)
  - [Lecture 3a: Enumeration (PDF)](./lectures/slides/Lecture_3a_Enumeration.pdf)
  - [Lecture 3b: Vulnerability Assessment (PDF)](./lectures/slides/Lecture_3b_Vulnerability_Assessment.pdf)

---
<!-- TEMP-EXAM-END -->

Coursework, lecture slides, notes, and lab reports portfolio for **CP353 302: Information and Cyber Security**, Section 1, College of Computing, Khon Kaen University (KKU).

- **Course Code:** CP353 302 (Sec 1)
- **Course Name:** Information and Cyber Security
- **Instructor:** Asst. Prof. Dr. Arfat Ahmad Khan
- **Student:** แทนคุณ พันธ์กุล (`673380301-0`)
- **Faculty:** College of Computing, KKU

---

## Lecture Slides & Notes

| Lecture | Topic | Slides (PDF Preview) | Summary (MD) | Original (PPTX) |
| :--- | :--- | :--- | :--- | :--- |
| **Lecture 1** | Information & Cyber Security, Footprinting & OSINT | [View PDF](./lectures/slides/Lecture_1_Information_and_Cyber_Security.pdf) | [Notes](./lectures/Lecture_1_Information_and_Cyber_Security.md) | [PPTX](./lectures/slides/Lecture_1_Information_and_Cyber_Security.pptx) |
| **Lecture 2** | Network Scanning (Nmap, SYN/ACK/XMAS/NULL, Banner Grabbing, Evasion) | [View PDF](./lectures/slides/Lecture_2_Scanning.pdf) | [Notes](./lectures/Lecture_2_Network_Scanning.md) | [PPTX](./lectures/slides/Lecture_2_Scanning.pptx) |
| **Lecture 3a** | Enumeration (NetBIOS, SMB, SNMP, LDAP, DNS, NFS, SMTP, NTP) | [View PDF](./lectures/slides/Lecture_3a_Enumeration.pdf) | [Notes](./lectures/Lecture_3a_Enumeration.md) | [PPTX](./lectures/slides/Lecture_3a_Enumeration.pptx) |
| **Lecture 3b** | Vulnerability Assessment (VA vs PenTest, CVE/CWE/CVSS, Tools) | [View PDF](./lectures/slides/Lecture_3b_Vulnerability_Assessment.pdf) | [Notes](./lectures/Lecture_3b_Vulnerability_Assessment.md) | [PPTX](./lectures/slides/Lecture_3b_Vulnerability_Assessment.pptx) |

---

## Assignments

| Assignment | Topic | Status | PDF | DOCX | Notes & Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Assignment 1** | Active Reconnaissance, OS Fingerprinting & Service Enumeration (OS, SMB, NFS, DNS AXFR, Active Directory) | Completed | [View PDF](./assignment-01/Assignment1_Reconnaissance_and_Enumeration.pdf) | [Download DOCX](./assignment-01/Assignment1_Reconnaissance_and_Enumeration.docx) | [Notes & 27 Screenshots](./assignment-01/README.md) |

> **VMware Lab Reference:** [`vm-lab-notes.md`](./vm-lab-notes.md) (Kali Linux, Metasploitable 2 IPs & quick commands)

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
