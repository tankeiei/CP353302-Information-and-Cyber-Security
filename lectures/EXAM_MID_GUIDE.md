# สรุปสอบฉบับกลาง (อ่านรวบรัด ~1 ชั่วโมง เก็บครบสอบย่อย) — CP353 302

> **เหมาะสำหรับ:** อ่านคืนก่อนสอบย่อย (1–2 ชม.) เน้น **เข้าใจความหมายและแยกความแตกต่างให้ขาด** ตัดโค้ด/Syntax ยาวๆ ทิ้ง เหลือเฉพาะสิ่งที่ออกข้อสอบกากบาทและเติมคำจริง!
> **สลับเวอร์ชัน:** [ฉบับละเอียดเต็ม (`EXAM_STUDY_GUIDE.md`)](./EXAM_STUDY_GUIDE.md) | [ฉบับย่อหน้าเดียว (`EXAM_QUICK_SUMMARY.md`)](./EXAM_QUICK_SUMMARY.md)

---

## เริ่มจากภาพใหญ่ 1 ภาพ (จำให้ขึ้นใจใน 1 นาที)

เนื้อหาทั้ง 4 เลคเชอร์คือ **4 ขั้นตอนต่อเนื่องของ Ethical Hacking** เปรียบเหมือนการตรวจสอบความปลอดภัยของตึก:

| ขั้นที่ | เลคเชอร์ | ชื่อขั้นตอน | เปรียบเทียบง่ายๆ | สิ่งที่ได้จากขั้นนี้ |
| :---: | :--- | :--- | :--- | :--- |
| **1** | Lecture 1 | **Footprinting / Reconnaissance** | ยืนส่องตึกจากฝั่งตรงข้าม + เสิร์ชประวัติในเน็ต | ชื่อโดเมน, IP, อีเมล, พนักงาน, เทคโนโลยี |
| **2** | Lecture 2 | **Network Scanning** *(อาจารย์เก็ง!)* | เดินไปเคาะประตู-หน้าต่างดูว่าบานไหนเปิดอยู่ | เครื่องที่ออนไลน์, พอร์ตเปิด, Service/Version, OS, Firewall |
| **3** | Lecture 3a | **Enumeration** | แง้มประตูเข้าไปถามรายละเอียดข้างใน | รายชื่อ User, โฟลเดอร์แชร์, ข้อมูล SNMP/LDAP/DNS |
| **4** | Lecture 3b | **Vulnerability Assessment (VA)** | จดลิสต์จุดอ่อนทั้งหมดแล้วให้คะแนนความอันตราย | รายการช่องโหว่ + คะแนน CVSS + ลำดับการซ่อม |

> *ขั้นต่อไปคือ **Exploitation** (ลงมือเจาะจริง) — จำไว้ว่า **VA ไม่เจาะจริง** แต่ **PenTest เจาะจริง***

---

## บทที่ 1: Information & Cyber Security + Footprinting / OSINT

### 1.1 ความหมายพื้นฐานที่ต้องแยกให้ออก
- **Cyber Security vs. Information Security (InfoSec):**
  - **Cyber Security** = ปกป้อง **โลกดิจิทัล** (คอมพิวเตอร์ เครือข่าย โปรแกรม) จากการโจมตีทางไซเบอร์
  - **Information Security** = ปกป้อง **ข้อมูลทั้งดิจิทัลและกายภาพ** (รวมถึงกระดาษ แฟ้ม บัตร) → *InfoSec กว้างกว่า Cyber Security*
- **CIA Triad (หัวใจความปลอดภัยข้อมูล 3 อย่าง):**
  - **C — Confidentiality (ความลับ):** คนไม่มีสิทธิ์ห้ามดู (เช่น เข้ารหัส, ใส่รหัสผ่าน)
  - **I — Integrity (ความถูกต้อง):** ห้ามแอบแก้/ดัดแปลงข้อมูล
  - **A — Availability (ความพร้อมใช้):** ระบบต้องเปิดใช้งานได้ตลอดเมื่อคนมีสิทธิ์ต้องการ (ไม่ล่มจาก DDoS)

