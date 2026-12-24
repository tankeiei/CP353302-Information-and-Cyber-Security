# คู่มืออ่านสอบ & สรุปเนื้อหาละเอียดครบ 4 เลคเชอร์ — CP353 302 Information and Cyber Security

> **ขอบเขตการสอบ:** ตั้งแต่เรื่องแรกจนถึงเรื่องสุดท้าย ครบทั้ง 4 เลคเชอร์ (`Lecture 1`, `Lecture 2`, `Lecture 3a`, `Lecture 3b`)
> **ผู้สอน:** Asst. Prof. Dr. Arfat Ahmad Khan — College of Computing, Khon Kaen University
> **รูปแบบข้อสอบ:** ข้อสอบสั้นๆ เน้น **ข้อกากบาท (Multiple Choice)** + **ข้อเติมคำนิดหน่อย (Fill-in-the-Blank)** ส่วนใหญ่เป็น **การถามความหมาย (Definitions & Concepts)** เช่น *"Scanning คืออะไร?"*
> **สลับเวอร์ชัน:** [ฉบับกลางอ่านรวบรัด 1 ชม. (`EXAM_MID_GUIDE.md`)](./EXAM_MID_GUIDE.md) | [ฉบับย่อหน้าเดียว (`EXAM_QUICK_SUMMARY.md`)](./EXAM_QUICK_SUMMARY.md)

---

## สารบัญ (คลิกกระโดดไปอ่านแต่ละหัวข้อได้เลย)

