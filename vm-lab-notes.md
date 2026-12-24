# VMware Lab Environment & IP Reference

> Recorded: 2026-12-17 | Network Mode: VMware NAT (`192.168.48.0/24`)

## Virtual Machines

| VM | Hostname | IP Address | Netmask | MAC Address | Login | Path |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Kali Linux 2026.3** | `kali` | `192.168.48.129` | `255.255.255.0` | `00:0c:29:c4:7a:ae` | `kali` / `kali` | `D:\VMs\Kali\kali-linux-2026.3-vmware-amd64.vmwarevm\kali-linux-2026.3-vmware-amd64.vmx` |
| **Metasploitable 2** | `metasploitable` | `192.168.48.128` | `255.255.255.0` | `00:0c:29:fa:dd:2a` | `msfadmin` / `msfadmin` | `D:\VMs\Metasploitable2\Metasploitable2-Linux\Metasploitable.vmx` |
| **Windows 11 Pro** | `WIN11-LAB` | *(Pending setup)* | `255.255.255.0` | — | `user` / `1234` | `D:\VMs\Windows11\Windows11.vmx` |

> **Note:** VMware NAT uses DHCP, so IPs usually stay the same (`192.168.48.128` / `192.168.48.129`), but re-check with `ifconfig` / `ip a` if a VM reboots after a long gap.

---

## Quick Lab Commands (Target: Metasploitable 2 = `192.168.48.128`)

### 1. OS Fingerprinting
```bash
sudo nmap -O 192.168.48.128
sudo nmap -A -p 21,22,80,139,445 192.168.48.128
ping -c 3 192.168.48.128
```

### 2. SMB Enumeration
```bash
nmap -p 139,445 --script smb-enum-shares,smb-enum-users 192.168.48.128
smbclient -L //192.168.48.128 -N
enum4linux -a 192.168.48.128
```

### 3. NFS Enumeration
```bash
nmap -p 111,2049 --script nfs-showmount,nfs-ls 192.168.48.128
showmount -e 192.168.48.128
mkdir -p /tmp/nfs_test
sudo mount -t nfs -o vers=3 192.168.48.128:/ /tmp/nfs_test
ls -la /tmp/nfs_test
sudo umount /tmp/nfs_test
```

### 4. DNS Zone Transfer (Public Test Target)
```bash
dig ns zonetransfer.me
dig @nsztm2.digi.ninja zonetransfer.me axfr
host -l zonetransfer.me nsztm2.digi.ninja
```

### 5. Active Directory Enumeration (TryHackMe Free Room: `Attacktive Directory`)
```bash
# Connect to TryHackMe OpenVPN first: sudo openvpn <your-file>.ovpn
nmap -sC -sV <THM_TARGET_IP>
enum4linux -a <THM_TARGET_IP>
smbclient -L //<THM_TARGET_IP> -N
```