### 1.2 Footprinting & Passive vs. Active Recon
- **Footprinting (Reconnaissance)** คือ **ขั้นแรกสุด** ของการแฮกอย่างมีจริยธรรม เพื่อรวบรวมข้อมูลเป้าหมายให้มากที่สุดก่อนลงมือ
- **Passive vs. Active Reconnaissance:**
  - **Passive (เชิงรับ):** เก็บข้อมูลจากแหล่งสาธารณะ **ไม่ติดต่อเครื่องเป้าหมายโดยตรง** → แทบไม่ทิ้งรอย ไม่โดนจับ (เช่น Google, WHOIS, Social Media, Shodan)
  - **Active (เชิงรุก):** **ส่งแพ็กเก็ตติดต่อเป้าหมายโดยตรง** → ได้ข้อมูลละเอียดและสดใหม่กว่า แต่เสี่ยงโดน Firewall/IDS จับและทิ้ง Log (เช่น Ping, Nmap, Banner Grabbing)

### 1.3 ศัพท์และเครื่องมือ OSINT ที่ต้องจำ (จำแค่ "ชื่อ → ใช้ทำอะไร")
- **OSINT (Open Source Intelligence):** การหาข่าวกรองจาก **แหล่งเปิดสาธารณะ**
- **WHOIS:** ดูข้อมูลการจดทะเบียนโดเมนและ IP (ใครเป็นเจ้าของ จดเมื่อไหร่ Name Server คืออะไร)
- **DNS (Domain Name System):** "สมุดโทรศัพท์ของอินเทอร์เน็ต" แปลงชื่อโดเมนเป็น IP
  - *Record ที่ควรคุ้นตา:* `A` (IPv4), `AAAA` (IPv6), `MX` (เมลเซิร์ฟเวอร์), `NS` (DNS หลัก), `TXT` (ข้อความ/SPF)
- **Google Dorking:** ใช้คำสั่งค้นหาพิเศษของ Google หาไฟล์ลับ/หน้าล็อกอินที่หลุดออกมา
  - จำ 4 ตัวหลัก: **`site:`** (จำกัดเว็บ), **`filetype:`** (หานามสกุลไฟล์ เช่น PDF/XLS), **`intitle:`** (คำในชื่อหน้า เช่น `index of`), **`inurl:`** (คำใน URL เช่น `admin`)
- **Social Media Enumeration & Email Harvesting:**
  - สืบโครงสร้างบริษัท/พนักงานจาก LinkedIn, วันเกิด/พิกัดจาก Facebook, โค้ดรั่วจาก GitHub
  - **Email Harvesting** = กวาดอีเมลองค์กรไปทำ Phishing → เครื่องมือเด่นคือ **`theHarvester`** และ **`hunter.io`**
- **Metadata Extraction:**
  - **Metadata** = **ข้อมูลที่ซ่อนอยู่ในไฟล์** (รูป/PDF/DOCX) เช่น พิกัด GPS, รุ่นกล้อง, ชื่อผู้สร้าง, ชื่อบริษัท, เวอร์ชันโปรแกรม
  - เครื่องมือเด่น: **`exiftool`** (พิมพ์คำสั่ง) และ **`FOCA`** (แบบ GUI ลากไฟล์ PDF/DOC ลงไปดูได้เลย)
- **Shodan vs. Censys (Device Discovery):**
  - **`Shodan`**: *"Google ใช้หาเว็บ แต่ Shodan ใช้หาอุปกรณ์ที่ต่อเน็ต"* (กล้องวงจรปิด, IoT, Router, SCADA)
  - **`Censys`**: คล้าย Shodan แต่ **เน้นค้นหาใบรับรอง SSL/TLS และ HTTPS** (หา Cert หมดอายุ / Subdomain รั่ว)
- **Competitive Intelligence (สืบเชิงธุรกิจ):**
  - อ่าน **Job Postings** (ประกาศรับสมัครงานมักหลุดบอกว่าใช้ Tech อะไร)
  - ใช้ **`BuiltWith`** / **`Wappalyzer`** ส่อง **Tech Stack ของเว็บ** (Framework, Hosting, CDN/Firewall)
  - ใช้ **`Maltego`** วาดกราฟความสัมพันธ์ข้อมูล / **`Recon-ng`** ทำ Recon อัตโนมัติ

