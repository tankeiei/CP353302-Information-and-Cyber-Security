# สรุปรวบเดียวก่อนสอบ (Quick Summary) — CP353 302 Information and Cyber Security

> **โหมดอ่านเร็ว (ฉบับย่อ):** รวมเฉพาะแก่นสำคัญทั้ง 4 เลคเชอร์ (`Lecture 1`, `Lecture 2`, `Lecture 3a`, `Lecture 3b`) เน้นนิยามสั้นๆ ตารางเปรียบเทียบ พอร์ต คำย่อ และคำสั่งสำหรับข้อกากบาท + เติมคำ
> **สลับเวอร์ชัน:** [ฉบับกลางอ่านรวบรัด 1 ชม. (`EXAM_MID_GUIDE.md`)](./EXAM_MID_GUIDE.md) | [ฉบับละเอียดเต็ม (`EXAM_STUDY_GUIDE.md`)](./EXAM_STUDY_GUIDE.md)

---

## ภาพรวมลำดับขั้น (เชื่อมโยงทั้ง 4 เลคเชอร์)

```
[Lecture 1] Footprinting & Reconnaissance (OSINT)
     │  เก็บข้อมูลทั่วไปของเป้าหมาย (ชื่อโดเมน, IP, อีเมล, พนักงาน, เทคโนโลยี)
     ▼
[Lecture 2] Network Scanning
     │  ตรวจสอบว่าเครื่องไหนเปิดอยู่ (Live Hosts), พอร์ตไหนเปิด, รัน Service/Version/OS อะไร
     ▼
[Lecture 3a] Enumeration
     │  เชื่อมต่อเข้าไปเจาะลึกข้อมูลภายในระบบ (รายชื่อ User, Shared Folders, SNMP, LDAP, DNS Zone)
     ▼
[Lecture 3b] Vulnerability Assessment (VA)
     │  ค้นหา วิเคราะห์ ให้คะแนนความรุนแรง (CVSS) และจัดลำดับช่องโหว่ก่อนถูกโจมตี
     ▼
(ขั้นต่อไป) Exploitation → โจมตีจริงเพื่อเข้ายึดระบบ
```

---

## ส่วนที่ 1: รวมนิยามสำคัญ "... คืออะไร?" (ต้องแม่นทุกคำ!)

### Lecture 1: Information & Cyber Security + Footprinting
- **Cyber Security:** ปกป้อง **ระบบคอมพิวเตอร์ เครือข่าย และโปรแกรม** จากการโจมตีทางดิจิทัล
- **Information Security (InfoSec):** ปกป้อง **ข้อมูลทั้งรูปแบบดิจิทัลและกายภาพ** จากการเข้าถึง เปิดเผย แก้ไข หรือทำลายโดยไม่ได้รับอนุญาต
- **CIA Triad:** **Confidentiality** (ความลับ), **Integrity** (ความถูกต้องครบถ้วน), **Availability** (ความพร้อมใช้งาน)
- **Footprinting / Reconnaissance:** **ขั้นแรกของ Ethical Hacking** รวบรวมข้อมูลเป้าหมายให้มากที่สุดก่อนโจมตี
- **Passive vs. Active Recon:** **Passive** ไม่ติดต่อเป้าหมายโดยตรง (เนียน เช่น Google Dorks, WHOIS, Shodan) / **Active** ติดต่อโดยตรง (ได้ข้อมูลละเอียดแต่เสี่ยงโดนจับ เช่น Ping, Nmap)
- **OSINT (Open Source Intelligence):** ข่าวกรองจาก **แหล่งข้อมูลสาธารณะ**
- **WHOIS:** ฐานข้อมูลสาธารณะดูข้อมูลการจดทะเบียนโดเมนและ IP
- **DNS:** "สมุดโทรศัพท์ของอินเทอร์เน็ต" แปลงชื่อโดเมน → IP (`A`, `AAAA`, `MX`, `NS`, `TXT`, `CNAME`, `PTR`, `SOA`)
- **Google Dorking:** ใช้คำสั่งค้นหาขั้นสูง (`site:`, `filetype:`, `intitle:`, `inurl:`, `intext:`, `cache:`) หาไฟล์ลับหรือข้อมูลรั่ว
- **Social Media Enumeration:** ดึงข้อมูลจากโซเชียล (LinkedIn, Facebook, GitHub) มาสร้างโปรไฟล์เป้าหมาย
- **Email Harvesting:** เก็บรวบรวมอีเมลองค์กร (`theHarvester -d <domain> -b google`, `hunter.io`)
- **Metadata Extraction:** ดึง **ข้อมูลซ่อนในไฟล์** (GPS, รุ่นกล้อง, ชื่อผู้สร้าง, บริษัท, ซอฟต์แวร์) ด้วย **`exiftool`** และ **`FOCA`**
- **Shodan vs. Censys:** **Shodan** ค้นหาอุปกรณ์ IoT/กล้อง/Router/SCADA บนเน็ต (*"Google is for websites. Shodan is for devices."*) / **Censys** เน้นใบรับรอง **SSL/TLS, HTTPS** และการสแกนขนาดใหญ่
- **Competitive Intelligence:** ดู Tech Stack จาก **Job Postings**, **BuiltWith / Wappalyzer**, และ **Crunchbase / LinkedIn**

