# 03 — NFS Enumeration

- **Target:** Metasploitable 2 (`192.168.48.128`)
- **Attacker:** Kali Linux (`192.168.48.129`)
- **TryHackMe Reference (Verified):**
  - [Network Services 2](https://tryhackme.com/room/networkservices2) *(Tasks 2–4: Understanding, Enumerating, and Exploiting NFS)*

---

## Step 1: Nmap RPC & NFS NSE Scripts

- **Command:** `nmap -p 111,2049 --script rpcinfo,nfs-showmount,nfs-ls,nfs-statfs 192.168.48.128`
- **Screenshot:** ![Nmap NFS NSE Scripts](../screenshots/03-nfs-enumeration/01-nmap-nfs-scripts.jpg)
- **Output Summary:**
  - `111/tcp` (`rpcbind`) and `2049/tcp` (`nfs`) are open.
  - **`nfs-showmount`:** Exports **`/ *`** — the **entire root filesystem (`/`)** is exported to **all hosts (`*`)** with no IP restriction!
  - **`nfs-ls`:** Shows `access: Read Lookup Modify Extend Delete NoExecute` on Volume `/` (listing `bin`, `home`, `lib`, `sbin`, `usr`, etc., owned by `UID 0 / GID 0`).
  - **`nfs-statfs`:** `/` filesystem is `22%` used (`7282168` 1K-blocks total).
  - **`rpcinfo`:** Reveals RPC services `rpcbind` (111), `nfs` v2/3/4 (2049), `mountd` v1/2/3 (`45889/tcp`, `41266/udp`), `nlockmgr` (`50351/tcp`, `44662/udp`), and `status` (`60920/tcp`, `58531/udp`).
- **Findings:** Exporting `/` with wildcard `*` and `Read/Modify/Delete` permissions is a **Critical misconfiguration** that exposes the entire Linux filesystem over the network without authentication.

---

## Step 2: Enumerating NFS Exports via `showmount` & `rpcinfo`

- **Commands:**
  ```bash
  showmount -e 192.168.48.128
  rpcinfo -p 192.168.48.128
  ```
- **Screenshot:** ![showmount and rpcinfo Output](../screenshots/03-nfs-enumeration/02-showmount-rpcinfo.png)
- **Output Summary:**
  - `Export list for 192.168.48.128:` → **`/ *`** (entire root filesystem exported globally).
  - `rpcinfo -p` listed all active RPC endpoints: `portmapper` (111), `nfs` v2/3/4 (2049), `mountd` v1/2/3 (41266/udp, 45889/tcp), `nlockmgr` (44662/udp, 50351/tcp), and `status` (58531/udp, 60920/tcp).
- **Findings:** Native `showmount` and `rpcinfo` utilities independently confirmed the global `/` NFS export and NFSv2/v3/v4 availability, showing we can mount the share directly using NFSv3 (`-o vers=3,nolock`).

---

## Step 3: Mounting the NFS Share & Inspecting Misconfigurations

- **Commands:**
  ```bash
  mkdir -p /tmp/nfs_test
  sudo mount -t nfs -o vers=3,nolock 192.168.48.128:/ /tmp/nfs_test
  ls -la /tmp/nfs_test
  cat /tmp/nfs_test/etc/exports
  ```
- **Screenshot:** ![NFS Mount and /etc/exports](../screenshots/03-nfs-enumeration/03-nfs-mount-exports.jpg)
- **Output Summary:**
  - Successfully mounted Metasploitable 2's root filesystem (`/`) onto `/tmp/nfs_test` with zero authentication.
  - Directory listing revealed the entire OS tree (`etc`, `home`, `root`, `var`, `usr`, etc.) and confirmed the exact kernel symlink **`vmlinuz -> boot/vmlinuz-2.6.24-16-server`** (directly validating Topic 1's `Linux 2.6.9 - 2.6.33` Nmap fingerprint).
  - `/etc/exports` contained:
    ```text
    /        *(rw,sync,no_root_squash,no_subtree_check)
    ```
- **Findings:** Confirmed a **Critical** NFS misconfiguration combining all four worst-case settings: exporting `/`, wildcard host `*`, read/write (`rw`), and **`no_root_squash`** — meaning a remote attacker running as local `root` inherits full `root` filesystem privileges on the target.

---

## Step 4: Inspecting Sensitive Files & Clean Unmounting

- **Commands:**
  ```bash
  sudo ls -la /tmp/nfs_test/root/.ssh
  sudo head -n 5 /tmp/nfs_test/etc/shadow
  sudo umount /tmp/nfs_test && rmdir /tmp/nfs_test
  ```
- **Screenshot:** ![NFS Root SSH and Shadow Verification](../screenshots/03-nfs-enumeration/04-nfs-sensitive-umount.png)
- **Output Summary:**
  - Accessed `/root/.ssh/` directly (`authorized_keys`, `known_hosts`), showing write-capable `root` ownership under `no_root_squash`.
  - Successfully read root-only `/etc/shadow` directly over NFS (revealing `root` MD5-crypt `$1$` password hash) without logging into the target.
  - Cleanly unmounted `/tmp/nfs_test` and removed the temporary mount directory.
- **Findings:** Verified full **Critical** root-level filesystem compromise solely via misconfigured NFS (`/` exported to `*` with `rw,no_root_squash`). In a real intrusion, an attacker could read password hashes or append an SSH public key to `/root/.ssh/authorized_keys` for immediate root shell access.

---

## Summary & Key Takeaways

### NFS Enumeration Evidence Matrix (`192.168.48.128`)

| Technique / Tool | Command | Key Findings | Security Risk |
| :--- | :--- | :--- | :--- |
| **Nmap NFS NSE Scripts** | `nmap -p 111,2049 --script rpcinfo,nfs-showmount,nfs-ls,nfs-statfs 192.168.48.128` | Export `/ *` with `Read/Modify/Delete`; RPC services (`rpcbind`, `nfs` v2/3/4, `mountd`, `nlockmgr`, `status`) | Critical — global root export exposed |
| **`showmount` & `rpcinfo`** | `showmount -e 192.168.48.128` & `rpcinfo -p 192.168.48.128` | Independently confirmed `/ *` export and active NFSv2/v3/v4 endpoints | Critical — unauthenticated mount allowed |
| **Mount & `/etc/exports`** | `sudo mount -t nfs -o vers=3,nolock 192.168.48.128:/ /tmp/nfs_test` | Mounted entire OS (`/`); `/etc/exports` = `/ *(rw,sync,no_root_squash,no_subtree_check)`; confirmed kernel `2.6.24-16-server` | Critical — `rw` + `no_root_squash` |
| **Privilege Impact Check** | `sudo ls -la /tmp/nfs_test/root/.ssh` & `sudo head -n 5 /tmp/nfs_test/etc/shadow` | Direct access to `/root/.ssh/authorized_keys` and `/etc/shadow` root password hash (`$1$`), then cleanly unmounted | Critical — equivalent to full remote `root` compromise |

### Defensive Remediation Recommendations
1. **Never Export `/` and Restrict Allowed Hosts:** Export only specific non-system directories and restrict `/etc/exports` to explicit trusted IP addresses/subnets instead of `*`.
2. **Enforce `root_squash` (or `all_squash`) and `ro` where possible:** Remove `no_root_squash` immediately so remote `root` users are mapped to an unprivileged account (`nobody`), and use `ro` (read-only) if write access is unnecessary.
3. **Upgrade to NFSv4 with Kerberos & Firewall Ports `111`/`2049`:** Restrict RPC/NFS ports via host firewall (`iptables`/`ufw`) to authorized management VLANs and disable unused legacy NFSv2/v3.