---

## บทที่ 2: Network Scanning *(จุดที่อาจารย์เก็งออกสอบ!)*

### 2.1 Network Scanning คืออะไร?
- **Network Scanning** คือ การส่งแพ็กเก็ตตรวจสอบเครือข่าย (**Active Probing**) เพื่อหา **5 อย่าง**:
  1. **Live Hosts** (เครื่องไหนเปิดอยู่)
  2. **Open Ports** (พอร์ตไหนเปิดรับการเชื่อมต่อ)
  3. **Services & Versions** (รันโปรแกรมอะไร เวอร์ชันไหน)
  4. **OS** (ใช้ Windows หรือ Linux รุ่นไหน)
  5. **Firewalls** (มีไฟร์วอลล์กั้นพอร์ตไหนไว้บ้าง)

### 2.2 ขั้นแรกของการสแกน: Host Discovery (Ping Sweep vs. ARP Scan)
ก่อนจะสแกนพอร์ต ต้องรู้ก่อนว่าเครื่องไหนออนไลน์อยู่:
- **Ping Sweep:** ส่ง **`ICMP Echo Request`** ไปหลายๆ IP แล้วรอ Echo Reply (`nmap -sn`, `fping`) → *ข้อเสีย: ถ้าเป้าหมายบล็อก Ping (ICMP) จะหาไม่เจอ*
- **ARP Scan:** ใช้โปรโตคอล **ARP** (แปลง IP → MAC Address) ในวง **LAN** → *ข้อดีที่ออกสอบบ่อย: **ทำงานได้แม้ ICMP ถูกบล็อก** และแม่นมากในวง LAN*

### 2.3 Port Scanning 4 เทคนิคหลัก (ออกกากบาทชัวร์ — จำตารางนี้ให้แม่น!)
เริ่มจากจำ **TCP 3-Way Handshake** ก่อน: **`SYN` → `SYN-ACK` → `ACK`** (และถ้าพอร์ตปิด เซิร์ฟเวอร์จะตอบ **`RST`** กลับมา)

| เทคนิค | ส่ง Flag อะไร | คำสั่ง Nmap | ตอบยังไง / ใช้ทำอะไร | เปรียบเทียบให้จำง่าย |
| :--- | :--- | :---: | :--- | :--- |
| **SYN Scan** | `SYN` | `-sS` | **Half-Open Scan:** พอร์ตเปิดตอบ `SYN-ACK` แล้วเราส่ง `RST` ตัดสาย (ไม่ส่ง ACK) | เคาะประตู พอคนแง้มหน้าต่างมาดู เราก็หายตัวไป |
| **ACK Scan** | `ACK` | `-sA` | **ไม่เช็ก Open/Closed!** ใช้ **ตรวจกฎ Firewall** (ตอบ `RST` = Unfiltered, เงียบ = Filtered) | ตะโกน "เฮ้!" ถ้าคนตะโกนด่ากลับ (`RST`) = ไม่มี รปภ. / ถ้าเงียบ = มี รปภ. (Firewall) |
| **XMAS Scan** | `FIN, PSH, URG` | `-sX` | เปิด 3 Flag พร้อมกัน (ปิดตอบ `RST`, เงียบ = `Open\|Filtered`) | กดกริ่ง+ปาหิน+ตะโกนพร้อมกัน เหมือนไฟต้นคริสต์มาส |
| **NULL Scan** | **ไม่มี (None)** | `-sN` | ไม่เปิด Flag เลย พรางตัวสูงมาก (ปิดตอบ `RST`, เงียบ = `Open\|Filtered`) | แอบแปะกระดาษเปล่าไว้หน้าประตู |

> **ระวังโดนหลอก!** `-sN` (N พิมพ์ใหญ่) = **NULL Scan** | `-sn` (n พิมพ์เล็ก) = **Ping Sweep**