### Lecture 2: Network Scanning *(อาจารย์เก็งออกสอบตรงๆ!)*
- **Network Scanning:** กระบวนการ **ส่งแพ็กเก็ตตรวจสอบเครือข่าย (Active Probing)** เพื่อหา **Live Hosts**, **Open Ports**, **Services & Versions**, **OS** และ **Firewall**
- **Host Discovery:** **ขั้นแรกของการสแกน** เพื่อหาว่าเครื่องใดออนไลน์อยู่
- **Ping Sweep:** ส่ง **ICMP Echo Request** ไปหลาย IP รอ Echo Reply (`nmap -sn`, `fping -a -g`) — พลาดได้ถ้า ICMP ถูกบล็อก
- **ARP Scan:** ใช้ **ARP** (แปลง IP → MAC) ในวง **LAN** — **ทำงานได้แม้ ICMP ถูกบล็อก** (`sudo arp-scan`)
- **Port Scanning:** เคาะประตูทางดิจิทัลดูว่าพอร์ตไหนเปิด รันบริการอะไร
- **TCP 3-Way Handshake:** `SYN` → `SYN-ACK` → `ACK`
- **SYN Scan (`-sS`):** **Half-Open / Stealth Scan** — ส่ง `SYN` → ได้ `SYN-ACK` → ส่ง `RST` ตัดสาย (พอร์ตปิดตอบ `RST`)
- **ACK Scan (`-sA`):** **ไม่เช็ก Open/Closed!** ใช้ **เช็กกฎ Firewall** (ตอบ `RST` = Unfiltered, ไม่ตอบ = Filtered)
- **XMAS Scan (`-sX`):** เปิด 3 Flag **`FIN + PSH + URG`** (พอร์ตปิดตอบ `RST`, ไม่ตอบ = `Open|Filtered`)
- **NULL Scan (`-sN`):** **ไม่เปิด Flag ใดเลย** (พอร์ตปิดตอบ `RST`, ไม่ตอบ = `Open|Filtered`) พรางตัวสูงมาก
- **Banner Grabbing:** ดึงป้ายชื่อซอฟต์แวร์/เวอร์ชันของเซิร์ฟเวอร์ — **Passive** (`Wireshark`, `tcpdump`) vs **Active** (`telnet`, `nc`, `curl -I`, `nmap -sV`)
- **ป้องกัน Banner Grabbing:** Apache (`ServerTokens Prod`, `ServerSignature Off`), Nginx (`server_tokens off;`), Firewall, IDS, อัปเดตซอฟต์แวร์
- **Nmap / Zenmap:** Nmap = Network Mapper ("Swiss Army Knife for hackers") / **Zenmap** = Official **GUI** ของ Nmap
- **Firewall Evasion:** หลบหลีก Firewall ด้วย **Fragmentation (`-f`)**, **Timing**, **Decoy Scans (`-D`)**, **Spoofed IP**, **Custom Packets**, **Source Port Manipulation (`--source-port 53/443`)**

