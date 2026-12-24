# 02 — SMB Enumeration

- **Target:** Metasploitable 2 (`192.168.48.128`)
- **Attacker:** Kali Linux (`192.168.48.129`)
- **TryHackMe Reference (Verified):**
  - [Network Services](https://tryhackme.com/room/networkservices) *(Tasks 2–4: Understanding, Enumerating, and Exploiting SMB)*

---

## Step 1: Nmap SMB NSE Scripts (`smb-enum-shares`, `smb-enum-users`)

- **Command:** `nmap -p 139,445 --script smb-enum-shares,smb-enum-users 192.168.48.128`
- **Screenshot:** ![Nmap SMB Enumeration](../screenshots/02-smb-enumeration/01-nmap-smb-enum.jpg)
- **Output Summary:**
  - `139/tcp` (`netbios-ssn`) and `445/tcp` (`microsoft-ds`) are open; scan authenticated with `account_used: <blank>` (**Null Session**).
  - **5 SMB Shares discovered:**
    - `ADMIN$` (`STYPE_IPC`) — Anonymous access: `<none>`
    - `IPC$` (`STYPE_IPC`) — Anonymous access: **`READ/WRITE`**
    - `opt` (`STYPE_DISKTREE`) — Anonymous access: `<none>`
    - `print$` (`STYPE_DISKTREE`, `Path: C:\var\lib\samba\printers`) — Anonymous access: `<none>`
    - **`tmp`** (`STYPE_DISKTREE`, Comment: `oh noes!`, `Path: C:\tmp`) — Anonymous access: **`READ/WRITE`**
  - `smb-enum-users` returned no user output in this run (motivates deeper RPC/RID enumeration with `enum4linux` in Step 3).
- **Findings:** Anonymous (Null Session) access is enabled on both `IPC$` and the disk share `tmp` (`READ/WRITE`), exposing the server's `/tmp` directory to unauthenticated read/write access and enabling deeper enumeration via `IPC$`.

---

## Step 2: Listing & Connecting to Shares via `smbclient` (Null Session)

- **Commands:**
  ```bash
  smbclient -L //192.168.48.128 -N --option='client min protocol=NT1'
  smbclient //192.168.48.128/tmp -N --option='client min protocol=NT1' -c 'ls'
  ```
- **Screenshot:** ![smbclient Share Listing and tmp Access](../screenshots/02-smb-enumeration/02-smbclient-shares.jpg)
- **Output Summary:**
  - `Anonymous login successful` using legacy **SMB1 (`NT1`)** protocol negotiation.
  - Confirmed 5 shares (`print$`, `tmp`, `opt`, `IPC$`, `ADMIN$`) and Workgroup `WORKGROUP` (Master: `METASPLOITABLE`).
  - Successfully connected anonymously to `//192.168.48.128/tmp` and listed live files on the target's `/tmp` filesystem (`.ICE-unix`, `.X11-unix`, `.X0-lock`, `5177.jsvc_up`).
- **Findings:** Confirmed practical unauthenticated access to a writable host directory (`/tmp`) over deprecated **SMBv1 (`NT1`)**, demonstrating both weak access controls (Null Session enabled) and outdated protocol exposure.

---

## Step 3: Comprehensive Enumeration via `enum4linux`

- **Command:** `enum4linux -U -P 192.168.48.128`
- **Screenshots:**
  - ![enum4linux Users Enumeration](../screenshots/02-smb-enumeration/03a-enum4linux-users.png)
  - ![enum4linux User RID Summary](../screenshots/02-smb-enumeration/03b-enum4linux-users-list.png)
  - ![enum4linux Password Policy](../screenshots/02-smb-enumeration/03c-enum4linux-password-policy.jpg)
- **Output Summary:**
  - Confirmed Workgroup `WORKGROUP` and unauthenticated Null Session (`username '', password ''`).
  - **35 user accounts enumerated (`0x1`–`0x23`):** notably active interactive accounts **`msfadmin`** (`RID 0xbb8`, `acb 0x00000010`) and **`user`** (`RID 0xbba`, `Name: just a user`, `acb 0x00000010`), plus `service`, `root`, `postgres`, `mysql`, `tomcat55`, `www-data`, `distccd`, `proftpd`, `ftp`, `sshd`, `telnetd`, `postfix`, `irc`.
  - **Password Policy (`Domain: METASPLOITABLE`):**
    - `Minimum password length: 5` (`rpcclient`: `0`)
    - `Password Complexity: Disabled` (`Domain Password Complex: 0`)
    - `Maximum password age: Not Set`, `Password history length: None`
    - **`Account Lockout Threshold: None`**
- **Findings:** Null Session RPC enumeration leaked the entire `/etc/passwd` user roster (35 accounts) and revealed a dangerously weak password policy — no complexity enforcement and **no account lockout threshold**, enabling unrestricted brute-force / password-spraying attacks against discovered accounts like `msfadmin`, `user`, and `service`.

---

## Step 4: SMB Security & Vulnerability Assessment

- **Command:** `nmap -p 139,445 --script smb-protocols,smb-security-mode,smb-vuln-ms17-010 192.168.48.128`
- **Screenshot:** ![SMB Protocol and Security Mode](../screenshots/02-smb-enumeration/04-smb-security-vuln.jpg)
- **Output Summary:**
  - `smb-security-mode`: `account_used: guest`, `authentication_level: user`, **`message_signing: disabled (dangerous, but default)`**
  - `smb-protocols`: **`NT LM 0.12 (SMBv1) [dangerous, but default]`** (no SMBv2/SMBv3 support)
  - `smb-vuln-ms17-010`: Not applicable/not vulnerable (MS17-010 affects Windows `srv.sys`, whereas target runs Linux **Samba 3.0.20-Debian**, which is famously affected by **CVE-2007-2447** "Username map script" command execution).
- **Findings:** The SMB service runs exclusively on deprecated **SMBv1** with **SMB message signing disabled**, exposing the host to MitM/SMB relay attacks and known legacy Samba vulnerabilities.

---

## Summary & Key Takeaways

### SMB Enumeration Evidence Matrix (`192.168.48.128`)

| Technique / Tool | Command | Key Findings | Security Risk |
| :--- | :--- | :--- | :--- |
| **Nmap NSE Shares/Users** | `nmap -p 139,445 --script smb-enum-shares,smb-enum-users 192.168.48.128` | Null Session (`<blank>`); 5 shares (`ADMIN$`, `IPC$`, `opt`, `print$`, `tmp`); **`IPC$` & `tmp` = `READ/WRITE`** | High — unauthenticated share read/write + RPC access |
| **`smbclient` Access** | `smbclient -L //192.168.48.128 -N ...` & `//192.168.48.128/tmp -c 'ls'` | `Anonymous login successful` over **SMBv1 (`NT1`)**; Workgroup `WORKGROUP`; listed `/tmp` files directly | High — direct host filesystem exposure |
| **`enum4linux` Users & Policy** | `enum4linux -U -P 192.168.48.128` | **35 local users** leaked (`msfadmin`, `user`, `service`, `postgres`, `mysql`, `tomcat55`, etc.); Complexity `Disabled`; **Lockout Threshold `None`** | High — user disclosure + unlimited brute-force risk |
| **Nmap SMB Security Scripts** | `nmap -p 139,445 --script smb-protocols,smb-security-mode,smb-vuln-ms17-010 ...` | **SMBv1 only (`NT LM 0.12`)**, **`message_signing: disabled`**, legacy `Samba 3.0.20-Debian` (CVE-2007-2447) | Critical — outdated protocol, relay risk, known RCE version |

### Defensive Remediation Recommendations
1. **Disable Null Sessions / Anonymous Access:** Set `restrict anonymous = 2` and remove `guest ok = yes` on disk shares like `tmp` in `/etc/samba/smb.conf`.
2. **Disable SMBv1 and Enforce Signing:** Upgrade Samba to a supported version, require minimum `SMB2`/`SMB3` (`server min protocol = SMB2`), and enable mandatory SMB signing (`server signing = mandatory`).
3. **Harden Account & Lockout Policies:** Enforce strong password complexity, minimum length, and account lockout thresholds, and firewall ports `139`/`445` from untrusted networks.