### 2.4 Banner Grabbing, Nmap/Zenmap & Firewall Evasion
- **Banner Grabbing คืออะไร?** การดึง "ป้ายชื่อและเวอร์ชันซอฟต์แวร์" จากเซิร์ฟเวอร์ (เช่น `Apache/2.4.29`) เพื่อเอาไปค้นหาช่องโหว่/Exploit ที่ตรงเวอร์ชัน
  - **Passive Banner Grabbing:** ดักฟังเฉยๆ ไม่ส่งคำขอตรงๆ (`Wireshark`, `tcpdump`) → เนียนแต่ช้า
  - **Active Banner Grabbing:** ถามเซิร์ฟเวอร์ตรงๆ (`telnet`, `nc`, `curl -I`, `nmap -sV`) → เร็วแต่โดนจับได้
  - **วิธีป้องกัน:** ปิด Banner (Apache: `ServerTokens Prod` & `ServerSignature Off` / Nginx: `server_tokens off;`), ใช้ Firewall, ติดตั้ง IDS, อัปเดตโปรแกรม
- **Nmap & Zenmap:**
  - **Nmap (Network Mapper):** เครื่องมือสแกนสารพัดประโยชน์ (*"Swiss Army Knife for hackers"*)
  - **Zenmap:** **หน้าจอ GUI อย่างเป็นทางการของ Nmap** (ใช้งานง่าย ไม่ต้องจำคำสั่งยาวๆ และดูแผนผังกราฟิกได้)
  - *Flag ที่รู้ไว้ไม่เสียหาย:* `-sV` (เช็กเวอร์ชัน), `-O` (เช็ก OS), `-A` (สแกนจัดเต็ม), `-F` (Fast 100 พอร์ต), `-sT` (TCP Connect เต็มรูปแบบ)
- **Firewall Evasion (เทคนิคหลบ Firewall):** จำแค่ความหมายของ 4 ตัวเด่น:
  - **Fragmentation (`-f`):** หั่นแพ็กเก็ตเป็นชิ้นเล็กๆ ให้ Firewall งง
  - **Decoy Scan (`-D`):** ยิง IP ปลอมหลายตัวปนกับ IP จริง (`ME`) เพื่อพรางตัว
  - **Timing:** ส่งช้าๆ ("low and slow") ไม่ให้สัญญาณเตือนดัง
  - **Source Port Manipulation:** ปลอมพอร์ตต้นทางเป็นพอร์ตที่มักได้รับอนุญาต เช่น **`53` (DNS)** หรือ **`443` (HTTPS)**

---

## บทที่ 3: Enumeration (Lecture 3a)

### 3.1 Enumeration คืออะไร? ต่างจาก Scanning ยังไง?
- **Enumeration** คือ การ **เชื่อมต่อเข้าหาเป้าหมายอย่างจริงจัง (Active Connection)** เพื่อดึง **ข้อมูลเชิงลึกที่มีโครงสร้าง** ออกมา เช่น **รายชื่อผู้ใช้ (Users), กลุ่ม (Groups), โฟลเดอร์แชร์ (Shares), ข้อมูล DNS/SNMP/LDAP**
- **จุดต่าง:** **Scanning** แค่เช็กเปลือกนอก (เครื่องเปิดไหม พอร์ตเปิดไหม) ส่วน **Enumeration** เจาะเข้าไปถามไส้ใน → **รุกล้ำกว่าและมีโอกาสถูกจับได้สูงกว่ามาก!**