### Lecture 3a: Enumeration
- **Enumeration:** **เชื่อมต่อเข้าหาเป้าหมายโดยตรง** เพื่อดึงข้อมูลเชิงลึกที่มีโครงสร้าง (Usernames, Groups, Shares, Routing Tables, DNS, SNMP, LDAP) — **รุกล้ำและเสี่ยงโดนจับกว่า Scanning**
- **NetBIOS (`137-139`) & SMB (`445/139`):** แชร์ไฟล์/เครื่องพิมพ์ Windows — ช่องโหว่คือ **Null Session** (เข้าโดยไม่ใส่รหัส) / เครื่องมือ `enum4linux`, `smbclient`
- **SNMP (`161/162 UDP`):** มอนิเตอร์อุปกรณ์เครือข่าย มี **MIB** และ **OID** — จุดอ่อนคือ Community String ค่าเริ่มต้น (`public`, `private`) ใน v1/v2c → แก้ด้วย **SNMPv3** / เครื่องมือ `snmpwalk`
- **LDAP (`389` / `LDAPS 636`):** สืบค้น Active Directory / เครื่องมือ `ldapsearch`
- **DNS Enumeration (`53`):** **DNS Zone Transfer (`AXFR`, TCP 53)** โหลดแผนผัง DNS ทั้งหมดหากตั้งค่าพลาด (`dig @ns domain axfr`, `host -l`)
- **NFS (`2049` / RPC `111`):** แชร์ไฟล์ Linux/Unix — ดูด้วย `showmount -e` / ระวัง wildcard `*` และ `no_root_squash`
- **SMTP (`25`):** เช็ก User อีเมลด้วยคำสั่ง **`VRFY`**, **`EXPN`**, **`RCPT TO`**
- **NTP (`123 UDP`):** เทียบเวลาเครือข่าย ดึงรายชื่อเครื่องลูกข่าย (`ntpq`)

### Lecture 3b: Vulnerability Assessment (VA)
- **Vulnerability:** จุดอ่อน/ช่องว่างในระบบ (เช่น ซอฟต์แวร์เก่า, รหัสเริ่มต้น, Misconfig, SQLi/XSS, ไม่เข้ารหัส)
- **Threat / Exploit / Risk:** **Threat** = ผู้/สิ่งคุกคาม, **Exploit** = วิธี/โค้ดเจาะช่องโหว่, **Risk** = โอกาสและผลกระทบ ($\text{Threat} \times \text{Vulnerability} \times \text{Impact}$)
- **Vulnerability Assessment (VA):** ค้นหา วิเคราะห์ จำแนก และจัดลำดับช่องโหว่ **ก่อนถูกโจมตี** (เน้น **กว้าง / Breadth**, ไม่เจาะจริง) ต่างจาก **PenTest** (เน้น **ลึก / Depth**, ลงมือ Exploit จริง)
- **Credentialed vs. Non-Credentialed Scan:** **Credentialed** ใส่รหัสผ่าน (มุมมองคนใน ลึกและแม่นกว่า) / **Non-Credentialed** ไม่ใส่รหัส (มุมมองแฮกเกอร์ภายนอก)
- **CVE / CWE / CVSS / NVD:** **CVE** = รหัสประจำตัวช่องโหว่เฉพาะตัว, **CWE** = หมวดหมู่จุดอ่อนต้นเหตุ, **CVSS** = คะแนนความรุนแรง 0.0–10.0, **NVD** = ฐานข้อมูลช่องโหว่ของ NIST
- **เครื่องมือ VA:** `Nessus`, `OpenVAS`, `Nmap NSE (--script vuln)`, `Nikto` (Web Server), `OWASP ZAP` / `Burp Suite` (Web App)
- **False Positive vs. False Negative:** **False Positive** = แจ้งว่ามีทั้งที่ไม่มี / **False Negative** = **หาไม่เจอทั้งที่มีจริง (อันตรายที่สุด!)**

---

## ส่วนที่ 2: ตารางเปรียบเทียบยอดฮิต (ออกข้อกากบาทบ่อย!)

### เทคนิค Port Scanning 4 แบบ
| เทคนิค | TCP Flags | Nmap | เช็ก Open ได้ไหม? | Stealth | คีย์เวิร์ดจำสอบ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SYN** | `SYN` | `-sS` | ได้ (`SYN-ACK`) | High | **Half-Open Scan** |
| **ACK** | `ACK` | `-sA` | **ไม่ได้** | Medium | **เช็กกฎ Firewall** |
| **XMAS** | `FIN, PSH, URG` | `-sX` | บางกรณี (`Open\|Filtered`) | Stealthy | **เปิด 3 Flag** |
| **NULL** | **None** | `-sN` | บางกรณี (`Open\|Filtered`) | Very High | **ไม่เปิด Flag เลย** |