1. [วิเคราะห์แนวข้อสอบสั้นๆ ของอาจารย์ (จะออกประมาณไหน?)](#1-วิเคราะห์แนวข้อสอบสั้นๆ-ของอาจารย์)
2. [ภาพรวมเชื่อมโยงทั้ง 4 เลคเชอร์ (Ethical Hacking Lifecycle)](#2-ภาพรวมเชื่อมโยงทั้ง-4-เลคเชอร์)
3. [Lecture 1: Information & Cyber Security + Footprinting / OSINT (อธิบายละเอียด)](#3-lecture-1-information--cyber-security--footprinting--osint)
4. [Lecture 2: Network Scanning (อธิบายละเอียด — จุดที่อาจารย์เก็ง!)](#4-lecture-2-network-scanning)
5. [Lecture 3a: Enumeration (อธิบายละเอียด)](#5-lecture-3a-enumeration)
6. [Lecture 3b: Vulnerability Assessment (อธิบายละเอียด)](#6-lecture-3b-vulnerability-assessment)
7. [โพยท่องจำ 5 นาทีก่อนเข้าห้องสอบ (คำย่อ / พอร์ต / เครื่องมือ / คำสั่ง)](#7-โพยท่องจำ-5-นาทีก่อนเข้าห้องสอบ)
8. [แนวข้อสอบจำลองสั้นๆ สไตล์อาจารย์ (กากบาท 25 ข้อ + เติมคำ 15 ข้อ + ถามความหมาย 10 ข้อ)](#8-แนวข้อสอบจำลองสั้นๆ-สไตล์อาจารย์)

---

## 1. วิเคราะห์แนวข้อสอบสั้นๆ ของอาจารย์

จากแนวทางการสอนในสไลด์ทั้ง 4 ชุดและคำใบ้จากอาจารย์ (*"Scanning คืออะไร → ออกสอบ"*, *"กากบาท + เติมคำนิดหน่อย"*, *"ออกตั้งแต่เรื่องแรกถึงเรื่องสุดท้าย เน้นถามความหมาย"*) คาดว่าข้อสอบสั้นๆ (ประมาณ 20–30 ข้อ) จะออกใน **5 รูปแบบหลัก** ดังนี้:

1. **ถามความหมายตรงๆ (Definition Questions — ออกเยอะสุด!):**
   - เช่น *"Network Scanning คืออะไร?"*, *"Footprinting คืออะไร?"*, *"Enumeration ต่างจาก Scanning อย่างไร?"*, *"Vulnerability Assessment คืออะไร?"*, *"OSINT คืออะไร?"*, *"Metadata คืออะไร?"*
2. **ถามแยกความแตกต่างระหว่างคู่คำศัพท์ (Comparison MCQ):**
   - เช่น *Cyber Security vs InfoSec*, *Passive vs Active Recon*, *SYN vs ACK vs XMAS vs NULL Scan*, *Ping Sweep vs ARP Scan*, *Passive vs Active Banner Grabbing*, *Vulnerability vs Threat vs Risk vs Exploit*, *VA vs Penetration Testing*, *Credentialed vs Non-Credentialed Scan*, *False Positive vs False Negative*
3. **ถามจับคู่เครื่องมือ / คำสั่ง / เทคนิคกับหน้าที่ (Tools & Techniques):**
   - เช่น *เครื่องมือไหนใช้หาอุปกรณ์ IoT (`Shodan`)*, *เครื่องมือไหนดึง Metadata (`FOCA`, `exiftool`)*, *GUI ของ Nmap ชื่ออะไร (`Zenmap`)*, *สแกนแบบไหนใช้เช็ก Firewall (`ACK Scan`)*, *สแกนแบบไหนไม่เปิด Flag เลย (`NULL Scan`)*, *เครื่องมือไหนใช้ทำ SMB Enumeration (`enum4linux`)*, *เครื่องมือไหนใช้สแกนช่องโหว่ (`Nessus`, `OpenVAS`, `Nikto`)*
4. **ข้อเติมคำสั้นๆ (Fill-in-the-Blank):**
   - มักให้เติม **คำสำคัญ 1–2 คำ**, **ชื่อเต็มคำย่อ** (`CIA`, `OSINT`, `ARP`, `SMB`, `SNMP`, `CVE`, `CVSS`), **หมายเลขพอร์ต** (`22`, `53`, `80`, `443`, `445`, `161`, `389`, `2049`), **TCP Flags** (`SYN`, `SYN-ACK`, `RST`, `FIN+PSH+URG`), **คำสั่ง Nmap สั้นๆ** (`-sS`, `-sV`, `-O`, `-f`), หรือ **ระดับคะแนน CVSS** (`Critical = 9.0–10.0`)
5. **ถามวิธีป้องกันพื้นฐาน (Countermeasures):**
   - เช่น *ป้องกัน Banner Grabbing ยังไง (`ServerTokens Prod` / `ServerSignature Off`)*, *SNMP เวอร์ชันไหนปลอดภัยที่สุด (`SNMPv3`)*, *ป้องกัน DNS Zone Transfer / SMB Null Session ยังไง*

---

## 2. ภาพรวมเชื่อมโยงทั้ง 4 เลคเชอร์

ก่อนจำรายละเอียด ให้เข้าใจภาพใหญ่ว่าทั้ง 4 เลคเชอร์เรียงต่อกันเป็น **ขั้นตอนของ Ethical Hacking** เหมือนการวางแผนตรวจสอบความปลอดภัยของตึก:

```
ขั้นที่ 1 [Lecture 1] Footprinting & Reconnaissance (OSINT)
   ↳ "ยืนส่องตึกจากฝั่งตรงข้าม + เสิร์ชข้อมูลในเน็ต"
     เก็บข้อมูลทั่วไปขององค์กร โดเมน IP อีเมล พนักงาน เทคโนโลยีที่ใช้

ขั้นที่ 2 [Lecture 2] Network Scanning
   ↳ "เดินไปเคาะประตูและหน้าต่างดูว่าบานไหนเปิดอยู่"
     ส่งแพ็กเก็ตตรวจว่าเครื่องไหนเปิด (Live Hosts), พอร์ตไหนเปิด, รัน Service/Version/OS อะไร, มี Firewall ไหม

ขั้นที่ 3 [Lecture 3a] Enumeration
   ↳ "แง้มประตูเข้าไปถามรายละเอียดข้างใน"
     เชื่อมต่อระบบจริงเพื่อดึงรายชื่อ User, โฟลเดอร์ที่แชร์ (Shares), SNMP, LDAP, DNS Zone, NFS

ขั้นที่ 4 [Lecture 3b] Vulnerability Assessment (VA)
   ↳ "จดลิสต์จุดอ่อนทั้งหมดแล้วให้คะแนนว่าอันไหนอันตรายสุด เพื่อรีบซ่อม"
     ค้นหา วิเคราะห์ จัดระดับความรุนแรง (CVSS) และจัดลำดับการแก้ไขช่องโหว่ก่อนโดนแฮก

ขั้นที่ 5 (บทถัดไป) Exploitation
   ↳ "ลงมือเจาะเข้าไปในระบบจริง" (Penetration Testing จะทำถึงขั้นนี้ ส่วน VA หยุดที่ขั้น 4)
```

---

## 3. Lecture 1: Information & Cyber Security + Footprinting / OSINT

> สไลด์เต็ม: [Lecture_1_Information_and_Cyber_Security.md](./Lecture_1_Information_and_Cyber_Security.md)

### 3.1 พื้นฐานความปลอดภัย (Core Concepts)

- **Cyber Security (ความมั่นคงปลอดภัยไซเบอร์) คืออะไร?**
  - การปกป้อง **ระบบคอมพิวเตอร์ เครือข่าย และโปรแกรม** จากการโจมตีทางดิจิทัล ที่มีเป้าหมายเพื่อขโมย แก้ไข ทำลายข้อมูลสำคัญ เรียกค่าไถ่ (Extortion) หรือทำให้ธุรกิจหยุดชะงัก
  - *เปรียบเทียบ:* เหมือนการล็อกประตู ติดสัญญาณกันขโมย และจ้าง รปภ. แต่ทำกับคอมพิวเตอร์ มือถือ และอินเทอร์เน็ต
- **Information Security / InfoSec (ความมั่นคงปลอดภัยสารสนเทศ) คืออะไร?**
  - การปกป้อง **ข้อมูล** ทั้งในรูปแบบ **ดิจิทัล** (ไฟล์ อีเมล ฐานข้อมูล) และ **กายภาพ** (เอกสารกระดาษ บัตรประจำตัว แฟ้มเอกสาร) จากการเข้าถึง เปิดเผย แก้ไข หรือทำลายโดยไม่ได้รับอนุญาต
  - **จุดต่างที่ออกสอบบ่อย:** `Cyber Security` เน้นโลก **ดิจิทัล** (ระบบ/เครือข่าย/โปรแกรม) ส่วน `Information Security` ครอบคลุมกว้างกว่า คือปกป้อง **ข้อมูลทั้งดิจิทัลและกายภาพ**
- **CIA Triad (หลัก 3 ประการของความปลอดภัยข้อมูล) คืออะไร?**
  1. **Confidentiality (ความลับ):** ข้อมูลต้องเข้าถึงได้เฉพาะผู้มีสิทธิ์เท่านั้น ป้องกันข้อมูลรั่วไหล (เช่น การเข้ารหัส Encryption, ใส่รหัสผ่าน)
  2. **Integrity (ความถูกต้องครบถ้วน):** ข้อมูลต้องไม่ถูกแก้ไข ดัดแปลง หรือปลอมแปลงระหว่างจัดเก็บหรือส่งผ่าน (เช่น ใช้ Hash, Digital Signature)
  3. **Availability (ความพร้อมใช้งาน):** ระบบและข้อมูลต้องพร้อมใช้งานเสมอเมื่อผู้มีสิทธิ์ต้องการ (เช่น ป้องกัน DDoS, มี Backup)

### 3.2 Footprinting & Reconnaissance (การเก็บข้อมูลเป้าหมาย)

- **Footprinting (หรือ Reconnaissance / Information Gathering) คืออะไร?**
  - **ขั้นตอนแรกสุดของ Ethical Hacking** คือการรวบรวมข้อมูลทุกอย่างเกี่ยวกับเป้าหมาย (องค์กร เครือข่าย พนักงาน ระบบ) ให้ได้มากที่สุดก่อนเริ่มสแกนหรือโจมตี
  - *เปรียบเทียบ:* เหมือนโจรศึกษาแบบแปลนธนาคาร ตำแหน่งกล้องวงจรปิด และตารางเวรยามก่อนลงมือ
  - **ประโยชน์:** ช่วยลดขอบเขตการโจมตีให้โฟกัสจุดสำคัญ ระบุจุดอ่อน และวาดแผนผังเครือข่ายของเป้าหมายได้
- **ข้อมูล 3 กลุ่มที่เก็บในขั้น Footprinting:**
  1. **Organization Information:** รายชื่อพนักงาน โครงสร้างองค์กร ที่ตั้ง เบอร์โทร รูปแบบอีเมล ประกาศรับสมัครงาน
  2. **Network Information:** ชื่อโดเมน Subdomain ช่วง IP Address, DNS Records, Firewall, VPN
  3. **System Information:** ระบบปฏิบัติการ (OS), เว็บเซิร์ฟเวอร์, เวอร์ชันซอฟต์แวร์, บัญชีผู้ใช้

- **Passive vs. Active Reconnaissance (ออกกากบาทบ่อยมาก!)**

| ประเด็น | Passive Reconnaissance (เชิงรับ) | Active Reconnaissance (เชิงรุก) |
| :--- | :--- | :--- |
| **ความหมาย** | เก็บข้อมูลโดย **ไม่ติดต่อกับระบบเป้าหมายโดยตรง** อาศัยข้อมูลสาธารณะหรือตัวกลาง | เก็บข้อมูลโดย **ส่งคำขอ/แพ็กเก็ตติดต่อกับเป้าหมายโดยตรง** |
| **โอกาสถูกจับได้** | **ต่ำมาก / แทบตรวจจับไม่ได้** (ไม่ทิ้ง Log บนเครื่องเป้าหมาย) | **สูง** (อาจโดน Firewall / IDS แจ้งเตือน และทิ้ง Log) |
| **ความละเอียดของข้อมูล** | จำกัดอยู่แค่ข้อมูลที่เปิดเผยไว้สาธารณะ | ได้ข้อมูลสดใหม่ แม่นยำ และละเอียดกว่า |
| **ตัวอย่าง** | Google Dorks, WHOIS, DNS lookup, Social Media, Shodan, Censys, อ่าน Job Posting, ดึง Metadata | Ping, Traceroute, Port Scanning (`nmap`), Banner Grabbing |

### 3.3 OSINT และเทคนิคเก็บข้อมูลสำคัญแต่ละอย่าง

- **OSINT (Open Source Intelligence) คืออะไร?**
  - การรวบรวมข่าวกรองจาก **แหล่งข้อมูลที่เปิดเผยต่อสาธารณะ** (เว็บไซต์ โซเชียล ข่าว Search Engine ฐานข้อมูลสาธารณะ) โดยไม่ต้องแฮกเข้าไปในระบบ
- **WHOIS Lookup คืออะไร?**
  - ระบบสืบค้นฐานข้อมูลสาธารณะที่ใช้ดู **ข้อมูลการจดทะเบียนของโดเมนเนมและ IP** เช่น ชื่อเจ้าของโดเมน (Registrant), บริษัทรับจดทะเบียน (Registrar), วันจดทะเบียน/วันหมดอายุ, และ Name Servers (NS)
  - *เครื่องมือ:* คำสั่ง `whois <domain>`, เว็บ `who.is`, `whois.domaintools.com`
- **DNS Reconnaissance คืออะไร?**
  - **DNS (Domain Name System)** คือ "สมุดโทรศัพท์ของอินเทอร์เน็ต" ที่แปลงชื่อโดเมน (เช่น `kku.ac.th`) เป็น IP Address
  - **DNS Records ที่ควรรู้จัก:**
    - **`A`**: แปลงชื่อโดเมน → IPv4 Address
    - **`AAAA`**: แปลงชื่อโดเมน → IPv6 Address
    - **`MX` (Mail Exchange)**: ระบุเซิร์ฟเวอร์รับ-ส่งอีเมลของโดเมน
    - **`NS` (Name Server)**: ระบุเซิร์ฟเวอร์ DNS หลักที่ดูแลโดเมนนั้น
    - **`TXT`**: ข้อความเพิ่มเติม (มักเก็บค่าความปลอดภัยอีเมลอย่าง SPF, DKIM, DMARC)
    - **`CNAME`**: ชื่อเล่น (Alias) ที่ชี้โดเมนหนึ่งไปอีกโดเมนหนึ่ง
    - **`PTR`**: Reverse DNS แปลงจาก IP กลับเป็นชื่อโดเมน
    - **`SOA` (Start of Authority)**: ข้อมูลผู้ดูแลหลักและเวอร์ชันของ DNS Zone
  - *เครื่องมือ:* `nslookup`, `dig`, `host`, `dnsenum`, `DNSDumpster`
- **Google Dorking (Google Hacking) คืออะไร?**
  - การใช้ **ตัวดำเนินการค้นหาขั้นสูง (Advanced Search Operators)** บน Google เพื่อค้นหาไฟล์ลับ หน้าล็อกอิน รายชื่ออีเมล หรือระบบที่ตั้งค่าผิดพลาดและถูก Google เก็บดัชนีไว้
  - **Operators ที่ต้องจำ:**
    - `site:` → จำกัดผลการค้นหาเฉพาะโดเมนที่กำหนด (เช่น `site:example.com`)
    - `filetype:` (หรือ `ext:`) → ค้นหาเฉพาะนามสกุลไฟล์ (เช่น `filetype:pdf`, `filetype:xls`, `filetype:sql`)
    - `intitle:` → หาหน้าเว็บที่มีคำนั้นอยู่ใน `<title>` (เช่น `intitle:"index of"` หาโฟลเดอร์ที่เปิดดูไฟล์ได้)
    - `inurl:` → หาหน้าเว็บที่มีคำนั้นอยู่ใน URL (เช่น `inurl:admin`, `inurl:login`)
    - `intext:` → หาข้อความที่ปรากฏอยู่ในเนื้อหาหน้าเว็บ (เช่น `intext:"password"`, `intext:@example.com`)
    - `cache:` → ดูหน้าเว็บเวอร์ชันที่ Google แคชเก็บไว้
    - `""` → ค้นหาข้อความตรงตัวเป๊ะๆ / `-` → ตัดคำที่ไม่ต้องการออก
- **Social Media Enumeration คืออะไร?**
  - การดึงข้อมูลจากโซเชียลมีเดียมาประกอบเป็นโปรไฟล์เป้าหมาย เช่น
    - **LinkedIn:** ดูตำแหน่งงาน พนักงาน และโครงสร้างองค์กร
    - **Facebook / Instagram:** ดูวันเกิด สถานที่ กิจกรรม (เอาไปเดารหัสผ่านหรือหลอก Phishing)
    - **GitHub / GitLab:** หาโค้ดที่เผลอหลุดรหัสผ่าน API Key หรืออีเมล (`site:github.com "@company.com"`)
    - **Twitter/X, Reddit, Forums:** ดูการใช้อีเมลและ Username ซ้ำๆ
  - *เครื่องมือ:* `linkedin.com`, `hunter.io` (หาอีเมลบริษัท), `namechk.com` (เช็กว่า Username นี้มีในเว็บไหนบ้าง)
- **Email Harvesting คืออะไร?**
  - การรวบรวม **รายชื่ออีเมลขององค์กร** จากแหล่งสาธารณะเพื่อสร้างลิสต์เป้าหมายสำหรับทำ Phishing, Spam หรือสืบข้อมูลต่อ
  - *เครื่องมือหลักในสไลด์:* **`theHarvester`**
    - คำสั่ง: `theHarvester -d example.com -b google`
    - `-d` = ระบุชื่อโดเมน (domain name)
    - `-b` = ระบุแหล่งข้อมูล (data source เช่น `google`, `bing`, `baidu`)
  - *Pro Tip ในสไลด์:* ใช้ `theHarvester` + `hunter.io` + `Google Dorks` ร่วมกัน
- **Metadata Extraction คืออะไร?**
  - **Metadata** คือ **ข้อมูลที่ซ่อนอยู่ในไฟล์** (รูปภาพ, PDF, DOCX, XLS) เช่น รุ่นกล้อง พิกัด GPS ชื่อผู้สร้าง (Author) ชื่อบริษัท เวลาสร้างไฟล์ เวอร์ชันซอฟต์แวร์ และประวัติการแก้ไขที่ซ่อนอยู่
  - *แฮกเกอร์เอาไปทำอะไร?* แกะรอยตำแหน่งที่อยู่ (GPS), ระบุตัวผู้สร้างเอกสาร, รู้ว่าบริษัทใช้ซอฟต์แวร์เวอร์ชันอะไร
  - *เครื่องมือที่ต้องจำ:*
    - **`exiftool`**: เครื่องมือแบบ Command-line (ใช้ได้ทั้ง Linux/macOS/Windows) สำหรับดู Metadata ในไฟล์
    - **`FOCA`** *(Fingerprinting Organizations with Collected Archives)*: เครื่องมือแบบ GUI ที่ลากไฟล์ PDF/DOC/XLS ลงไปเพื่อดึง Metadata ทั้งหมดออกมา
- **เครื่องมือ Recon ภาพรวม (Slide 52):**
  - **`theHarvester`** → ดึงอีเมลและ Host
  - **`Maltego`** → แสดงความสัมพันธ์ของข้อมูลเป็นแผนภาพกราฟ (Visual relationships)
  - **`Recon-ng`** → Framework แบบอัตโนมัติสำหรับทำ Recon (หน้าตาคล้าย Metasploit)
  - **`FOCA`** → ดึง Metadata จากไฟล์เอกสารและ PDF
- **Shodan & Censys (Device Discovery) คืออะไร?**
  - *"Google is for websites. Shodan is for devices on the internet."*
  - **`Shodan.io`**: Search Engine สำหรับค้นหา **อุปกรณ์ที่เชื่อมต่ออินเทอร์เน็ต** เช่น IoT, กล้องวงจรปิด (webcams), Router, ฐานข้อมูล, ไฟจราจร, ระบบโรงงาน (`SCADA`) และพอร์ตที่เปิดอยู่ (ตัวอย่างคำค้น: `webcamxp`, `port:22 country:"IN"`, `default password`, `SCADA`)
  - **`Censys.io`**: คล้าย Shodan แต่ **เน้นการค้นหาใบรับรอง SSL/TLS, HTTPS และการสแกนอินเทอร์เน็ตขนาดใหญ่** เหมาะสำหรับหาใบรับรองที่หมดอายุ (Expired certs), การตั้งค่า HTTPS ที่ผิดพลาด และ Subdomain ที่หลุดออกมา
- **Competitive Intelligence Techniques คืออะไร?**
  - การศึกษาองค์กรเป้าหมายในมุมธุรกิจเพื่อดูว่าองค์กรใช้เทคโนโลยีอะไรอยู่ ("Know the org before you hack the tech"):
    1. **Job Postings = Tech Stack Leak:** ประกาศรับสมัครงานมักหลุดบอกเทคโนโลยีที่บริษัทใช้ เช่น *"รับสมัคร React.js + AWS + NGINX + MongoDB"* → แฮกเกอร์รู้หลังบ้าน โฮสติ้ง และฐานข้อมูลทันที
    2. **BuiltWith.com / Wappalyzer:** เครื่องมือวิเคราะห์ **Tech Stack ของเว็บไซต์** บอกได้ว่าใช้ Hosting อะไร, Framework อะไร (React/Django), ตัวติดตามอะไร (Google Analytics/Hotjar), และใช้ CDN/Firewall อะไร (Cloudflare/Akamai)
    3. **Crunchbase / LinkedIn:** ดูข้อมูลการเติบโตของบริษัท ผู้บริหาร ที่ตั้ง และพนักงาน

---

## 4. Lecture 2: Network Scanning

> สไลด์เต็ม: [Lecture_2_Network_Scanning.md](./Lecture_2_Network_Scanning.md)
> **จุดเน้นพิเศษ:** อาจารย์เก็งเรื่อง **`Scanning คืออะไร`** ว่าออกสอบแน่ๆ!

### 4.1 Network Scanning คืออะไร?
- **Network Scanning** คือ กระบวนการ **ส่งแพ็กเก็ตหรือสัญญาณตรวจสอบเครือข่าย (Active Probing)** เพื่อค้นหาข้อมูลทางเทคนิคของเป้าหมาย ได้แก่:
  1. **Live Hosts:** เครื่อง/อุปกรณ์ใดบ้างที่เปิดใช้งานและออนไลน์อยู่
  2. **Open Ports:** พอร์ตใดบ้างที่เปิดรอรับการเชื่อมต่อ
  3. **Running Services & Versions:** พอร์ตนั้นรันโปรแกรมอะไร เวอร์ชันไหน
  4. **Operating System (OS Fingerprinting):** เป้าหมายใช้ระบบปฏิบัติการอะไร (Windows / Linux / รุ่นไหน)
  5. **Firewalls & Network Architecture:** มี Firewall ป้องกันหรือกรองพอร์ตอย่างไร
- *เปรียบเทียบ:* Footprinting คือดูตึกจากฝั่งตรงข้าม ส่วน **Scanning คือเดินเข้าไปเคาะประตูและหน้าต่างดูว่าบานไหนเปิดอยู่**

### 4.2 พื้นฐานเครือข่ายที่เกี่ยวข้องกับการสแกน
- **OSI Model 4 ชั้นที่ปรากฏในสไลด์:**
  - **Layer 2 (Data Link):** `ARP`, `MAC Address` → ใช้หาเครื่องในวง LAN (`ARP Scan`)
  - **Layer 3 (Network):** `IP`, `ICMP` → ใช้ส่ง Ping หาเครื่องออนไลน์ (`Ping Sweep`)
  - **Layer 4 (Transport):** `TCP`, `UDP` → ใช้สแกนพอร์ต (`SYN`, `ACK`, `XMAS`, `NULL`)
  - **Layer 7 (Application):** `HTTP`, `DNS`, `FTP`, `SSH` → ใช้ดึง Banner และตรวจเวอร์ชันซอฟต์แวร์
- **TCP vs. UDP:**
  - **TCP (Transmission Control Protocol):** ต้องเชื่อมต่อก่อนส่งข้อมูล (Connection-oriented) เชื่อถือได้ ใช้ **TCP 3-Way Handshake** คือ `SYN` → `SYN-ACK` → `ACK`
  - **UDP (User Datagram Protocol):** ไม่ต้องสร้างการเชื่อมต่อก่อน (Connectionless) เร็วแต่ไม่การันตีว่าข้อมูลจะถึง (เช่น DNS, SNMP, DHCP)
- **TCP Flags ทั้ง 6 ตัว (ต้องรู้จักทุกตัว!):**
  - **`SYN` (Synchronize):** ขอเริ่มเชื่อมต่อ
  - **`ACK` (Acknowledge):** ยืนยันว่าได้รับแพ็กเก็ตแล้ว
  - **`RST` (Reset):** ตัดการเชื่อมต่อทันที / ปฏิเสธการเชื่อมต่อ (พอร์ตปิดจะตอบตัวนี้กลับมา!)
  - **`FIN` (Finish):** ขอปิดการเชื่อมต่ออย่างสุภาพ
  - **`PSH` (Push):** สั่งให้ส่งข้อมูลขึ้นแอปพลิเคชันทันทีไม่ต้องรอ
  - **`URG` (Urgent):** ระบุว่าเป็นข้อมูลเร่งด่วน
- **Bonus Tools ในสไลด์ (Slide 21):**
  - `nmap` = All-in-one scanner
  - `fping` = Fast ping sweep
  - `tcpdump` = ดักจับแพ็กเก็ตเครือข่าย (Sniff network packets)
  - `subnetcalc` = คำนวณ Subnet Mask

### 4.3 การค้นหาเครื่องที่ออนไลน์ (Host Discovery)
- **Host Discovery คืออะไร?**
  - **ขั้นตอนแรกของการสแกน** (ทำก่อน Port Scan) เพื่อหาว่ามีอุปกรณ์ใดออนไลน์และติดต่อได้อยู่ในเครือข่าย (*"Is anyone alive in this network jungle?"*)
- **1. Ping Sweep คืออะไร?**
  - การส่งแพ็กเก็ต **`ICMP Echo Request`** ไปยังหลายๆ IP ในวงเครือข่ายพร้อมกัน แล้วรอ **`ICMP Echo Reply`** เพื่อดูว่าเครื่องไหนเปิดอยู่ (*เหมือนการเช็กชื่อว่าใครอยู่บ้าง*)
  - คำสั่ง: `nmap -sn 192.168.1.0/24` (หรือแบบเก่า `-sP`), `fping -a -g 192.168.1.0/24`
  - **ข้อจำกัด:** ถ้าเครื่องเป้าหมายหรือ Firewall บล็อก ICMP (Ping) จะหาไม่เจอ
- **2. ARP Scan คืออะไร?**
  - **ARP (Address Resolution Protocol)** คือโปรโตคอลในวง **LAN** ที่ใช้แปลง **IP Address → MAC Address**
  - **ทำไม ARP Scan ถึงดีกว่า Ping Sweep ในวง LAN?**
    1. **ทำงานได้แม้ ICMP จะถูกบล็อก** (เพราะอุปกรณ์ใน LAN จำเป็นต้องตอบ ARP เพื่อสื่อสารกัน)
    2. แม่นยำสูงมากในเครือข่ายท้องถิ่น (Local Network)
  - คำสั่ง: `sudo arp-scan 192.168.0.0/24` (ใช้ได้เฉพาะในวง LAN เดียวกันเท่านั้น ข้าม Router ไปอินเทอร์เน็ตไม่ได้)

### 4.4 Port Scanning และเทคนิคทั้ง 4 แบบ (ออกสอบแน่นอน!)
- **Port Scanning คืออะไร?**
  - การส่งแพ็กเก็ตไปยังพอร์ตต่างๆ ("เคาะประตูทางดิจิทัล") เพื่อดูว่าพอร์ตไหน **Open (เปิด)**, **Closed (ปิด)** หรือ **Filtered (ถูก Firewall กรอง)** และมีบริการอะไรรันอยู่ (เช่น Port 80 = HTTP, Port 22 = SSH, Port 443 = HTTPS)

#### รายละเอียดเทคนิค Port Scanning ทั้ง 4 แบบ:

1. **SYN Scan (Half-Open Scan / Stealth Scan) — `nmap -sS <IP>`**
   - **การทำงาน:** ส่งแพ็กเก็ต **`SYN`** ไปหาพอร์ตเป้าหมาย
     - ถ้า **พอร์ตเปิด (Open):** เป้าหมายตอบ **`SYN-ACK`** → ผู้สแกนจะส่ง **`RST`** ตัดการเชื่อมต่อทันที (ไม่ส่ง `ACK` กลับไป จึง **ไม่จบ 3-Way Handshake** เรียกว่า **Half-Open**)
     - ถ้า **พอร์ตปิด (Closed):** เป้าหมายตอบ **`RST`**
     - ถ้า **ถูกกรอง (Filtered):** ไม่ตอบ หรือตอบ ICMP error
   - **เปรียบเทียบ:** เหมือนเคาะประตูบ้าน (`SYN`) พอคนข้างในแง้มหน้าต่างมาดู (`SYN-ACK`) เราก็หายตัวไป (`RST`) เลยไม่รู้ว่าใครมาเคาะ
   - **จุดเด่น:** เร็ว นิยมใช้ที่สุด และเนียนกว่า TCP Connect Scan (`-sT`)

2. **ACK Scan — `nmap -sA <IP>`**
   - **การทำงาน:** ส่งแพ็กเก็ตที่เปิดเฉพาะ Flag **`ACK`** ไปหาเป้าหมาย
     - ถ้า **ไม่มี Stateful Firewall (Unfiltered):** เป้าหมายงงว่าไม่ได้เชื่อมต่อกันมาก่อน จึงตอบ **`RST`**
     - ถ้า **มี Stateful Firewall กั้นอยู่ (Filtered):** **ไม่ตอบกลับ** หรือส่ง ICMP error
   - **จุดเด่นที่ออกสอบบ่อย:** **ACK Scan ไม่ได้ใช้เช็กว่าพอร์ตเปิดหรือปิด!** แต่ใช้ **ตรวจสอบกฎของ Firewall (Firewall Detection)** ว่าพอร์ตไหนถูกกรองหรือไม่ถูกกรอง
   - **เปรียบเทียบ:** เหมือนส่งข้อความแปลกๆ ว่า "เฮ้!" ไปบ้านคนอื่น ถ้ามีคนตอบกลับว่า "แกเป็นใครเนี่ย!" (`RST`) แปลว่าไม่มี รปภ. กันไว้ (Unfiltered) แต่ถ้าเงียบกริบ แปลว่ามี รปภ. (Firewall) ดักไว้

3. **XMAS Scan — `nmap -sX <IP>`**
   - **การทำงาน:** ส่งแพ็กเก็ตที่เปิด Flag 3 ตัวพร้อมกันจนสว่างเหมือนไฟต้นคริสต์มาส คือ **`FIN + PSH + URG`**
     - ถ้า **พอร์ตปิด (Closed):** เป้าหมายตอบ **`RST`**
     - ถ้า **ไม่ตอบกลับ (No response):** แปลว่าพอร์ตอาจ **`Open|Filtered`**
   - **เปรียบเทียบ:** เหมือนกดกริ่ง + ปาหิน + ตะโกนพร้อมกัน ถ้าไม่มีปฏิกิริยา แสดงว่าบ้านอาจเปิดว่างอยู่หรือมีคนกรองไว้
   - **จุดเด่น:** พรางตัวได้ดี ใช้หลอกระบบตรวจจับรุ่นเก่าบางตัวได้

4. **NULL Scan — `nmap -sN <IP>`**
   - **การทำงาน:** ส่งแพ็กเก็ตที่ **ไม่เปิด Flag ใดเลย (None / ค่า Flag เป็น 0 ทั้งหมด)**
     - ถ้า **พอร์ตปิด (Closed):** เป้าหมายตอบ **`RST`**
     - ถ้า **ไม่ตอบกลับ (No response):** แปลว่าพอร์ตอาจ **`Open|Filtered`**
   - **เปรียบเทียบ:** เหมือนแอบแปะโพสต์อิทเปล่าๆ ไว้หน้าประตู ถ้าไม่มีใครมาแกะออก อาจไม่มีคนเฝ้าอยู่
   - **จุดเด่น:** ระดับการพรางตัวสูงมาก (**Very High Stealth** — ถูกตรวจจับยากมาก)

| เทคนิค | TCP Flags ที่ใช้ | คำสั่ง Nmap | เช็กพอร์ต Open ได้ไหม? | Stealth Level | จำสั้นๆ สำหรับสอบ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SYN** | `SYN` | `nmap -sS` | ได้ (`SYN-ACK`) | High | **Half-Open Scan** |
| **ACK** | `ACK` | `nmap -sA` | **ไม่ได้** | Medium | **เช็ก Firewall (Filtered/Unfiltered)** |
| **XMAS** | `FIN, PSH, URG` | `nmap -sX` | บางกรณี (`Open\|Filtered`) | Stealthy | **เปิด 3 Flag เหมือนไฟต้นคริสต์มาส** |
| **NULL** | **ไม่มี (None)** | `nmap -sN` | บางกรณี (`Open\|Filtered`) | Very High | **ไม่เปิด Flag เลย (Blank)** |

> **จุดระวังสำคัญ!** ในสไลด์พิมพ์ตัวใหญ่ทั้งหมดเป็น `NMAP -SN` แต่ใน Nmap จริงๆ ตัวพิมพ์เล็ก-ใหญ่ต่างกัน:
> - **`-sN`** (N พิมพ์ใหญ่) = **NULL Scan**
> - **`-sn`** (n พิมพ์เล็ก) = **Ping Sweep** (Host Discovery)

### 4.5 Banner Grabbing คืออะไร?
- **Banner Grabbing** คือ การดึง **ข้อความแนะนำตัว (Banner)** จากบริการที่รันอยู่บนเซิร์ฟเวอร์ เช่น ชื่อซอฟต์แวร์ เวอร์ชัน และ OS (เช่น `Server: Apache/2.4.41 (Ubuntu)`, `OpenSSH 7.9`)
- **แฮกเกอร์เอาไปทำอะไร?** เอาเลขเวอร์ชันไปค้นหาช่องโหว่/Exploit ที่รู้จักแล้ว (เช่น `Apache 2.4.29` → `CVE-2019-0211`, `vsftpd 2.3.4` → Backdoor Exploit ใน Metasploit/Searchsploit)
- **แบ่งเป็น 2 ประเภท:**
  1. **Passive Banner Grabbing:** **ไม่ติดต่อเป้าหมายโดยตรง** อาศัยดักฟังทราฟฟิกที่วิ่งผ่าน (เช่น `Wireshark`, `tcpdump`) → ปลอดภัย เนียน แต่ช้า (*เหมือนสายลับแอบฟังโต๊ะข้างๆ คุยกัน*)
  2. **Active Banner Grabbing:** **ส่งคำขอไปถามเซิร์ฟเวอร์ตรงๆ** แล้วอ่านคำตอบ (เช่น `telnet <IP> 80`, `nc <IP> 80`, `curl -I http://<IP>`, `nmap -sV <IP>`) → เร็ว แต่ **ถูกตรวจจับได้** (*เหมือนเดินไปถามตรงๆ ว่า "สวัสดี คุณชื่ออะไร?"*)
- **วิธีป้องกัน Banner Grabbing (ออกสอบได้!):**
  - ปิด/ซ่อน Server Banner:
    - **Apache:** ตั้งค่า `ServerTokens Prod` และ `ServerSignature Off`
    - **Nginx:** ตั้งค่า `server_tokens off;`
  - ใช้ Firewall จำกัดการเข้าถึง
  - ติดตั้ง **IDS (Intrusion Detection System)**
  - อัปเดตซอฟต์แวร์ให้ทันสมัยเสมอ (หลีกเลี่ยง Outdated services)

### 4.6 Nmap & Zenmap
- **Nmap (Network Mapper):** เครื่องมือ Open-source สารพัดประโยชน์ ("Swiss Army Knife for hackers") สำหรับค้นหา Live Host, สแกนพอร์ต, ตรวจ Service/Version, ตรวจ OS และสแกนช่องโหว่
- **Zenmap:** **หน้าจอ GUI อย่างเป็นทางการของ Nmap** เหมาะกับผู้เริ่มต้นที่ไม่ถนัดพิมพ์คำสั่ง ช่วยบันทึก Scan Profile และแสดงแผนผังเครือข่ายแบบกราฟิก
- **คำสั่ง Nmap ที่ต้องจำ:**
  - `nmap <IP>` → สแกนค่าเริ่มต้น (1,000 พอร์ตยอดนิยม)
  - `nmap -sn <subnet>` (หรือ `-sP`) → Ping Sweep หาเครื่องออนไลน์ (ไม่สแกนพอร์ต)
  - `nmap -F <IP>` → Fast Scan (สแกนเร็วเฉพาะ 100 พอร์ตยอดนิยม)
  - `nmap -p 80 <IP>` → สแกนเฉพาะพอร์ตที่ระบุ
  - `nmap -sV <IP>` → ตรวจจับ Service และ Version (Banner Grabbing)
  - `nmap -O <IP>` → ตรวจจับระบบปฏิบัติการ (OS Detection)
  - `nmap -sT <IP>` → TCP Connect Scan (เชื่อมต่อครบ 3-Way Handshake)
  - `nmap -A <IP>` → Aggressive Scan (รวม OS + Version + Scripts + Traceroute)
  - `nmap -T4` → เร่งความเร็วการสแกน / `-oN <file>` → บันทึกผลเป็นไฟล์ข้อความ / `--top-ports 1000` → สแกน 1,000 พอร์ตแรก

### 4.7 Firewall Evasion Techniques (การหลบหลีก Firewall)
- **Firewall Evasion คืออะไร?** เทคนิคการหลอก Firewall (ซึ่งเปรียบเหมือน "การ์ดหน้าผับ") ให้แพ็กเก็ตสแกนหลุดผ่านเข้าไปได้โดยไม่โดนบล็อกหรือแจ้งเตือน
- **6 เทคนิคหลักในสไลด์:**
  1. **Fragmentation (`nmap -f`):** แบ่งแพ็กเก็ตออกเป็นชิ้นเล็กๆ เพื่อให้ Firewall ตรวจสอบไม่ทันหรือสับสน
  2. **Timing (`-T0` / `-T1`):** ส่งแพ็กเก็ตช้าๆ ("low and slow") เพื่อไม่ให้เกินเกณฑ์ตรวจจับของ IDS/Firewall
  3. **Decoy Scans (`nmap -D 192.168.1.1,192.168.1.2,ME <target>`):** ส่ง IP ปลอมหลายๆ ตัวปนไปกับ IP จริงของเรา (`ME`) เพื่อให้แอดมินแยกไม่ออกว่าใครเป็นคนสแกนตัวจริง
  4. **Spoofed IP (`nmap -S`):** ปลอมแปลง IP ต้นทางเป็นเครื่องอื่น
  5. **Custom Packets:** ปรับแต่ง TCP Flags แบบแปลกๆ ด้วย Nmap/Nikto เพื่อหลอกกฎตรวจจับ
  6. **Source Port Manipulation (`nmap --source-port 443` หรือ `53`):** ปลอมพอร์ตต้นทางเป็นพอร์ตที่ Firewall มักเปิดอนุญาตไว้ เช่น **53 (DNS)** หรือ **443 (HTTPS)** เพื่อให้เนียนผ่านเข้าไปได้

---

## 5. Lecture 3a: Enumeration

> สไลด์เต็ม: [Lecture_3a_Enumeration.md](./Lecture_3a_Enumeration.md)

### 5.1 Enumeration คืออะไร? ต่างจาก Scanning ยังไง?
- **Enumeration** คือ กระบวนการ **สร้างการเชื่อมต่อกับระบบเป้าหมายอย่างจริงจัง (Active Connection)** เพื่อ **ดึงข้อมูลเชิงลึกที่มีโครงสร้าง** ออกมา เช่น **รายชื่อผู้ใช้ (Usernames), กลุ่มผู้ใช้ (Groups), โฟลเดอร์ที่แชร์ (Network Shares), ตารางเส้นทาง (Routing Tables), ข้อมูล DNS Zone, SNMP MIB และ LDAP Directory**
- **Scanning vs. Enumeration (จุดต่างที่ต้องจำ!):**
  - **Scanning** = ตรวจหา "เปลือกนอก" (เครื่องไหนเปิด, พอร์ตไหนเปิด, Service อะไร) — รุกล้ำระดับต่ำ-กลาง
  - **Enumeration** = เจาะเข้าไปถาม "ไส้ใน" (มี User ชื่ออะไรบ้าง, แชร์โฟลเดอร์อะไรไว้, ตั้งรหัสยังไง) — **รุกล้ำสูง และมีโอกาสถูกจับได้สูงมาก** เพราะเชื่อมต่อเข้าไปถามระบบตรงๆ

### 5.2 ประเภทของ Enumeration แต่ละโปรโตคอล (พอร์ต + ความหมาย + เครื่องมือ + วิธีป้องกัน)

1. **NetBIOS Enumeration (Port `137` UDP, `138` UDP, `139` TCP)**
   - **คืออะไร:** *Network Basic Input/Output System* โปรโตคอลสื่อสารภายในวง LAN (พบมากใน Windows) ใช้ดึงชื่อเครื่อง (Hostname), Workgroup/Domain และผู้ใช้ที่ล็อกอินอยู่
   - **เครื่องมือ:** `nbtscan`, `nbtstat`
2. **SMB Enumeration (Port `445` TCP, `139` TCP)**
   - **คืออะไร:** *Server Message Block* โปรโตคอลแชร์ไฟล์และเครื่องพิมพ์ (Windows และ Samba บน Linux)
   - **ช่องโหว่สำคัญ:** **Null Session** — การเชื่อมต่อแบบ **ไม่ระบุชื่อผู้ใช้และรหัสผ่าน (`""` / `""`)** เข้าไปยังแชร์ `IPC$` ทำให้แฮกเกอร์ดึงรายชื่อ User, Group, Shared Folders และ Password Policy ออกมาได้ฟรีๆ
   - **เครื่องมือ:** `enum4linux -a <IP>`, `smbclient -L //<IP> -N`, `rpcclient`, `nmap --script smb-enum-shares`
   - **วิธีป้องกัน:** ปิด **Null Session**, ปิด SMBv1 ใช้ SMBv3 แทน, บล็อกพอร์ต 139/445 จากภายนอก
3. **SNMP Enumeration (Port `161` UDP Query, `162` UDP Trap)**
   - **คืออะไร:** *Simple Network Management Protocol* โปรโตคอลสำหรับตรวจสอบและบริหารจัดการอุปกรณ์เครือข่าย (Router, Switch, Server, Printer)
   - **ศัพท์สำคัญใน SNMP:**
     - **SNMP Manager / Agent:** ตัวควบคุมกลาง (Manager) กับตัวส่งข้อมูลบนอุปกรณ์ (Agent)
     - **MIB (Management Information Base):** ฐานข้อมูลโครงสร้างต้นไม้ที่เก็บค่าต่างๆ ของอุปกรณ์
     - **OID (Object Identifier):** รหัสตัวเลขที่ชี้ตำแหน่งข้อมูลใน MIB (เช่น ชื่อเครื่อง, การ์ดแลน, Process ที่รันอยู่)
     - **Community String:** ทำหน้าที่คล้าย "รหัสผ่าน" ใน SNMPv1 และ v2c ค่าเริ่มต้นที่อันตรายคือ **`public`** (อ่านอย่างเดียว) และ **`private`** (อ่านและแก้ไขได้!) ที่สำคัญคือ **SNMPv1/v2c ส่งข้อมูลแบบไม่เข้ารหัส (Plaintext)**
   - **เครื่องมือ:** `snmpwalk -v 2c -c public <IP>`, `snmp-check`, `onesixtyone`
   - **วิธีป้องกัน:** อัปเกรดเป็น **SNMPv3** (มีทั้ง Authentication + Encryption) และเปลี่ยน Community String ค่าเริ่มต้น
4. **LDAP Enumeration (Port `389` LDAP / `636` LDAPS)**
   - **คืออะไร:** *Lightweight Directory Access Protocol* โปรโตคอลสืบค้นระบบสมุดรายชื่อองค์กร เช่น **Microsoft Active Directory (AD)** สามารถดึงรายชื่อพนักงาน อีเมล แผนก (OU) และกลุ่มสิทธิ์ (เช่น Domain Admins) ได้หากเปิด Anonymous Bind ไว้
   - **เครื่องมือ:** `ldapsearch -x -h <IP>`, `nmap --script ldap-search`
   - **วิธีป้องกัน:** ปิด Anonymous Bind และบังคับใช้ **LDAPS (Port 636)** ที่เข้ารหัสด้วย TLS
5. **DNS Enumeration & Zone Transfer (Port `53` UDP/TCP)**
   - **คืออะไร:** การไล่หา Subdomain, ชื่อเครื่อง และ IP ทั้งหมดในองค์กร
   - **DNS Zone Transfer (`AXFR` — ใช้ TCP Port 53):** ปกติมีไว้คัดลอกฐานข้อมูล DNS จาก Primary ไป Secondary Server แต่ถ้าแอดมินตั้งค่าพลาดอนุญาตให้ใครก็ได้ขอ `AXFR` แฮกเกอร์จะโหลดแผนผังโดเมนทั้งหมดขององค์กรได้ในคำสั่งเดียว!
   - **เครื่องมือ:** `dig @<ns> <domain> axfr`, `host -l <domain> <ns>`, `dnsenum`, `dnsrecon`
   - **วิธีป้องกัน:** ปิด Zone Transfer สำหรับบุคคลทั่วไป อนุญาตเฉพาะ Secondary DNS Server ที่เชื่อถือได้เท่านั้น
6. **NFS Enumeration (Port `2049` NFS, `111` RPC)**
   - **คืออะไร:** *Network File System* ระบบแชร์โฟลเดอร์ข้ามเครือข่ายของ **Linux/Unix**
   - **จุดอ่อนสำคัญ:** เปิดแชร์ให้ทุกคน (`*`) หรือเปิด option **`no_root_squash`** (ทำให้สิทธิ์ root จากเครื่องผู้โจมตีกลายเป็น root บนเซิร์ฟเวอร์ด้วย → ยกระดับสิทธิ์ได้!)
   - **เครื่องมือ:** `showmount -e <IP>` (ดูรายการโฟลเดอร์ที่แชร์), `mount -t nfs`
   - **วิธีป้องกัน:** จำกัด IP ที่เข้าถึงได้ และใช้ `root_squash` เสมอ
7. **SMTP Enumeration (Port `25` TCP)**
   - **คืออะไร:** *Simple Mail Transfer Protocol* โปรโตคอลส่งอีเมล — แฮกเกอร์ใช้คำสั่งมาตรฐาน 3 ตัวเพื่อเช็กว่าอีเมล/User นั้นมีอยู่จริงไหม:
     - **`VRFY`** (Verify) → ตรวจสอบว่าชื่อผู้ใช้นี้มีอยู่จริงหรือไม่
     - **`EXPN`** (Expand) → ขยายรายชื่อสมาชิกใน Mailing List
     - **`RCPT TO`** → ทดสอบว่าเซิร์ฟเวอร์ยอมรับผู้รับอีเมลนี้หรือไม่
   - **วิธีป้องกัน:** ปิดคำสั่ง `VRFY` และ `EXPN` บน Mail Server
8. **NTP Enumeration (Port `123` UDP)**
   - **คืออะไร:** *Network Time Protocol* โปรโตคอลเทียบเวลา — ใช้ดึงรายชื่อเครื่องลูกข่ายที่เชื่อมต่อ IP ภายใน และข้อมูล OS ได้ด้วย `ntpq` / `ntpdc`

---

## 6. Lecture 3b: Vulnerability Assessment (VA)

> สไลด์เต็ม: [Lecture_3b_Vulnerability_Assessment.md](./Lecture_3b_Vulnerability_Assessment.md)

### 6.1 แยก 4 คำศัพท์พื้นฐานให้ขาด (ออกสอบบ่อยมาก!)

| คำศัพท์ | ความหมาย | ตัวอย่างด้านไอที | เปรียบเทียบกับบ้าน |
| :--- | :--- | :--- | :--- |
| **Vulnerability (ช่องโหว่)** | **จุดอ่อน ข้อบกพร่อง หรือช่องว่าง** ในระบบ/ซอฟต์แวร์/การตั้งค่า | Apache ไม่ได้อัปเดตแพตช์, รหัส `admin/admin`, SQL Injection | หน้าต่างบ้านลืมล็อก |
| **Threat (ภัยคุกคาม)** | **บุคคล เหตุการณ์ หรือสิ่งใดก็ตาม** ที่มีโอกาสมาโจมตีช่องโหว่ | แฮกเกอร์, มัลแวร์, พนักงานไม่หวังดี, ไฟไหม้ | โจรที่เดินอยู่หน้าบ้าน |
| **Exploit (การเจาะช่องโหว่)** | **โค้ด เครื่องมือ หรือวิธีการ** ที่ใช้เจาะเข้าไปทางช่องโหว่นั้นจริงๆ | โมดูล Metasploit สำหรับเจาะ CVE นั้น | การปีนเข้าทางหน้าต่างที่ไม่ได้ล็อก |
| **Risk (ความเสี่ยง)** | **โอกาสและระดับความเสียหาย** หาก Threat เจาะ Vulnerability สำเร็จ ($\text{Risk} = \text{Threat} \times \text{Vulnerability} \times \text{Impact}$) | ข้อมูลลูกค้าหลุด เสียเงินค่าปรับ ระบบล่ม | โอกาสที่บ้านจะถูกยกเค้าและสูญเสียทรัพย์สิน |

- **ตัวอย่างช่องโหว่ที่พบบ่อย 5 แบบในสไลด์:**
  1. ซอฟต์แวร์ที่ไม่อัปเดตแพตช์ (Unpatched software)
  2. รหัสผ่านอ่อนแอหรือค่าเริ่มต้น (Weak/default credentials)
  3. การตั้งค่า Firewall หรือสิทธิ์ผิดพลาด (Misconfiguration)
  4. การเขียนโค้ดไม่ปลอดภัย (เช่น **SQL Injection / SQLi**, **Cross-Site Scripting / XSS**)
  5. ไม่มีการเข้ารหัสข้อมูล (ใช้ HTTP แทน HTTPS)

### 6.2 Vulnerability Assessment (VA) vs. Penetration Testing (PenTest)
- **Vulnerability Assessment (VA) คืออะไร?**
  - กระบวนการอย่างเป็นระบบในการ **ค้นหา (Identify) วิเคราะห์ (Analyze) จำแนก (Classify) และจัดลำดับความสำคัญ (Prioritize)** ของช่องโหว่ในระบบ เครือข่าย และแอปพลิเคชัน **ก่อนที่แฮกเกอร์จะใช้ประโยชน์**
  - **ทำไมต้องทำ VA?** ป้องกันเชิงรุก (Proactive Defense), ทำตามกฎหมาย/มาตรฐาน (**PCI-DSS**, **HIPAA**, **ISO 27001**, **GDPR**), ลดค่าใช้จ่าย (ซ่อมก่อนถูกแฮกถูกกว่าแก้หลังข้อมูลรั่ว), บริหารความเสี่ยง
- **VA vs. Penetration Testing (ออกกากบาทบ่อยสุดในบทนี้!):**

| หัวข้อเปรียบเทียบ | Vulnerability Assessment (VA) | Penetration Testing (PenTest) |
| :--- | :--- | :--- |
| **เป้าหมายหลัก** | **ค้นหาและจัดลำดับ** ช่องโหว่ให้ครอบคลุมมากที่สุด | **ลงมือเจาะ (Exploit)** เพื่อพิสูจน์ว่าแฮกได้จริงและเสียหายแค่ไหน |
| **ลักษณะการตรวจ** | เน้น **กว้าง (Breadth)** — ตรวจหลายเครื่อง หลายระบบ | เน้น **ลึก (Depth)** — เจาะลึกจุดอ่อนจนเข้ายึดระบบได้ |
| **วิธีการ** | ส่วนใหญ่ใช้เครื่องมืออัตโนมัติ + ตรวจสอบซ้ำ | ส่วนใหญ่ใช้คนทำ (Manual) + เครื่องมือเจาะ |
| **ระดับความเสี่ยงต่อระบบ** | ต่ำ (ไม่เจาะจริง ไม่ทำให้ระบบพัง) | สูง (จำลองการโจมตีจริง) |
| **ความถี่และค่าใช้จ่าย** | ทำบ่อย/ต่อเนื่อง (รายสัปดาห์-เดือน), ค่าใช้จ่ายถูกกว่า | ทำเป็นระยะ (รายปีหรือหลังเปลี่ยนระบบใหญ่), ค่าใช้จ่ายสูงกว่า |

### 6.3 ประเภทของ VA และ Credentialed vs. Non-Credentialed Scan
- **ประเภทของ VA ตามเป้าหมาย:** Network-Based VA, Host-Based VA, Web Application VA (OWASP Top 10: SQLi, XSS), Database VA, Wireless VA, Cloud VA
- **Credentialed vs. Non-Credentialed Scan:**
  - **Credentialed (Authenticated) Scan:** สแกนโดย **ใส่สิทธิ์ล็อกอิน** (มุมมองคนใน/แอดมิน) → เห็นลึกถึงแพตช์ที่ขาด การตั้งค่าภายใน แม่นยำกว่า False Positive/Negative น้อยกว่า
  - **Non-Credentialed (Unauthenticated) Scan:** สแกนโดย **ไม่ใช้รหัสผ่าน** (มุมมองแฮกเกอร์ภายนอก) → เห็นเฉพาะพอร์ตและบริการที่เปิดออกสู่ภายนอก อาจพลาดช่องโหว่ภายในเครื่อง

### 6.4 ขั้นตอน VA Lifecycle (7 ขั้นตอน)
1. **Asset Discovery & Inventory** (สำรวจทรัพย์สินทั้งหมดในขอบเขต)
2. **Vulnerability Scanning / Identification** (สแกนค้นหาช่องโหว่)
3. **Analysis & Validation** (ตรวจสอบยืนยันและคัดกรอง False Positive)
4. **Risk Scoring & Prioritization** (ให้คะแนน CVSS และจัดลำดับความสำคัญ)
5. **Remediation & Mitigation** (อัปเดตแพตช์ แก้การตั้งค่า)
6. **Verification / Rescanning** (สแกนซ้ำเพื่อยืนยันว่าแก้หายจริง)
7. **Reporting & Continuous Monitoring** (ทำรายงานและสแกนต่อเนื่องสม่ำเสมอ)

### 6.5 มาตรฐานช่องโหว่: CVE, CWE, CVSS, NVD (ออกทั้งกากบาทและเติมคำ!)
- **`CVE` (Common Vulnerabilities and Exposures):** **รหัสประจำตัวมาตรฐาน** ของช่องโหว่เฉพาะตัวในซอฟต์แวร์ที่เปิดเผยสาธารณะ ดูแลโดย MITRE (รูปแบบ `CVE-ปี-เลขรหัส` เช่น `CVE-2021-44228` = Log4Shell)
- **`CWE` (Common Weakness Enumeration):** **หมวดหมู่ประเภทของจุดอ่อนต้นเหตุ** เช่น `CWE-89` = SQL Injection, `CWE-79` = XSS *(จำง่ายๆ: **CVE** = เคสเฉพาะของโปรแกรมนั้น, **CWE** = ประเภทของโรค/จุดอ่อน)*
- **`NVD` (National Vulnerability Database):** ฐานข้อมูลช่องโหว่ของรัฐบาลสหรัฐฯ (NIST) ที่นำ CVE มาใส่คะแนน CVSS และวิธีแก้
- **`CVSS` (Common Vulnerability Scoring System):** **ระบบให้คะแนนความรุนแรงของช่องโหว่ 0.0 – 10.0** ประกอบด้วย 3 กลุ่มตัวชี้วัดคือ **Base Metrics** (คุณสมบัติพื้นฐานคงที่), **Temporal Metrics** (เปลี่ยนตามเวลา เช่น มีแพตช์หรือ Exploit ออกมาแล้วหรือยัง), และ **Environmental Metrics** (ปรับตามความสำคัญของระบบในองค์กรนั้น)

| ระดับความรุนแรง CVSS v3.x | ช่วงคะแนน |
| :--- | :--- |
| **None** | `0.0` |
| **Low** | `0.1 – 3.9` |
| **Medium** | `4.0 – 6.9` |
| **High** | `7.0 – 8.9` |
| **Critical** | `9.0 – 10.0` |

### 6.6 เครื่องมือ Vulnerability Assessment ยอดนิยม
- **`Nessus` (Tenable):** เครื่องมือสแกนช่องโหว่มาตรฐานอุตสาหกรรม (Commercial/Essentials) ครบเครื่องทั้ง Network, Host, Compliance
- **`OpenVAS / Greenbone`:** เครื่องมือสแกนช่องโหว่เครือข่ายแบบ **Open-source (ฟรี)** ที่ทรงพลัง
- **`Nmap (NSE)`:** ใช้ Nmap Scripting Engine (`nmap --script vuln <IP>`) เพื่อตรวจช่องโหว่เบื้องต้น
- **`Nikto`:** เครื่องมือ Open-source สำหรับสแกนช่องโหว่ **Web Server** โดยเฉพาะ (เช็กเวอร์ชันเก่า ไฟล์อันตราย)
- **`OWASP ZAP` / `Burp Suite`:** เครื่องมือตรวจจับช่องโหว่ **Web Application** (SQLi, XSS, OWASP Top 10) แบบ Intercepting Proxy + Scanner
- **`Qualys` / `Rapid7 Nexpose (InsightVM)`:** แพลตฟอร์มจัดการช่องโหว่ระดับองค์กรขนาดใหญ่

### 6.7 False Positive vs. False Negative (ออกสอบเกือบทุกปี!)
- **False Positive (ผลบวกลวง):** สแกนเนอร์แจ้งว่า **มีช่องโหว่ ทั้งที่ความจริงไม่มี** → ข้อเสียคือเปลืองเวลาแอดมินไปไล่เช็ก
- **False Negative (ผลลบลวง):** สแกนเนอร์แจ้งว่า **ไม่มีช่องโหว่ ทั้งที่ความจริงมีช่องโหว่อยู่!** → **อันตรายที่สุด** เพราะทำให้องค์กรชะล่าใจและโดนแฮกได้
- **True Positive:** มีช่องโหว่จริง และสแกนเจอถูกต้อง
- **True Negative:** ไม่มีช่องโหว่ และสแกนไม่เจอถูกต้อง

---

## 7. โพยท่องจำ 5 นาทีก่อนเข้าห้องสอบ

### ตารางคำย่อสำคัญ (Acronyms)
| คำย่อ | ชื่อเต็ม | ความหมายสั้นๆ |
| :--- | :--- | :--- |
| **CIA** | Confidentiality, Integrity, Availability | หลัก 3 ประการความปลอดภัยข้อมูล |
| **OSINT** | Open Source Intelligence | ข่าวกรองจากแหล่งเปิดสาธารณะ |
| **DNS** | Domain Name System | แปลงชื่อโดเมนเป็น IP |
| **ICMP** | Internet Control Message Protocol | โปรโตคอลที่ใช้ใน Ping / Ping Sweep |
| **ARP** | Address Resolution Protocol | แปลง IP เป็น MAC Address ในวง LAN |
| **IDS / IPS** | Intrusion Detection / Prevention System | ระบบตรวจจับ / ป้องกันการบุกรุก |
| **Nmap** | Network Mapper | เครื่องมือสแกนเครือข่ายหลัก |
| **SMB** | Server Message Block | โปรโตคอลแชร์ไฟล์/เครื่องพิมพ์ (Windows/Samba) |
| **NetBIOS** | Network Basic Input/Output System | โปรโตคอลสื่อสารชื่อเครื่องในวง LAN |
| **SNMP** | Simple Network Management Protocol | โปรโตคอลมอนิเตอร์อุปกรณ์เครือข่าย |
| **MIB / OID** | Management Information Base / Object Identifier | ฐานข้อมูล / รหัสชี้ค่าข้อมูลใน SNMP |
| **LDAP** | Lightweight Directory Access Protocol | โปรโตคอลสืบค้น Directory (Active Directory) |
| **NFS** | Network File System | ระบบแชร์ไฟล์ของ Linux/Unix |
| **SMTP** | Simple Mail Transfer Protocol | โปรโตคอลส่งอีเมล |
| **NTP** | Network Time Protocol | โปรโตคอลเทียบเวลาเครือข่าย |
| **CVE** | Common Vulnerabilities and Exposures | รหัสประจำตัวช่องโหว่มาตรฐาน |
| **CWE** | Common Weakness Enumeration | หมวดหมู่ประเภทจุดอ่อนต้นเหตุ |
| **CVSS** | Common Vulnerability Scoring System | ระบบให้คะแนนความรุนแรงช่องโหว่ (0.0–10.0) |
| **NVD** | National Vulnerability Database | ฐานข้อมูลช่องโหว่ของ NIST สหรัฐฯ |

### ตารางพอร์ตมาตรฐานที่ต้องจำ
| Port | Protocol / Service | Port | Protocol / Service |
| :--- | :--- | :--- | :--- |
| **21** | FTP | **137–139** | NetBIOS (139 = SMB over NetBIOS) |
| **22** | SSH | **161 / 162** | SNMP Query / Trap (UDP) |
| **25** | SMTP | **389 / 636** | LDAP / LDAPS (TLS) |
| **53** | DNS (TCP 53 = Zone Transfer `AXFR`) | **443** | HTTPS |
| **80** | HTTP | **445** | SMB (Direct SMB) |
| **111** | RPC (ใช้คู่กับ NFS) | **2049** | NFS |
| **123** | NTP (UDP) | | |

---

## 8. แนวข้อสอบจำลองสั้นๆ สไตล์อาจารย์ (Bilingual EN/TH + English Keywords)

> อาจารย์สอนเป็น **ภาษาอังกฤษ** — ข้อสอบจำลองด้านล่างใส่ทั้ง **ประโยคภาษาอังกฤษแบบข้อสอบจริง** + คำแปลไทย และเน้น **`English Keywords`** ในทุกเฉลยครับ!

### ชุด A: Multiple Choice / ข้อสอบกากบาท (25 ข้อ)

**Lecture 1: Intro & Footprinting / OSINT**
1. **Which statement best explains the difference between Cyber Security and Information Security?** *(ความต่าง Cyber Security vs InfoSec)*
   - A. Cyber Security protects only paper files, while InfoSec protects only computers
   - B. Cyber Security protects digital systems, networks, and programs, while InfoSec protects both digital and physical information
   - C. Both terms have the exact same meaning
   - D. InfoSec is used only in government agencies
2. **Preventing unauthorized modification or tampering of data corresponds to which pillar of the CIA Triad?** *(ป้องกันการแก้ไขข้อมูล)*
   - A. Confidentiality  B. Integrity  C. Availability  D. Authentication
3. **Where does Footprinting (Reconnaissance) fit in the Ethical Hacking lifecycle?** *(Footprinting อยู่ขั้นไหน?)*
   - A. First phase (information gathering before scanning/attack)
   - B. After Enumeration
   - C. After Exploitation
   - D. Final reporting phase
4. **Which of the following is an example of Passive Reconnaissance?** *(ตัวอย่าง Passive Recon)*
   - A. Running `nmap -sS` against a target server
   - B. Performing a Ping Sweep across a subnet
   - C. Gathering data using Google Dorks, WHOIS, and Shodan
   - D. Connecting to port 80 with `telnet`
5. **Which Google Dork searches specifically for PDF files on `example.com`?** *(หาไฟล์ PDF บน example.com)*
   - A. `site:example.com filetype:pdf`
   - B. `inurl:example.com intitle:pdf`
   - C. `cache:example.com pdf`
   - D. `intext:example.com ext:doc`
6. **Which tools are used for Metadata Extraction (author, company, GPS, software version) from PDFs and DOCX?** *(ดึง Metadata)*
   - A. `FOCA` and `exiftool`  B. `Zenmap`  C. `arp-scan`  D. `snmpwalk`
7. **"Google is for websites. ______ is for devices on the internet."**
   - A. Censys  B. Shodan  C. Maltego  D. Wappalyzer
8. **Which tools analyze a website's full technology stack (hosting, frameworks, CDN/firewall)?** *(วิเคราะห์ Tech Stack เว็บ)*
   - A. `theHarvester`  B. `BuiltWith` / `Wappalyzer`  C. `fping`  D. `Nikto`

**Lecture 2: Network Scanning**
9. **What is Network Scanning?** *(Network Scanning คืออะไร?)*
   - A. Searching employee profiles on LinkedIn
   - B. Actively probing a network to discover live hosts, open ports, running services/versions, OS, and firewalls
   - C. Writing a CVSS severity report
   - D. Looking up domain registration details in WHOIS
10. **What is the first step of scanning (before port scanning) to find online devices?** *(ขั้นแรกของการสแกนก่อน Port Scan)*
    - A. Banner Grabbing  B. Host Discovery  C. Zone Transfer  D. Vulnerability Scoring
11. **Why is ARP Scan highly effective for discovering live hosts inside a LAN?** *(ข้อดี ARP Scan ใน LAN)*
    - A. It can scan targets across the global internet
    - B. It works even if ICMP (Ping) is blocked by hosts or firewalls
    - C. It cracks Windows Active Directory passwords
    - D. It works across multiple routers outside the LAN
12. **Which scan is known as a "Half-Open Scan" because it sends `RST` instead of completing the 3-way handshake with `ACK`?** *(Half-Open Scan)*
    - A. TCP Connect Scan (`-sT`)  B. SYN Scan (`-sS`)  C. ACK Scan (`-sA`)  D. XMAS Scan (`-sX`)
13. **Which scan does NOT check open/closed ports, but helps map firewall rules (filtered vs. unfiltered)?** *(ไม่เช็ก Open/Closed แต่เช็ก Firewall)*
    - A. SYN Scan  B. ACK Scan  C. XMAS Scan  D. NULL Scan
14. **Which TCP flags are enabled in an XMAS Scan (`nmap -sX`)?** *(Flag ของ XMAS Scan)*
    - A. `SYN, ACK`  B. `FIN, PSH, URG`  C. `RST, ACK`  D. No flags set
15. **Which of the following is an example of Passive Banner Grabbing?** *(Passive Banner Grabbing)*
    - A. Running `curl -I http://<IP>`
    - B. Running `nmap -sV <IP>`
    - C. Sniffing traffic using `Wireshark` or `tcpdump` with no direct interaction
    - D. Running `telnet <IP> 80`
16. **Which Firewall Evasion technique is used in `nmap -D 192.168.1.1,192.168.1.2,ME <target>`?**
    - A. Fragmentation  B. Decoy Scan  C. Source Port Manipulation  D. Timing Delay
17. **Which Apache configuration protects against Banner Grabbing?** *(ปิด Banner บน Apache)*
    - A. `ServerTokens Prod` and `ServerSignature Off`
    - B. `no_root_squash`
    - C. `AXFR Allow All`
    - D. `Community String = public`

**Lecture 3a: Enumeration**
18. **How does Enumeration differ from Scanning?** *(Enumeration vs Scanning)*
    - A. Scanning is more intrusive and easily detected than Enumeration
    - B. Enumeration actively connects to extract detailed info (users, shares, SNMP, LDAP) and is more intrusive than Scanning
    - C. Enumeration only applies to web servers
    - D. Scanning and Enumeration are identical
19. **An unauthenticated connection to an SMB share (port 445/139) with empty username/password is called a _______.**
    - A. Half-Open Session  B. Null Session  C. Decoy Session  D. Blind Session
20. **Which SNMP version supports authentication and encryption and is recommended over v1/v2c?**
    - A. SNMPv1  B. SNMPv2  C. SNMPv2c  D. SNMPv3
21. **Which SMTP commands (port 25) are abused for user enumeration?** *(คำสั่งเช็ก User บน SMTP)*
    - A. `VRFY`, `EXPN`, `RCPT TO`  B. `GET`, `POST`, `HEAD`  C. `SYN`, `ACK`, `RST`  D. `AXFR`, `PTR`, `MX`

**Lecture 3b: Vulnerability Assessment**
22. **Unlocked window = Vulnerability, Burglar outside = Threat, Climbing through the window = _______.**
    - A. Risk  B. Exploit  C. Asset  D. Control
23. **Which statement correctly compares Vulnerability Assessment (VA) and Penetration Testing (PenTest)?**
    - A. VA focuses on breadth (identifying & prioritizing vulnerabilities without exploiting), while PenTest focuses on depth (actively exploiting vulnerabilities)
    - B. VA always exploits systems, while PenTest only runs automated scans
    - C. PenTest is run daily, while VA is run only once
    - D. Neither requires authorization
24. **What is the key advantage of a Credentialed Scan over a Non-Credentialed Scan?** *(ข้อดี Credentialed Scan)*
    - A. It requires no login credentials
    - B. It provides deeper visibility (missing patches, internal configs) and higher accuracy from an insider perspective
    - C. It only sees external open ports
    - D. It skips OS detection completely
25. **Why is a False Negative the most dangerous result in Vulnerability Assessment?** *(ทำไม False Negative อันตรายสุด?)*
    - A. It wastes time checking non-existent issues
    - B. It fails to detect a real vulnerability, creating a false sense of security and leaving the system exposed
    - C. It automatically reboots the server
    - D. It resets CVSS scores to 0.0

<details>
<summary><b>คลิกเพื่อดูเฉลย ชุด A (25 ข้อ + English Keywords)</b></summary>

1. **B** — `digital systems/networks` (Cyber Security) vs `digital & physical information` (InfoSec)
2. **B** — `Integrity` = prevent unauthorized modification/tampering
3. **A** — `First phase`, `information gathering`
4. **C** — `Passive Reconnaissance` = `without direct interaction` (Google Dorks, WHOIS, Shodan)
5. **A** — `site:` (domain) + `filetype:` (extension)
6. **A** — `Metadata Extraction`: `FOCA` (GUI) & `exiftool` (CLI)
7. **B** — `Shodan` = search engine for internet-connected devices/IoT
8. **B** — `BuiltWith` / `Wappalyzer` = website technology stack
9. **B** — `Network Scanning` = `active probing`, `live hosts`, `open ports`, `services/versions`, `OS`, `firewalls`
10. **B** — `Host Discovery` (`Ping Sweep` / `ARP Scan`)
11. **B** — `ARP Scan` = Layer 2 LAN, works even when `ICMP is blocked`
12. **B** — `SYN Scan` (`-sS`) = `Half-Open Scan` (`SYN` → `SYN-ACK` → `RST`)
13. **B** — `ACK Scan` (`-sA`) = `firewall rules` (`filtered` vs `unfiltered`)
14. **B** — `XMAS Scan` (`-sX`) = `FIN`, `PSH`, `URG`
15. **C** — `Passive Banner Grabbing` = `sniffing` (`Wireshark`/`tcpdump`), `no direct interaction`
16. **B** — `Decoy Scan` (`-D` adds fake source IPs alongside `ME`)
17. **A** — Apache banner hardening: `ServerTokens Prod` & `ServerSignature Off`
18. **B** — `Enumeration` = `active connection`, `detailed info` (`users`, `shares`, `configs`), `more intrusive`
19. **B** — `Null Session` (empty username & password on SMB `IPC$`)
20. **D** — `SNMPv3` = `authentication` + `encryption`
21. **A** — SMTP enumeration commands: `VRFY`, `EXPN`, `RCPT TO`
22. **B** — `Exploit` = taking advantage of a vulnerability
23. **A** — VA = `breadth` (`identify & prioritize`), PenTest = `depth` (`actively exploit`)
24. **B** — `Credentialed (Authenticated) Scan` = `insider perspective`, `missing patches`, `higher accuracy`
25. **B** — `False Negative` = `fails to detect real vulnerability` (`most dangerous`)

</details>

---

### ชุด B: Fill-in-the-Blank / ข้อสอบเติมคำภาษาอังกฤษ (15 ข้อ)

1. The three pillars of the **CIA Triad** are Confidentiality, Integrity, and `____________`.
2. Intelligence gathered from publicly available sources is abbreviated as `____________`.
3. The CLI tool for Email Harvesting used via `______ -d example.com -b google` is `____________`.
4. Sending **ICMP Echo Requests** to multiple IP addresses to find live hosts is called a `____________`.
5. The protocol used inside a LAN to resolve an IP address to a MAC address is `____________`.
6. The **TCP 3-Way Handshake** consists of `SYN` → `________` → `ACK`.
7. A port scan that sends TCP packets with **no flags set** is called a `____________` Scan (`nmap -sN`).
8. The official graphical user interface (GUI) for Nmap is called `____________`.
9. The Nmap option used for **Service & Version detection** is `nmap ______ <IP>`.
10. The Nmap option used for **Packet Fragmentation** (firewall evasion) is `nmap ______ <target>`.
11. The default port for **SMB** (Direct) is `______`, and for unencrypted **LDAP** is `______`.
12. The default read-only **Community String** in SNMPv1/v2c is `____________`.
13. Replicating an entire DNS database from a DNS server is called a DNS Zone Transfer using the `____________` request type.
14. A unique identifier for a specific public vulnerability (e.g., `CVE-2021-44228`) is called a `______`, while a root-cause weakness category (e.g., `CWE-89`) is called a `______`.
15. A CVSS v3.x score between **9.0 and 10.0** corresponds to the `____________` severity rating.

<details>
<summary><b>คลิกเพื่อดูเฉลย ชุด B (15 ข้อ — Exact English Keywords)</b></summary>

1. **`Availability`**
2. **`OSINT`** *(Open Source Intelligence)*
3. **`theHarvester`**
4. **`Ping Sweep`**
5. **`ARP`** *(Address Resolution Protocol)*
6. **`SYN-ACK`** *(or `SYN+ACK`)*
7. **`NULL`** *(or `NULL Scan`)*
8. **`Zenmap`**
9. **`-sV`**
10. **`-f`**
11. **`445`** (SMB), **`389`** (LDAP)
12. **`public`** *(read-write default is `private`)*
13. **`AXFR`**
14. **`CVE`**, **`CWE`**
15. **`Critical`**

</details>

---

### ชุด C: Short-Answer Practice / ซ้อมตอบสั้นๆ 1–2 ประโยค (English Model Answers + Keywords)

ลองตอบเป็นภาษาอังกฤษสั้นๆ ก่อนเปิดดูคีย์เวิร์ดที่อาจารย์ให้คะแนนครับ:

1. **What is Network Scanning?**
2. **What is Footprinting (Reconnaissance), and how does it differ from Scanning?**
3. **What is the difference between Passive and Active Reconnaissance?**
4. **What is Banner Grabbing, and what are its two types?**
5. **What is Enumeration, and what information does it extract?**
6. **Explain the difference between Vulnerability, Threat, Exploit, and Risk.**
7. **What is Vulnerability Assessment (VA), and how does it differ from Penetration Testing?**
8. **Explain CVE, CWE, and CVSS.**
9. **What is the difference between False Positive and False Negative? Which is more dangerous?**
10. **What is Firewall Evasion? Give 2 examples.**

<details>
<summary><b>คลิกเพื่อดูแนวคำตอบภาษาอังกฤษ + Keywords เก็บคะแนนเต็ม (ชุด C)</b></summary>

1. **Network Scanning:** The process of **actively probing a network** to discover **live hosts**, **open ports**, **running services and versions**, **operating systems (OS)**, and **firewalls**.
   - *Keywords:* `active probing`, `live hosts`, `open ports`, `services & versions`, `OS`, `firewalls`
2. **Footprinting vs. Scanning:** **Footprinting** is the **first phase** of ethical hacking to gather **general target info** (organization, domains, IPs, emails), whereas **Scanning** comes next and **actively probes** the network to find **live hosts, open ports, and services**.
   - *Keywords:* `first phase`, `information gathering` vs `active probing`, `live hosts`, `open ports`
3. **Passive vs. Active Recon:** **Passive Reconnaissance** collects information from public sources **without directly interacting** with the target (low detection risk; e.g., Google Dorks, WHOIS, Shodan), while **Active Reconnaissance** **directly interacts** with the target system (more detailed, higher detection risk; e.g., Ping, Nmap).
   - *Keywords:* `without direct interaction`, `low detection risk` vs `direct interaction`, `detectable`
4. **Banner Grabbing:** Collecting **software name, version, and OS banners** from network services. Two types: **Passive** (sniffing traffic via `Wireshark`/`tcpdump`, no direct interaction) and **Active** (sending direct requests via `telnet`/`nc`/`curl`/`nmap -sV`).
   - *Keywords:* `software version/OS`, `Passive (sniffing)` vs `Active (direct requests)`
5. **Enumeration:** **Actively connecting** to a target system to extract **detailed, structured information** such as **usernames**, **groups**, **shared folders (shares)**, **routing tables**, **SNMP MIBs**, **LDAP entries**, and **DNS records**.
   - *Keywords:* `active connection`, `detailed information`, `usernames`, `groups`, `shares`, `configurations`
6. **Vulnerability / Threat / Exploit / Risk:** **Vulnerability** = **weakness/flaw** in a system; **Threat** = **potential danger/actor** that may exploit it; **Exploit** = **code/method/tool** used to take advantage of the flaw; **Risk** = **likelihood and impact** of damage ($\text{Threat} \times \text{Vulnerability} \times \text{Impact}$).
   - *Keywords:* `weakness/flaw`, `potential danger`, `code/method to exploit`, `likelihood & impact`
7. **VA vs. PenTest:** **Vulnerability Assessment (VA)** is the systematic process of **identifying, analyzing, classifying, and prioritizing** vulnerabilities (**breadth**, **no exploitation**), whereas **Penetration Testing (PenTest)** **actively exploits** vulnerabilities (**depth**) to test real-world impact.
   - *Keywords:* `identify, classify, prioritize`, `breadth` (VA) vs `actively exploit`, `depth` (PenTest)
8. **CVE / CWE / CVSS:** **CVE** = **unique standard ID** for a specific public vulnerability; **CWE** = **category of root-cause weakness** types; **CVSS** = **0.0–10.0 numerical severity scoring system** (`None`, `Low`, `Medium`, `High`, `Critical`).
   - *Keywords:* `unique vulnerability ID`, `weakness category`, `severity score 0.0–10.0`
9. **False Positive vs. False Negative:** **False Positive** = scanner reports a vulnerability that **does not exist**; **False Negative** = scanner **fails to detect a real vulnerability**. **False Negative is more dangerous** because it creates a false sense of security and leaves the system exposed.
   - *Keywords:* `does not exist` vs `fails to detect real vulnerability`, `most dangerous`, `false sense of security`
10. **Firewall Evasion:** Techniques used to **bypass firewall/IDS detection** so scans sneak past without triggering alarms. Examples: **Packet Fragmentation (`-f`)**, **Decoy Scans (`-D`)**, **Source Port Manipulation (`--source-port 53/443`)**, **Timing (low and slow)**.
    - *Keywords:* `bypass firewall/IDS`, `Fragmentation`, `Decoy Scans`, `Source Port Manipulation`, `Timing`

</details>