### 3.2 โปรโตคอลและจุดอ่อนที่ออกสอบบ่อย (จำแค่ "พอร์ต + จุดอ่อน + วิธีแก้")
| โปรโตคอล | พอร์ต | ใช้ทำอะไร | จุดอ่อนคลาสสิก / สิ่งที่แฮกเกอร์ดึงได้ | วิธีป้องกันสำคัญ |
| :--- | :---: | :--- | :--- | :--- |
| **NetBIOS** | `137–139` | สื่อสารชื่อเครื่องใน LAN (Windows) | ชื่อเครื่อง, Workgroup/Domain, ผู้ใช้ที่ล็อกอิน | ปิดหากไม่ใช้ / บล็อกพอร์ต |
| **SMB** | **`445`** (`139`) | แชร์ไฟล์/เครื่องพิมพ์ (Windows/Samba) | **Null Session** (ต่อได้โดยไม่ใส่รหัส!) ดึง Share/User (`enum4linux`, `smbclient`) | **ปิด Null Session**, ใช้ SMBv3 |
| **SNMP** | **`161`** (`162` UDP) | มอนิเตอร์อุปกรณ์เครือข่าย (มี **MIB** และ **OID**) | Community String ค่าเริ่มต้น **`public`** (อ่าน) / **`private`** (อ่าน-เขียน) และไม่เข้ารหัสใน v1/v2c (`snmpwalk`) | อัปเกรดเป็น **SNMPv3** (ยืนยันตัวตน + เข้ารหัส) |
| **LDAP** | **`389`** (`636` LDAPS) | สืบค้นสมุดรายชื่อองค์กร (**Active Directory**) | Anonymous Bind ดึงรายชื่อพนักงาน อีเมล แผนก กลุ่ม Admin (`ldapsearch`) | ปิด Anonymous Bind, ใช้ **LDAPS (636)** |
| **DNS** | **`53`** | แปลงชื่อโดเมน ↔ IP | **DNS Zone Transfer (`AXFR`, TCP 53)** โหลดรายชื่อเครื่องทั้งองค์กรในคำสั่งเดียว (`dig ... axfr`, `host -l`) | **ปิด Zone Transfer** ให้เฉพาะ Secondary DNS |
| **NFS** | **`2049`** (`111` RPC) | แชร์โฟลเดอร์ของ **Linux/Unix** | แชร์เปิดกว้าง (`*`) หรือเปิด **`no_root_squash`** (`showmount -e`) | จำกัด IP และใช้ `root_squash` |
| **SMTP** | **`25`** | ส่งอีเมล | ใช้คำสั่ง **`VRFY`**, **`EXPN`**, **`RCPT TO`** เช็กว่าอีเมล/User มีจริงไหม | ปิดคำสั่ง `VRFY` และ `EXPN` |
| **NTP** | **`123`** (UDP) | เทียบเวลาเครือข่าย | ดึงรายชื่อเครื่องลูกข่ายและ IP ภายใน (`ntpq`) | จำกัดสิทธิ์การ Query |

---

## บทที่ 4: Vulnerability Assessment (Lecture 3b)

### 4.1 แยก 4 คำนี้ให้ขาด (จำเรื่องบ้าน 10 วินาที ไม่มีวันลืม!)
- **Vulnerability (ช่องโหว่):** จุดอ่อนในระบบ *(เช่น ซอฟต์แวร์ไม่แพตช์, รหัสเริ่มต้น, SQLi/XSS)* = **หน้าต่างบ้านลืมล็อก**
- **Threat (ภัยคุกคาม):** สิ่ง/คนที่อาจมาโจมตี *(เช่น แฮกเกอร์, มัลแวร์)* = **โจรที่เดินอยู่หน้าบ้าน**
- **Exploit:** โค้ดหรือวิธีการที่ใช้เจาะช่องโหว่นั้นจริงๆ = **การปีนเข้าทางหน้าต่าง**
- **Risk (ความเสี่ยง):** โอกาสและผลกระทบความเสียหายหากถูกเจาะสำเร็จ = **โอกาสบ้านถูกยกเค้า**

### 4.2 Vulnerability Assessment (VA) vs. Penetration Testing (PenTest)
- **Vulnerability Assessment (VA)** คือ กระบวนการอย่างเป็นระบบในการ **ค้นหา วิเคราะห์ จำแนก และจัดลำดับความสำคัญของช่องโหว่** ก่อนโดนแฮก (ทำเพื่อป้องกันเชิงรุกและผ่านมาตรฐานอย่าง **PCI-DSS, HIPAA, ISO 27001, GDPR**)
- **ต่างจาก PenTest ยังไง? (ออกกากบาทบ่อยสุด!):**
  - **VA** = เน้น **กว้าง (Breadth)** หาช่องโหว่ให้ครบแล้วจัดลำดับ (**ไม่เจาะจริง** ใช้เครื่องมืออัตโนมัติเป็นหลัก ทำบ่อย ถูกกว่า)
  - **PenTest** = เน้น **ลึก (Depth)** **ลงมือ Exploit จริง** เพื่อพิสูจน์ผลกระทบ (ใช้คนทำเป็นหลัก ทำเป็นระยะ แพงกว่า)
