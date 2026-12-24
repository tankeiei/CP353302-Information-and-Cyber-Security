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

## ซ้อมสอบย่อยด่วน 20 ข้อ (ทำเสร็จแล้วนอนได้เลย!)

**ตอนที่ 1: กากบาท (12 ข้อ)**
1. ข้อใดต่างจากเพื่อน? — A. WHOIS | B. Google Dorks | C. Shodan | D. `nmap -sS`
2. ข้อมูลที่ซ่อนอยู่ในไฟล์รูปภาพหรือ PDF (เช่น GPS, ชื่อผู้สร้าง) เรียกว่าอะไร? — A. Banner | B. Metadata | C. MIB | D. Exploit
3. **Network Scanning** คืออะไร? — A. ดึงรายชื่อ User จาก AD | B. ส่งแพ็กเก็ตตรวจหา Live Hosts, Open Ports, Services และ OS | C. สืบประวัติบริษัทจาก Crunchbase | D. ให้คะแนนความรุนแรงช่องโหว่
4. การหาเครื่องที่ออนไลน์ในวง LAN โดย **ทำงานได้แม้เครื่องเป้าหมายจะบล็อก Ping (ICMP)** คือวิธีใด? — A. Ping Sweep | B. ARP Scan | C. DNS Zone Transfer | D. Banner Grabbing
5. การสแกนแบบใด **ไม่ได้เช็กว่าพอร์ตเปิดหรือปิด** แต่ใช้ **เช็กกฎ Firewall**? — A. SYN Scan | B. ACK Scan | C. XMAS Scan | D. NULL Scan
6. การสแกนที่เปิด Flag **`FIN + PSH + URG`** เรียกว่าอะไร? — A. SYN Scan | B. NULL Scan | C. XMAS Scan | D. Connect Scan
7. การใช้ `Wireshark` ดักฟังทราฟฟิกเพื่อดูเวอร์ชันเซิร์ฟเวอร์โดยไม่ส่งคำขอตรงๆ คืออะไร? — A. Passive Banner Grabbing | B. Active Banner Grabbing | C. Firewall Evasion | D. Email Harvesting
8. **Enumeration** ต่างจาก **Scanning** อย่างไร? — A. Enumeration เชื่อมต่อระบบจริงเพื่อดึงข้อมูลเชิงลึก (User, Share, Config) และเสี่ยงถูกจับกว่า | B. Enumeration ไม่แตะเครื่องเป้าหมาย | C. Scanning รุกล้ำกว่า Enumeration | D. ทั้งสองอย่างเหมือนกัน
9. SNMP เวอร์ชันใดที่ปลอดภัยที่สุดเพราะมีการยืนยันตัวตนและการเข้ารหัส? — A. SNMPv1 | B. SNMPv2c | C. SNMPv3 | D. SNMP-AXFR
10. ข้อใดคือ **Vulnerability Assessment (VA)**? — A. ลงมือเจาะยึดเซิร์ฟเวอร์จริง | B. ค้นหา วิเคราะห์ และจัดลำดับความสำคัญของช่องโหว่ก่อนโดนแฮก | C. ปิดบัง IP ด้วย Decoy | D. เก็บอีเมลจาก LinkedIn
11. ข้อใดจับคู่ **CVE** และ **CWE** ได้ถูกต้อง? — A. CVE = คะแนน 0–10, CWE = รหัสช่องโหว่ | B. CVE = รหัสช่องโหว่เฉพาะตัว, CWE = หมวดหมู่ประเภทจุดอ่อนต้นเหตุ | C. เหมือนกัน | D. ใช้กับ Linux เท่านั้น
12. ผลสแกนแบบใด **อันตรายที่สุด** ต่อองค์กร? — A. True Positive | B. True Negative | C. False Positive | D. False Negative

**ตอนที่ 2: เติมคำสั้นๆ (8 ข้อ)**
1. หลัก CIA Triad ได้แก่ Confidentiality, Integrity และ `____________`
2. กระบวนการ TCP 3-Way Handshake คือ `SYN` → `________` → `ACK`
3. การสแกนแบบ **Half-Open Scan** ใช้คำสั่ง Nmap คือ `nmap ______ <IP>` และ GUI อย่างเป็นทางการของ Nmap ชื่อว่า `____________`
4. การสแกนพอร์ตที่ **ไม่เปิด TCP Flag ใดเลย** เรียกว่า `____________` Scan
5. พอร์ตมาตรฐานของ **SMB** คือ `______` และของ **DNS** คือ `______`
6. ช่องโหว่ที่ยอมให้ต่อ SMB Share โดยไม่ต้องใส่รหัสเรียกว่า `____________` และคำขอดึง DNS ทั้งหมด (Zone Transfer) ชื่อว่า `____________`
7. โค้ดหรือวิธีการที่ใช้เจาะเข้าไปทางช่องโหว่เรียกว่า `____________`
8. คะแนน CVSS ระดับ **Critical** อยู่ในช่วง `____________`

<details>
<summary><b>คลิกดูเฉลย 20 ข้อ</b></summary>

- **กากบาท (12 ข้อ):**
  1. **D** (`nmap -sS` เป็น Active ส่วน A/B/C เป็น Passive)
  2. **B** (Metadata — ดึงด้วย `exiftool` / `FOCA`)
  3. **B** (นิยามของ Network Scanning)
  4. **B** (ARP Scan ทำงาน Layer 2 ในวง LAN ไม่สนการบล็อก ICMP)
  5. **B** (ACK Scan ใช้เช็ก Firewall)
  6. **C** (XMAS Scan = `FIN + PSH + URG`)
  7. **A** (Passive Banner Grabbing)
  8. **A** (Enumeration ดึงข้อมูลลึกและรุกล้ำกว่า Scanning)
  9. **C** (SNMPv3)
  10. **B** (VA = ค้นหา วิเคราะห์ จัดลำดับ ไม่เจาะจริง)
  11. **B** (CVE = รหัสช่องโหว่เฉพาะตัว, CWE = หมวดจุดอ่อนต้นเหตุ)
  12. **D** (False Negative = มีช่องโหว่จริงแต่หาไม่เจอ อันตรายสุด!)
- **เติมคำ (8 ข้อ):**
  1. `Availability`
  2. `SYN-ACK`
  3. `-sS`, `Zenmap`
  4. `NULL`
  5. `445`, `53`
  6. `Null Session`, `AXFR`
  7. `Exploit`
  8. `9.0 – 10.0`

</details>