> **ระวัง:** `-sN` (N ใหญ่) = **NULL Scan** | `-sn` (n เล็ก) = **Ping Sweep**

### ช่วงคะแนน CVSS v3.x
| Severity | None | Low | Medium | High | Critical |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Score** | `0.0` | `0.1 – 3.9` | `4.0 – 6.9` | `7.0 – 8.9` | `9.0 – 10.0` |

### Scanning vs. Enumeration & VA vs. PenTest
| คู่เปรียบเทียบ | ฝั่งซ้าย | ฝั่งขวา |
| :--- | :--- | :--- |
| **Scanning vs. Enumeration** | หา Host / Port / Service / OS (รุกล้ำต่ำ–กลาง) | เชื่อมต่อดึง User / Shares / Configs (รุกล้ำสูง) |
| **VA vs. PenTest** | เน้น **กว้าง** ค้นหาและจัดลำดับช่องโหว่ (ไม่เจาะจริง) | เน้น **ลึก** ลงมือ **Exploit** จริง |

---

## ส่วนที่ 3: โพยข้อเติมคำ (คำย่อ / พอร์ต / เครื่องมือ)

### พอร์ตมาตรฐานที่ต้องจำ
`21` FTP | `22` SSH | `25` SMTP | `53` DNS (`AXFR` TCP) | `80` HTTP | `111` RPC | `123` NTP | `137-139` NetBIOS | `161/162` SNMP | `389/636` LDAP/LDAPS | `443` HTTPS | `445` SMB | `2049` NFS

### คำย่อสำคัญ
- **CIA** = Confidentiality, Integrity, Availability
- **OSINT** = Open Source Intelligence
- **ICMP** = Internet Control Message Protocol | **ARP** = Address Resolution Protocol
- **SMB** = Server Message Block | **SNMP** = Simple Network Management Protocol | **MIB/OID** = Management Information Base / Object Identifier
- **LDAP** = Lightweight Directory Access Protocol | **NFS** = Network File System | **SMTP** = Simple Mail Transfer Protocol
- **CVE** = Common Vulnerabilities and Exposures | **CWE** = Common Weakness Enumeration | **CVSS** = Common Vulnerability Scoring System | **NVD** = National Vulnerability Database

### คำสั่ง & เครื่องมือเด่น
| เครื่องมือ / คำสั่ง | หน้าที่ |
| :--- | :--- |
| `theHarvester` / `hunter.io` | Email Harvesting |
| `exiftool` / `FOCA` | Metadata Extraction |
| `Shodan` / `Censys` | ค้นหาอุปกรณ์ IoT / SSL-TLS |
| `BuiltWith` / `Wappalyzer` | ดู Tech Stack เว็บไซต์ |
| `nmap -sn` / `arp-scan` | ค้นหา Live Hosts (Ping Sweep / ARP Scan) |
| `nmap -sV` / `-O` / `-A` / `-F` | Service Version / OS / Aggressive / Fast (100 ports) |
| `nmap -f` / `-D` / `--source-port 443` | Firewall Evasion (Fragment / Decoy / Source Port) |
| `curl -I`, `telnet`, `nc` / `Wireshark` | Active / Passive Banner Grabbing |
| `enum4linux`, `smbclient` | SMB Enumeration |
| `snmpwalk` / `ldapsearch` / `showmount -e` | SNMP / LDAP / NFS Enumeration |
| `dig @ns domain axfr` / `host -l` | DNS Zone Transfer |
| `Nessus`, `OpenVAS`, `Nikto`, `OWASP ZAP` | Vulnerability Assessment Tools |

---

## ส่วนที่ 4: เช็กความแม่นด่วน (15 กากบาท + 12 เติมคำ)