- **Credentialed vs. Non-Credentialed Scan:**
  - **Credentialed (Authenticated):** ใส่รหัสผ่านสแกน (มุมมองคนใน) → เห็นแพตช์และการตั้งค่าลึกกว่า แม่นยำกว่า
  - **Non-Credentialed (Unauthenticated):** ไม่ใส่รหัสผ่าน (มุมมองแฮกเกอร์ภายนอก) → เห็นเฉพาะพอร์ตที่เปิดออกนอก

### 4.3 มาตรฐานช่องโหว่ & เครื่องมือ VA & False Positive/Negative
- **4 คำย่อมาตรฐานช่องโหว่:**
  - **`CVE`** *(Common Vulnerabilities and Exposures)* = **รหัสประจำตัวช่องโหว่เฉพาะตัว** เช่น `CVE-2021-44228`
  - **`CWE`** *(Common Weakness Enumeration)* = **หมวดหมู่ประเภทจุดอ่อนต้นเหตุ** เช่น `CWE-89` (SQLi), `CWE-79` (XSS)
  - **`CVSS`** *(Common Vulnerability Scoring System)* = **คะแนนความรุนแรง `0.0 – 10.0`**:
    - `0.0` = None | `0.1–3.9` = Low | `4.0–6.9` = Medium | `7.0–8.9` = High | **`9.0–10.0` = Critical**
  - **`NVD`** *(National Vulnerability Database)* = ฐานข้อมูลช่องโหว่ของ NIST สหรัฐฯ ที่รวม CVE + คะแนน CVSS
- **เครื่องมือ VA ที่ต้องรู้จักชื่อ:**
  - **`Nessus`** (มาตรฐานอุตสาหกรรม) | **`OpenVAS`** (Open-source ฟรี) | **`Nmap NSE`** (`--script vuln`)
  - **`Nikto`** (สแกน **Web Server**) | **`OWASP ZAP`** & **`Burp Suite`** (สแกน **Web Application** เช่น SQLi/XSS)
- **False Positive vs. False Negative:**
  - **False Positive:** แจ้งว่ามีช่องโหว่ ทั้งที่จริง **ไม่มี** (เสียเวลาเช็ก)
  - **False Negative:** แจ้งว่าปลอดภัย ทั้งที่จริง **มีช่องโหว่อยู่!** → **อันตรายที่สุด!** เพราะทำให้ชะล่าใจและโดนแฮกได้

---

## ซ้อมสอบย่อยด่วน (Bilingual EN/TH + English Keywords ในคำตอบ)

> อาจารย์สอนและออกข้อสอบเป็น **ภาษาอังกฤษ** — ในเฉลยจะมี **`English Keywords`** สำคัญที่ต้องจำไว้ตอบและสังเกตในช้อยส์ครับ!

**ตอนที่ 1: Multiple Choice / กากบาท (12 ข้อ)**
1. **Which of the following is NOT Passive Reconnaissance?** *(ข้อใดไม่ใช่ Passive Recon?)*
   - A. WHOIS lookup | B. Google Dorks | C. Shodan | D. `nmap -sS`
2. **Hidden data inside files like images, PDFs, or DOCX (e.g., GPS, author, software version) is called _______.** *(ข้อมูลซ่อนในไฟล์เรียกว่า?)*
   - A. Banner | B. Metadata | C. MIB | D. Exploit
3. **What is Network Scanning?** *(Network Scanning คืออะไร?)*
   - A. Extracting usernames from Active Directory
   - B. Active probing of a network to discover live hosts, open ports, running services/versions, and OS
   - C. Gathering company growth info from Crunchbase
   - D. Scoring vulnerabilities from 0.0 to 10.0
