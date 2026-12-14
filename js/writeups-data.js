const WRITEUPS = [
  {
    id: "thm-blue",
    title: "Blue",
    platform: "TryHackMe",
    difficulty: "Easy",
    date: "APR 2026",
    tags: ["SMB", "MS17-010", "EternalBlue", "Metasploit"],
    summary: "Exploiting the MS17-010 SMB vulnerability on a Windows 7 target and escalating privileges to NT AUTHORITY\\SYSTEM.",
    content: `
      <h3>1. Enumeration</h3>
      <p>Started with an Nmap service and script scan to identify open ports and SMB versions:</p>
      <pre>nmap -sC -sV -p- --script=vuln &lt;TARGET_IP&gt;</pre>
      <p>Port 445 (microsoft-ds) returned vulnerable to <strong>ms17-010</strong>.</p>

      <h3>2. Exploitation</h3>
      <p>Loaded the EternalBlue exploit module in Metasploit, configured <code>RHOSTS</code> and <code>LHOST</code>, and gained an initial shell before upgrading to Meterpreter via <code>post/multi/manage/shell_to_meterpreter</code>.</p>

      <h3>3. Post-Exploitation &amp; Lessons Learned</h3>
      <p>Migrated into a <code>NT AUTHORITY\\SYSTEM</code> process (<code>spoolsv.exe</code>), dumped NTLM hashes with <code>hashdump</code>, and retrieved the three flags. Key takeaway: disable SMBv1 and apply patch MS17-010.</p>
    `
  },
  {
    id: "htb-lame",
    title: "Lame",
    platform: "HackTheBox",
    difficulty: "Easy",
    date: "MAR 2026",
    tags: ["Samba", "CVE-2007-2447", "Linux"],
    summary: "Enumerating outdated Samba services and exploiting username map script command execution to obtain root access.",
    content: `
      <h3>1. Reconnaissance</h3>
      <p>Full port scan revealed FTP (21), SSH (22), and Samba 3.0.20-Debian on ports 139/445.</p>
      <pre>nmap -sC -sV -oA nmap/lame &lt;TARGET_IP&gt;</pre>

      <h3>2. Foothold</h3>
      <p>Samba 3.0.20 is vulnerable to CVE-2007-2447 ("Username map script" command execution). Connecting via <code>smbclient</code> with shell metacharacters in the username field provided an immediate root reverse shell.</p>
    `
  }
];