### กากบาท (15 ข้อ)
1. ความต่างของ Cyber Security กับ InfoSec? — A. InfoSec เฉพาะกระดาษ | B. Cyber เน้นระบบดิจิทัล, InfoSec ครอบคลุมทั้งดิจิทัลและกายภาพ | C. เหมือนกัน | D. ใช้เฉพาะภาครัฐ
2. ข้อใดคือ Passive Reconnaissance? — A. `nmap -sS` | B. Telnet Banner Grabbing | C. Google Dorks, WHOIS, Shodan | D. Ping Sweep
3. Google Dork ใดใช้หานามสกุลไฟล์? — A. `site:` | B. `intitle:` | C. `filetype:` | D. `inurl:`
4. เครื่องมือใดดึง Metadata จาก PDF/DOCX? — A. `FOCA` & `exiftool` | B. `Zenmap` | C. `arp-scan` | D. `Nikto`
5. "Google is for websites. ______ is for devices." — A. Maltego | B. Shodan | C. Hunter.io | D. Wappalyzer
6. **Network Scanning** คืออะไร? — A. หาข้อมูลใน LinkedIn | B. ส่งแพ็กเก็ตตรวจหา Live Hosts, Open Ports, Services และ OS | C. เจาะด้วย Metasploit | D. สร้าง SSL Cert
7. ข้อใดคือ **Half-Open Scan**? — A. `-sT` | B. SYN Scan (`-sS`) | C. ACK Scan (`-sA`) | D. NULL Scan (`-sN`)
8. การสแกนใดใช้เช็กกฎ Firewall (ไม่เช็ก Open/Closed)? — A. SYN | B. XMAS | C. ACK | D. Ping Sweep
9. XMAS Scan เปิด TCP Flags ใด? — A. SYN, ACK | B. FIN, PSH, URG | C. RST, SYN, FIN | D. ไม่มีเลย
10. ข้อดีของ ARP Scan ใน LAN คือ? — A. สแกนข้ามโลกได้ | B. ทำงานได้แม้ ICMP ถูกบล็อก | C. ดึงรหัส AD ได้ | D. ไม่ต้องใช้สิทธิ์ root
11. ข้อใดคือ Passive Banner Grabbing? — A. `curl -I` | B. `nmap -sV` | C. `Wireshark` / `tcpdump` | D. `nc <IP> 80`
12. `nmap -f` คือเทคนิค Evasion แบบใด? — A. Decoy | B. Packet Fragmentation | C. Source Port | D. IP Spoofing
13. จุดประสงค์หลักของ Enumeration คือ? — A. หา Live Host | B. เชื่อมต่อดึงข้อมูลลึก (User, Shares, SNMP, DNS) | C. คำนวณ CVSS | D. เข้ารหัส AES
14. SNMP เวอร์ชันใดมี Authentication + Encryption? — A. v1 | B. v2c | C. v3 | D. AXFR
15. **False Negative** คืออะไร? — A. แจ้งว่ามีทั้งที่ไม่มี | B. **ไม่พบช่องโหว่ทั้งที่จริงมีอยู่** | C. พบช่องโหว่ถูกต้อง | D. สแกนเนอร์ค้าง

### เติมคำ (12 ข้อ)
1. CIA Triad: Confidentiality, Integrity และ `____________`
2. เครื่องมือ Email Harvesting (`-d domain -b google`) คือ `____________`
3. TCP 3-Way Handshake: `SYN` → `________` → `ACK`
4. การสแกนที่ไม่เปิด TCP Flag ใดเลยคือ `____________` Scan
5. Official GUI ของ Nmap ชื่อว่า `____________`
6. คำสั่ง Nmap ตรวจ Service & Version คือ `nmap ______ <IP>`
7. ป้องกัน Banner ใน Apache: `ServerTokens Prod` และ `________________`
8. การเข้า SMB Share โดยไม่ใส่รหัสเรียกว่า `____________`
9. Default Community String แบบอ่านอย่างเดียวของ SNMP คือ `____________`
10. คำขอ DNS Zone Transfer ชื่อว่า `____________`
11. รหัสช่องโหว่มาตรฐานเรียกว่า `______` / ระบบให้คะแนน 0.0–10.0 เรียกว่า `______`
12. คะแนน CVSS `9.0 – 10.0` คือระดับ `____________`

<details>
<summary><b>คลิกดูเฉลยทั้งหมด</b></summary>

- **กากบาท:** 1. **B** | 2. **C** | 3. **C** | 4. **A** | 5. **B** | 6. **B** | 7. **B** | 8. **C** | 9. **B** | 10. **B** | 11. **C** | 12. **B** | 13. **B** | 14. **C** | 15. **B**
- **เติมคำ:** 1. `Availability` | 2. `theHarvester` | 3. `SYN-ACK` | 4. `NULL` | 5. `Zenmap` | 6. `-sV` | 7. `ServerSignature Off` | 8. `Null Session` | 9. `public` | 10. `AXFR` | 11. `CVE`, `CVSS` | 12. `Critical`

</details>