4. **Which host discovery technique works inside a LAN even if ICMP (Ping) is blocked?** *(หาเครื่องออนไลน์ใน LAN ได้แม้ ICMP ถูกบล็อก)*
   - A. Ping Sweep | B. ARP Scan | C. DNS Zone Transfer | D. Banner Grabbing
5. **Which scan does NOT determine open/closed ports, but is used to identify firewall rules (filtered vs. unfiltered)?** *(ไม่เช็ก Open/Closed แต่เช็กกฎ Firewall)*
   - A. SYN Scan | B. ACK Scan | C. XMAS Scan | D. NULL Scan
6. **Which port scan sets the `FIN`, `PSH`, and `URG` TCP flags together?** *(เปิด Flag FIN+PSH+URG)*
   - A. SYN Scan | B. NULL Scan | C. XMAS Scan | D. TCP Connect Scan
7. **Using `Wireshark` or `tcpdump` to sniff network traffic for server versions without direct interaction is called _______.** *(ดักฟังหาเวอร์ชันโดยไม่ส่งคำขอตรงๆ)*
   - A. Passive Banner Grabbing | B. Active Banner Grabbing | C. Firewall Evasion | D. Email Harvesting
8. **How does Enumeration differ from Scanning?** *(Enumeration ต่างจาก Scanning อย่างไร?)*
   - A. Enumeration makes active connections to extract detailed info (users, shares, configs) and is more intrusive than Scanning
   - B. Enumeration never interacts with the target
   - C. Scanning is more intrusive than Enumeration
   - D. Both are identical
9. **Which SNMP version provides both authentication and encryption?** *(SNMP เวอร์ชันใดมีทั้งยืนยันตัวตนและเข้ารหัส?)*
   - A. SNMPv1 | B. SNMPv2c | C. SNMPv3 | D. SNMP-AXFR
10. **What is Vulnerability Assessment (VA)?** *(Vulnerability Assessment คืออะไร?)*
    - A. Actively exploiting vulnerabilities to take over a server
    - B. Systematic process of identifying, analyzing, classifying, and prioritizing vulnerabilities before attackers exploit them
    - C. Hiding the attacker's IP with decoy hosts
    - D. Harvesting company email addresses from LinkedIn
11. **Which pair correctly distinguishes CVE and CWE?** *(แยก CVE กับ CWE)*
    - A. CVE = 0–10 score, CWE = unique vulnerability ID
    - B. CVE = unique ID for a specific public vulnerability, CWE = category of root-cause weakness types
    - C. Both mean the exact same thing
    - D. Used only for Linux systems
12. **Which scanning result is the MOST dangerous for an organization?** *(ผลสแกนแบบใดอันตรายที่สุด?)*
    - A. True Positive | B. True Negative | C. False Positive | D. False Negative

**ตอนที่ 2: Fill-in-the-Blank / เติมคำภาษาอังกฤษ (8 ข้อ)**
1. The CIA Triad stands for Confidentiality, Integrity, and `____________`. *(หลัก 3 ประการความปลอดภัย)*
2. The TCP 3-Way Handshake sequence is `SYN` → `________` → `ACK`.
3. A **Half-Open Scan** uses `nmap ______ <IP>`, and the official GUI for Nmap is called `____________`.
4. A port scan that sends TCP packets with **no flags set** is called a `____________` Scan.
5. The default port for **SMB** (Direct) is `______`, and for **DNS** is `______`.
6. Connecting to an SMB share without credentials is called a `____________`, and requesting a full DNS database copy (Zone Transfer) uses `____________`.
7. A method, code, or tool used to take advantage of a vulnerability is called an `____________`. *(โค้ด/วิธีเจาะช่องโหว่)*
8. A **Critical** CVSS v3.x severity rating ranges from `____________`.

**ตอนที่ 3: Mini Short-Answer / ซ้อมตอบสั้นๆ เป็นภาษาอังกฤษ (5 ข้อเก็งสุด!)**
1. **What is Network Scanning?**
2. **What is the difference between Passive and Active Reconnaissance?**
3. **What is Enumeration?**
4. **What is the difference between Vulnerability Assessment (VA) and Penetration Testing (PenTest)?**
5. **What is the difference between False Positive and False Negative?**

<details>
<summary><b>คลิกดูเฉลยทั้งหมด (พร้อม English Keywords เก็บคะแนน)</b></summary>

- **ตอนที่ 1 — Multiple Choice (12 ข้อ):**
  1. **D** — Keywords: `Active Reconnaissance` (`nmap -sS` sends packets directly) vs `Passive` (WHOIS, Google Dorks, Shodan)
  2. **B** — Keywords: `Metadata` (extracted with `exiftool` / `FOCA`)
  3. **B** — Keywords: `Active probing`, `live hosts`, `open ports`, `services/versions`, `OS`
  4. **B** — Keywords: `ARP Scan` (`Address Resolution Protocol`, Layer 2 LAN, works when `ICMP blocked`)
  5. **B** — Keywords: `ACK Scan` (`-sA`), `firewall rules`, `filtered vs. unfiltered`
  6. **C** — Keywords: `XMAS Scan` (`-sX`), `FIN + PSH + URG`
  7. **A** — Keywords: `Passive Banner Grabbing` (`no direct interaction`, `sniffing`, `Wireshark`/`tcpdump`)
  8. **A** — Keywords: `active connections`, `detailed information` (`users`, `shares`, `configs`), `more intrusive`
  9. **C** — Keywords: `SNMPv3` (`authentication` + `encryption`)
  10. **B** — Keywords: `identify`, `analyze`, `classify`, `prioritize vulnerabilities` (no exploitation)
  11. **B** — Keywords: `CVE` = specific vulnerability ID, `CWE` = root-cause weakness category
  12. **D** — Keywords: `False Negative` (`missed real vulnerability`, false sense of security)

- **ตอนที่ 2 — Fill-in-the-Blank (8 ข้อ — เขียนเป็นภาษาอังกฤษ):**
  1. **`Availability`**
  2. **`SYN-ACK`** *(or `SYN+ACK`)*
  3. **`-sS`**, **`Zenmap`**
  4. **`NULL`** *(or `NULL Scan`)*
  5. **`445`**, **`53`**
  6. **`Null Session`**, **`AXFR`**
  7. **`Exploit`**
  8. **`9.0 – 10.0`** *(or `9.0-10.0`)*

- **ตอนที่ 3 — English Short-Answer Model + Keywords (เอาไปเขียนตอบได้เลย!):**
  1. **Network Scanning:** The process of **actively probing a network** to discover **live hosts**, **open ports**, **running services & versions**, **operating systems (OS)**, and **firewalls**.
     - *Must-have Keywords:* `active probing`, `live hosts`, `open ports`, `services/versions`, `OS`
  2. **Passive vs. Active Recon:** **Passive recon** gathers information from public sources **without directly interacting** with the target (low detection risk), while **Active recon** **directly interacts** with the target system (more detailed, higher detection risk).
     - *Must-have Keywords:* `without direct interaction` vs `direct interaction`, `detection risk`
  3. **Enumeration:** The process of **actively connecting** to a target system to extract **detailed, structured information** such as **usernames**, **groups**, **network shares**, **SNMP/LDAP/DNS records**, and **configurations**.
     - *Must-have Keywords:* `active connection`, `detailed information`, `usernames`, `shares`, `configurations`
  4. **VA vs. PenTest:** **Vulnerability Assessment (VA)** focuses on **breadth** — **identifying, classifying, and prioritizing** vulnerabilities **without exploiting** them; **Penetration Testing (PenTest)** focuses on **depth** — **actively exploiting** vulnerabilities to test real-world impact.
     - *Must-have Keywords:* `breadth` / `identify & prioritize` (VA) vs `depth` / `actively exploit` (PenTest)
  5. **False Positive vs. False Negative:** A **False Positive** reports a vulnerability that **does not exist**, while a **False Negative** **fails to detect a real vulnerability** (**most dangerous** because it leaves the system exposed).
     - *Must-have Keywords:* `does not exist` (False Positive) vs `fails to detect real vulnerability` / `most dangerous` (False Negative)

</details>
