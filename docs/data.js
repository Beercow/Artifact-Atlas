const DB={
 "groups": [
  "Event logs",
  "Registry",
  "Files & logs",
  "NTFS",
  "Databases",
  "Memory"
 ],
 "artifacts": [
  {
   "g": 0,
   "name": "Process creation",
   "path": "Security.evtx · 4688",
   "note": "Inspect image, creator and command line when enabled. Command arguments are optional.",
   "i": 0,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    97
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "Sysmon",
   "path": "Microsoft-Windows-Sysmon/Operational · 1, 3, 10, 11, 12–14, 19–22, 23, 26",
   "note": "Use ProcessGuid to join events. Coverage depends on configuration and retention.",
   "i": 1,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    111
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "PowerShell script blocks",
   "path": "Microsoft-Windows-PowerShell/Operational · 4104 | PowerShell logs",
   "note": "Reassemble multipart blocks. Content may be logged before a command succeeds.",
   "i": 2,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    110
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "Task Scheduler",
   "path": "Security.evtx · 4698, 4702 | TaskScheduler/Operational · 106, 200, 201",
   "note": "Compare creation and update XML with action start and completion.",
   "i": 3,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    38
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "Service installation",
   "path": "System.evtx · 7045 | Security.evtx · 4697 | System.evtx · 7036 (state change)",
   "note": "Installation records include service name and path. Confirm execution separately.",
   "i": 4,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    122
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "Authentication",
   "path": "Security.evtx · 4624, 4625, 4648",
   "note": "Check logon type, SID, source address and logon ID. Network logons are shared across protocols.",
   "i": 5,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    73
   ],
   "modules": [
    "EvtxECmd",
    "LogParser_LogonLogoffEvents"
   ]
  },
  {
   "g": 0,
   "name": "RDP sessions",
   "path": "TerminalServices-LocalSessionManager/Operational · 21, 24, 25 | RemoteConnectionManager/Operational · 1149",
   "note": "Distinguish authentication from session creation and reconnection.",
   "i": 6,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    109
   ],
   "modules": [
    "EvtxECmd",
    "EvtxECmd_RDP"
   ]
  },
  {
   "g": 0,
   "name": "SMB share auditing",
   "path": "Security.evtx · 5140, 5145 | SMBClient and SMBServer channels",
   "note": "Check share, source IP, relative path and requested access. An access check alone cannot confirm a write.",
   "i": 7,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    14
   ],
   "modules": [
    "EvtxECmd",
    "LogParser_DetailedNetworkShareAccess"
   ]
  },
  {
   "g": 0,
   "name": "WinRM",
   "path": "Microsoft-Windows-WinRM/Operational",
   "note": "Correlate remote shell activity with wsmprovhost.exe and network logons.",
   "i": 8,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    3
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "WMI Activity",
   "path": "Microsoft-Windows-WMI-Activity/Operational · 5857–5861",
   "note": "Inspect client process, namespace and consumer information where recorded.",
   "i": 9,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "Account creation",
   "path": "Security.evtx · 4720",
   "note": "Review target SID and subject. Check whether the system is a domain controller.",
   "i": 10,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [
    85
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "Log clearing",
   "path": "Security.evtx · 1102 | System.evtx · 104",
   "note": "Identify cleared channel and subject where available. Routine administration can also clear logs.",
   "i": 11,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 0,
   "name": "Defender",
   "path": "Microsoft-Windows-Windows Defender/Operational · 1116, 1117, 5001, 5007 | %ProgramData%\\Microsoft\\Windows Defender\\Support",
   "note": "Review detection, remediation and configuration events separately. Policy refresh can cause changes.",
   "i": 12,
   "k": "EventLogs WindowsDefender",
   "parser": "EvtxECmd / text review",
   "links": {},
   "tiles": [
    37
   ],
   "modules": [
    "EvtxECmd",
    "PowerShell_ConvertWindowsDefenderMPLogTo-CSV"
   ]
  },
  {
   "g": 0,
   "name": "Object access",
   "path": "Security.evtx · 4657, 4663",
   "note": "Requires relevant auditing and SACLs. Inspect object, process and access mask.",
   "i": 13,
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "tiles": [],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "g": 1,
   "name": "Run & RunOnce",
   "path": "HKCU or HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run or RunOnce",
   "note": "Check both registry views and resolve environment variables. Values describe configuration.",
   "i": 14,
   "k": "RegistryHivesUser RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [
    54
   ],
   "modules": [
    "RECmd_RegistryASEPs"
   ]
  },
  {
   "g": 1,
   "name": "Services",
   "path": "SYSTEM\\CurrentControlSet\\Services",
   "note": "Review ImagePath, Start and Parameters\\ServiceDll. Resolve the active control set offline.",
   "i": 15,
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [
    46
   ],
   "modules": [
    "RECmd_SystemASEPs"
   ]
  },
  {
   "g": 1,
   "name": "TaskCache",
   "path": "SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Schedule\\TaskCache",
   "note": "Join Tree entries to Tasks by GUID. Compare with task files.",
   "i": 16,
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [
    34
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "g": 1,
   "name": "UserAssist",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\UserAssist",
   "note": "Decode ROT13 value names. Explorer-mediated launches provide user context.",
   "i": 17,
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [
    77
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "g": 1,
   "name": "RunMRU",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\RunMRU",
   "note": "Review Run dialog strings in MRU order. Verify execution independently.",
   "i": 18,
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [
    89
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "g": 1,
   "name": "USBSTOR",
   "path": "SYSTEM\\CurrentControlSet\\Enum\\USBSTOR",
   "note": "Device enumeration can identify storage hardware. Establish file transfer separately.",
   "i": 19,
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "g": 1,
   "name": "RDP client history",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Terminal Server Client\\Servers",
   "note": "Check host entries and username hints. Confirm success on the destination.",
   "i": 20,
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "g": 1,
   "name": "ShellBags",
   "path": "UsrClass.dat\\Local Settings\\Software\\Microsoft\\Windows\\Shell\\BagMRU",
   "note": "Directory interaction can reveal staging or removable paths. It does not establish copying.",
   "i": 21,
   "k": "RegistryHivesUser",
   "parser": "ShellBags Explorer",
   "links": {},
   "tiles": [
    101
   ],
   "modules": [
    "SBECmd"
   ]
  },
  {
   "g": 1,
   "name": "BAM / DAM",
   "path": "SYSTEM\\CurrentControlSet\\Services\\bam\\State\\UserSettings or dam equivalent",
   "note": "Compare per-SID executable paths and timestamps. Coverage varies by build.",
   "i": 22,
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [
    56
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "g": 1,
   "name": "SAM hive",
   "path": "%SystemRoot%\\System32\\config\\SAM",
   "note": "Check local account records against creation and logon events. Normal hive presence is expected.",
   "i": 23,
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "tiles": [
    71
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "g": 2,
   "name": "Prefetch",
   "path": "%SystemRoot%\\Prefetch\\*.pf",
   "note": "Review executable name, run times and referenced paths. Prefetch lacks full arguments and user attribution.",
   "i": 24,
   "k": "Prefetch",
   "parser": "PECmd",
   "links": {},
   "tiles": [
    51
   ],
   "modules": [
    "PECmd"
   ]
  },
  {
   "g": 2,
   "name": "Startup folders",
   "path": "%APPDATA% or %ProgramData%\\Microsoft\\Windows\\Start Menu\\Programs\\Startup",
   "note": "Resolve shortcut targets and compare creation with the next logon.",
   "i": 25,
   "k": "StartupFolders",
   "parser": "LECmd / file review",
   "links": {},
   "tiles": [
    19
   ],
   "modules": [
    "LECmd"
   ]
  },
  {
   "g": 2,
   "name": "Task definitions",
   "path": "%SystemRoot%\\System32\\Tasks",
   "note": "Read task XML actions, triggers and principal. A definition does not confirm a run.",
   "i": 26,
   "k": "ScheduledTasks",
   "parser": "Task XML viewer",
   "links": {},
   "tiles": [],
   "modules": [
    "PowerShell_ParseScheduledTasks"
   ]
  },
  {
   "g": 2,
   "name": "PSReadLine history",
   "path": "%APPDATA%\\Microsoft\\Windows\\PowerShell\\PSReadLine\\ConsoleHost_history.txt",
   "note": "Interactive history can omit commands, lacks reliable per-line times and does not show success.",
   "i": 27,
   "k": "PowerShellConsole",
   "parser": "Text / log review",
   "links": {},
   "tiles": [],
   "modules": [
    "PowerShell_ConvertPSHistoryTo-CSV"
   ]
  },
  {
   "g": 2,
   "name": "OneDrive sync logs",
   "path": "%LOCALAPPDATA%\\Microsoft\\OneDrive\\logs\\<account>\\*.odl*",
   "note": "Review sync operations with OneDriveExplorer. Verify upload direction and account against cloud audit records.",
   "i": 28,
   "k": "OneDrive_Metadata",
   "parser": "OneDriveExplorer",
   "links": {},
   "tiles": [],
   "modules": []
  },
  {
   "g": 2,
   "name": "Email stores",
   "path": "%LOCALAPPDATA%\\Microsoft\\Outlook\\*.ost | Documents\\Outlook Files\\*.pst",
   "note": "Inspect headers, message URLs, attachments and delivery times. Local caches can be incomplete.",
   "i": 29,
   "k": "OutlookPSTOST",
   "parser": "Outlook / libpff on a working copy",
   "links": {},
   "tiles": [
    40
   ],
   "modules": []
  },
  {
   "g": 2,
   "name": "LNK files",
   "path": "%APPDATA%\\Microsoft\\Windows\\Recent\\*.lnk",
   "note": "Compare target path, volume serial and network share with independent activity.",
   "i": 30,
   "k": "LNKFilesAndJumpLists",
   "parser": "LECmd",
   "links": {},
   "tiles": [
    76
   ],
   "modules": [
    "LECmd"
   ]
  },
  {
   "g": 2,
   "name": "Jump Lists",
   "path": "%APPDATA%\\Microsoft\\Windows\\Recent\\AutomaticDestinations",
   "note": "Associate recent targets with applications. Pinned items may persist long after use.",
   "i": 31,
   "k": "JumpLists",
   "parser": "JLECmd",
   "links": {},
   "tiles": [
    64
   ],
   "modules": [
    "JLECmd"
   ]
  },
  {
   "g": 2,
   "name": "Recycle Bin",
   "path": "$Recycle.Bin\\<SID>\\$I* and $R*",
   "note": "Pair metadata and content by suffix. Many deletion methods bypass the bin.",
   "i": 32,
   "k": "RecycleBin_InfoFiles RecycleBin_DataFiles",
   "parser": "RBCmd",
   "links": {},
   "tiles": [
    102
   ],
   "modules": [
    "RBCmd"
   ]
  },
  {
   "g": 2,
   "name": "Firewall log",
   "path": "%SystemRoot%\\System32\\LogFiles\\Firewall\\pfirewall.log",
   "note": "When enabled, check direction and endpoints. Ports alone do not identify applications.",
   "i": 33,
   "k": "WindowsFirewall",
   "parser": "Text / log review",
   "links": {},
   "tiles": [
    13
   ],
   "modules": []
  },
  {
   "g": 3,
   "name": "$MFT",
   "path": "<volume>\\$MFT",
   "note": "Compare file records, parent references and timestamps. Verify content and account separately.",
   "i": 34,
   "k": "$MFT",
   "parser": "MFTECmd",
   "links": {},
   "tiles": [
    124
   ],
   "modules": [
    "MFTECmd_$MFT"
   ]
  },
  {
   "g": 3,
   "name": "$UsnJrnl",
   "path": "<volume>\\$Extend\\$UsnJrnl:$J",
   "note": "Join file references to the MFT and examine create, rename, overwrite and delete reasons. Journal data rolls over.",
   "i": 35,
   "k": "$J",
   "parser": "MFTECmd",
   "links": {},
   "tiles": [
    100
   ],
   "modules": [
    "MFTECmd_$J"
   ]
  },
  {
   "g": 3,
   "name": "$LogFile",
   "path": "<volume>\\$LogFile",
   "note": "Review recent NTFS metadata transactions. Retention is short and process attribution is limited.",
   "i": 36,
   "k": "$LogFile",
   "parser": "MFTECmd",
   "links": {},
   "tiles": [
    112
   ],
   "modules": [
    "MFTECmd_$LogFile"
   ]
  },
  {
   "g": 3,
   "name": "Zone.Identifier",
   "path": "<file>:Zone.Identifier",
   "note": "Check ZoneId, HostUrl and ReferrerUrl where present. Internet origin alone does not establish phishing.",
   "i": 37,
   "k": "-",
   "parser": "NTFS stream viewer",
   "links": {},
   "tiles": [],
   "modules": []
  },
  {
   "g": 4,
   "name": "Browser history",
   "path": "%LOCALAPPDATA%\\Microsoft\\Edge\\User Data\\<profile>\\History or Chrome equivalent | Firefox profiles\\places.sqlite",
   "note": "Join visits and downloads with URL chains and target paths. A storage site visit cannot establish an upload.",
   "i": 38,
   "k": "Chrome EdgeChromium Firefox",
   "parser": "Hindsight / SQLite viewer",
   "links": {},
   "tiles": [
    33
   ],
   "modules": [
    "BrowserParser"
   ]
  },
  {
   "g": 4,
   "name": "SRUM",
   "path": "%SystemRoot%\\System32\\sru\\SRUDB.dat",
   "note": "Review per-application and user network byte totals. Aggregates lack file names and remote destinations.",
   "i": 39,
   "k": "SRUM",
   "parser": "SrumECmd",
   "links": {},
   "tiles": [
    66
   ],
   "modules": [
    "SrumECmd"
   ]
  },
  {
   "g": 4,
   "name": "OneDrive sync database",
   "path": "%LOCALAPPDATA%\\Microsoft\\OneDrive\\settings\\<account>\\SyncEngineDatabase.db",
   "note": "Resolve resource IDs and paths with OneDriveExplorer. Synced metadata or hydration alone cannot establish outbound transfer.",
   "i": 40,
   "k": "OneDrive_Metadata",
   "parser": "OneDriveExplorer",
   "links": {},
   "tiles": [],
   "modules": []
  },
  {
   "g": 4,
   "name": "BITS jobs",
   "path": "%ProgramData%\\Microsoft\\Network\\Downloader\\qmgr.db",
   "note": "Review job owner, URL, local path, direction and completion status.",
   "i": 41,
   "k": "BITS",
   "parser": "BitsParser",
   "links": {},
   "tiles": [
    62
   ],
   "modules": [
    "BitsParser"
   ]
  },
  {
   "g": 4,
   "name": "WMI repository",
   "path": "%SystemRoot%\\System32\\wbem\\Repository\\OBJECTS.DATA",
   "note": "Correlate permanent subscription objects and bindings with live or logged activity.",
   "i": 42,
   "k": "WBEM",
   "parser": "PyWMIPersistenceFinder",
   "links": {},
   "tiles": [
    68
   ],
   "modules": [
    "WMI-Parser"
   ]
  },
  {
   "g": 5,
   "name": "Physical memory",
   "path": "Acquired Windows RAM image",
   "note": "Review process trees, command lines, modules and sockets. Findings reflect the acquisition instant. Acquire live RAM separately before shutdown.",
   "i": 43,
   "k": "-",
   "parser": "Volatility 3",
   "links": {},
   "tiles": [
    115
   ],
   "modules": []
  },
  {
   "g": 5,
   "name": "Crash dumps",
   "path": "%LOCALAPPDATA%\\CrashDumps | %SystemRoot%\\MEMORY.DMP",
   "note": "Identify the dumped process and collection cause. Ordinary crashes can produce legitimate dumps. WER covers local crash dumps, collect MEMORY.DMP separately. Keep full crash dumps separate from small minidumps.",
   "i": 44,
   "k": "WER",
   "parser": "WinDbg",
   "links": {},
   "tiles": [],
   "modules": []
  },
  {
   "i": 45,
   "g": 0,
   "name": "AppLocker events",
   "path": "Microsoft-Windows-AppLocker / EXE and DLL, MSI and Script",
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "note": "Distinguish audit-only decisions, blocks and allowed launches.",
   "tiles": [
    1
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 46,
   "g": 0,
   "name": "NTLM logs",
   "path": "Microsoft-Windows-NTLM/Operational and Security 4776",
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "note": "Compare validation source and destination. NTLM alone cannot prove pass-the-hash.",
   "tiles": [
    2
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 47,
   "g": 2,
   "name": "OneDrive / Google Drive / Dropbox logs",
   "path": "%LOCALAPPDATA%\\Microsoft\\OneDrive\\logs, %LOCALAPPDATA%\\Google\\DriveFS\\Logs, %APPDATA%\\Dropbox\\logs",
   "k": "OneDrive_Metadata GoogleDrive_Metadata Dropbox_Metadata",
   "parser": "OneDriveExplorer / vendor log review",
   "links": {},
   "note": "Check account, direction and completion. Vendor target contents and log formats differ.",
   "tiles": [
    4
   ],
   "modules": []
  },
  {
   "i": 48,
   "g": 2,
   "name": "SSH authorized keys",
   "path": "%USERPROFILE%\\.ssh\\authorized_keys or %ProgramData%\\ssh\\administrators_authorized_keys",
   "k": "OpenSSHServer",
   "parser": "Text / log review",
   "links": {},
   "note": "Compare key additions to approved access. OpenSSHServer also collects sensitive host keys.",
   "tiles": [
    5
   ],
   "modules": []
  },
  {
   "i": 49,
   "g": 2,
   "name": "SYSVOL folder",
   "path": "%SystemRoot%\\SYSVOL\\domain\\Policies and Scripts",
   "k": "ActiveDirectorySysvol",
   "parser": "Policy Analyzer / script review",
   "links": {},
   "note": "Inspect domain policy revisions and logon scripts on a domain controller.",
   "tiles": [
    6
   ],
   "modules": []
  },
  {
   "i": 50,
   "g": 2,
   "name": "StartupInfo XML",
   "path": "%SystemRoot%\\System32\\WDI\\LogFiles\\StartupInfo",
   "k": "StartupInfo",
   "parser": "XML viewer",
   "links": {},
   "note": "Check boot-time process records and match paths to persistence entries.",
   "tiles": [
    7
   ],
   "modules": []
  },
  {
   "i": 51,
   "g": 2,
   "name": "AppX packages",
   "path": "%ProgramFiles%\\WindowsApps and %LOCALAPPDATA%\\Packages",
   "k": "AppXPackages",
   "parser": "AppxManifest XML review",
   "links": {},
   "note": "Review package provenance. Check which manifests the target includes before collecting app data.",
   "tiles": [
    8
   ],
   "modules": []
  },
  {
   "i": 52,
   "g": 2,
   "name": "NTDS EDB logs",
   "path": "%SystemRoot%\\NTDS\\edb*.log on domain controllers",
   "k": "ActiveDirectoryNTDS",
   "parser": "ESE log inspection",
   "links": {},
   "note": "Normal ESE transactions cannot prove copying. Preserve matching database and logs only within scope.",
   "tiles": [
    9
   ],
   "modules": []
  },
  {
   "i": 53,
   "g": 2,
   "name": "SCCM agent files and logs",
   "path": "%SystemRoot%\\CCM\\Logs",
   "k": "SCCMClientLogs",
   "parser": "CMTrace",
   "links": {},
   "note": "Compare deployment IDs, source and execution times with approved jobs.",
   "tiles": [
    10
   ],
   "modules": []
  },
  {
   "i": 54,
   "g": 2,
   "name": "Script files",
   "path": "Case-specific paths for .vbs, .ps1, .bat, .cmd and .py",
   "k": "-",
   "parser": "Static text review",
   "links": {},
   "note": "Read content without executing. Match file hashes and paths to process logs.",
   "tiles": [
    11
   ],
   "modules": []
  },
  {
   "i": 55,
   "g": 1,
   "name": "FirewallPolicy",
   "path": "SYSTEM\\CurrentControlSet\\Services\\SharedAccess\\Parameters\\FirewallPolicy",
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Compare rules and profile state with policy history.",
   "tiles": [
    12
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 56,
   "g": 0,
   "name": "Named pipe events",
   "path": "Sysmon/Operational 17, 18 and Security 5145 for IPC$",
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "note": "Identify pipe creator and clients. Common IPC is routine.",
   "tiles": [
    15
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 57,
   "g": 2,
   "name": "Executables in specific directories",
   "path": "User Temp, Downloads, ProgramData and case-specific paths",
   "k": "-",
   "parser": "PEStudio / signature review",
   "links": {},
   "note": "Compare location and signer against expected installations. Collect suspect files separately.",
   "tiles": [
    16
   ],
   "modules": []
  },
  {
   "i": 58,
   "g": 2,
   "name": "WMI MOF files",
   "path": "%SystemRoot%\\System32\\wbem and application MOF paths",
   "k": "MOF",
   "parser": "Text / log review",
   "links": {},
   "note": "Look for consumer and filter declarations. Confirm registration in the repository.",
   "tiles": [
    17
   ],
   "modules": []
  },
  {
   "i": 59,
   "g": 2,
   "name": "VPN agent logs",
   "path": "Vendor directories under ProgramData and AppData",
   "k": "OpenVPNClient FortiClientVPN",
   "parser": "Vendor log review",
   "links": {},
   "note": "Match remote sessions to identity logs. Choose the installed client only.",
   "tiles": [
    18
   ],
   "modules": []
  },
  {
   "i": 60,
   "g": 2,
   "name": "Netlogon log",
   "path": "%SystemRoot%\\debug\\netlogon.log",
   "k": "-",
   "parser": "Text / log review",
   "links": {},
   "note": "Debug logging is optional. Review domain authentication and account context.",
   "tiles": [
    20
   ],
   "modules": []
  },
  {
   "i": 61,
   "g": 2,
   "name": "DNS hosts file",
   "path": "%SystemRoot%\\System32\\drivers\\etc\\hosts",
   "k": "HostsFile",
   "parser": "Text / log review",
   "links": {},
   "note": "Check unexpected mappings against earlier versions and the responsible process.",
   "tiles": [
    21
   ],
   "modules": []
  },
  {
   "i": 62,
   "g": 2,
   "name": "Web access logs",
   "path": "Apache logs\\access.log or NGINX logs\\access.log",
   "k": "ApacheAccessLog NGINXLogs",
   "parser": "GoAccess / log review",
   "links": {},
   "note": "Check request, status, source IP and server process activity. Select the installed server.",
   "tiles": [
    22
   ],
   "modules": [
    "LogParser_ApacheAccessLogs"
   ]
  },
  {
   "i": 63,
   "g": 2,
   "name": "Office cache and saved documents",
   "path": "%LOCALAPPDATA%\\Microsoft\\Office\\16.0\\OfficeFileCache and document paths",
   "k": "OfficeDocumentCache OfficeAutosave",
   "parser": "oletools / Office metadata review",
   "links": {},
   "note": "Check cache relationships and document origin. Saved originals may require separate collection.",
   "tiles": [
    23
   ],
   "modules": []
  },
  {
   "i": 64,
   "g": 1,
   "name": "TypedURLs",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Internet Explorer\\TypedURLs",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Legacy address history is not evidence of a successful visit.",
   "tiles": [
    24
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 65,
   "g": 2,
   "name": "Group Policy files and logs",
   "path": "%SystemRoot%\\System32\\GroupPolicy and GroupPolicy/Operational",
   "k": "GroupPolicy EventLogs",
   "parser": "Registry.pol viewer / EvtxECmd",
   "links": {},
   "note": "Compare effective policy with domain versions and application events.",
   "tiles": [
    25
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 66,
   "g": 0,
   "name": "AMSI logs",
   "path": "Microsoft-Antimalware-Scan-Interface ETW or Defender/Operational",
   "k": "EventLogs EventTraceLogs",
   "parser": "WPA / EvtxECmd",
   "links": {},
   "note": "AMSI traces require prior capture. Defender detections only cover a subset.",
   "tiles": [
    26
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 67,
   "g": 0,
   "name": "Web Application Proxy logs",
   "path": "Microsoft-Windows-WebApplicationProxy/Admin and session channels",
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "note": "Review publication, authentication and backend errors on proxy servers.",
   "tiles": [
    27
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 68,
   "g": 2,
   "name": "Virtualization application files and logs",
   "path": "VMware vmware.log or VirtualBox VMs\\*\\Logs",
   "k": "VirtualBoxLogs VirtualBoxConfig VMwareInventory",
   "parser": "Vendor log and VM configuration review",
   "links": {},
   "note": "Compare virtual machine creation and power events with expected use. Inventory may omit VM logs.",
   "tiles": [
    28
   ],
   "modules": []
  },
  {
   "i": 69,
   "g": 2,
   "name": "WinGet activity",
   "path": "%LOCALAPPDATA%\\Packages\\Microsoft.DesktopAppInstaller_*\\LocalState\\DiagOutputDir",
   "k": "-",
   "parser": "Text / log review",
   "links": {},
   "note": "Check installer source, package name and exit code.",
   "tiles": [
    29
   ],
   "modules": []
  },
  {
   "i": 70,
   "g": 2,
   "name": "INetCache / CryptnetUrlCache",
   "path": "%LOCALAPPDATA%\\Microsoft\\Windows\\INetCache and %USERPROFILE%\\AppData\\LocalLow\\Microsoft\\CryptnetUrlCache",
   "k": "CertUtil BrowserCache",
   "parser": "CryptnetURLCacheParser / cache review",
   "links": {},
   "note": "Compare cached URL and content to download events. Certificate lookups are common.",
   "tiles": [
    30
   ],
   "modules": []
  },
  {
   "i": 71,
   "g": 2,
   "name": "Windows driver files",
   "path": "%SystemRoot%\\System32\\drivers\\*.sys",
   "k": "Drivers",
   "parser": "Sigcheck / PEStudio",
   "links": {},
   "note": "Verify driver identity and correlate load events with service changes.",
   "tiles": [
    31
   ],
   "modules": []
  },
  {
   "i": 72,
   "g": 2,
   "name": "Volume Shadow Copies",
   "path": "VSS snapshots of relevant volumes",
   "k": "-",
   "parser": "vshadowinfo / mounted snapshot comparison",
   "links": {},
   "note": "Compare snapshots and backup history. Acquire snapshot data separately when available.",
   "tiles": [
    32
   ],
   "modules": []
  },
  {
   "i": 73,
   "g": 1,
   "name": "OpenSave / LastVisited MRU",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ComDlg32\\OpenSavePidlMRU and LastVisitedPidlMRU",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "A dialog selection does not confirm a completed save or transfer.",
   "tiles": [
    35
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 74,
   "g": 1,
   "name": "Sysinternals",
   "path": "NTUSER.DAT\\Software\\Sysinternals",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Check tool-specific settings and EULA records. Tool presence is ambiguous.",
   "tiles": [
    36
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 75,
   "g": 2,
   "name": "USB devices • setup logs and events",
   "path": "%SystemRoot%\\INF\\setupapi.dev.log and device event logs",
   "k": "USBDevicesLogs EventLogs RegistryHivesSystem",
   "parser": "USB Detective / EvtxECmd",
   "links": {},
   "note": "Correlate serials with USBSTOR, mounts and file writes. Setup time may be first installation.",
   "tiles": [
    39
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 76,
   "g": 2,
   "name": "WSL system files and logs",
   "path": "%LOCALAPPDATA%\\Packages\\*\\LocalState\\ext4.vhdx and WSL profile paths",
   "k": "LinuxOnWindowsProfileFiles VirtualDisks",
   "parser": "Read-only ext4 viewer / shell history review",
   "links": {},
   "note": "Review Linux-side activity separately. Virtual disks can be large and stored elsewhere.",
   "tiles": [
    41
   ],
   "modules": []
  },
  {
   "i": 77,
   "g": 2,
   "name": "RDP cache and RDP Jump Lists",
   "path": "%LOCALAPPDATA%\\Microsoft\\Terminal Server Client\\Cache and Recent\\AutomaticDestinations",
   "k": "RDPCache RDPJumplist",
   "parser": "bmc-tools / JLECmd",
   "links": {},
   "note": "Compare cached screen fragments with destinations and session times.",
   "tiles": [
    42
   ],
   "modules": [
    "JLECmd",
    "BMC-Tools_RDPBitmapCacheParser"
   ]
  },
  {
   "i": 78,
   "g": 2,
   "name": "IIS log files",
   "path": "%SystemDrive%\\inetpub\\logs\\LogFiles",
   "k": "IISLogFiles",
   "parser": "Log Parser / W3C log review",
   "links": {},
   "note": "Compare paths, status and request timing with worker process events.",
   "tiles": [
    43
   ],
   "modules": []
  },
  {
   "i": 79,
   "g": 1,
   "name": "Explorer FeatureUsage",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\FeatureUsage",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Taskbar interaction counts provide user context only.",
   "tiles": [
    44
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 80,
   "g": 4,
   "name": "File History database",
   "path": "%LOCALAPPDATA%\\Microsoft\\Windows\\FileHistory\\Configuration\\Catalog*.edb",
   "k": "-",
   "parser": "ESEDatabaseView",
   "links": {},
   "note": "Look for earlier file versions and backup locations. Verify catalog path on backup media.",
   "tiles": [
    45
   ],
   "modules": []
  },
  {
   "i": 81,
   "g": 1,
   "name": "TypedPaths",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\TypedPaths",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Explorer address entries indicate possible navigation to folders or shares.",
   "tiles": [
    47
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 82,
   "g": 1,
   "name": "BBI hive",
   "path": "%SystemRoot%\\System32\\config\\BBI",
   "k": "RegistryHivesOther",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Review boot-related state against a baseline. Hive content is build dependent.",
   "tiles": [
    48
   ],
   "modules": []
  },
  {
   "i": 83,
   "g": 2,
   "name": "Other specific files",
   "path": "Case-defined file paths and relevant application directories",
   "k": "-",
   "parser": "File signature and metadata review",
   "links": {},
   "note": "Define the relevant paths from the case timeline before targeted acquisition.",
   "tiles": [
    49
   ],
   "modules": []
  },
  {
   "i": 84,
   "g": 2,
   "name": "Data transfer tool logs",
   "path": "WinSCP, FileZilla or AzCopy profiles and logs",
   "k": "WinSCP FileZillaClient MicrosoftAzureCopy",
   "parser": "Vendor log review",
   "links": {},
   "note": "Verify transfers and direction. Some targets only preserve configuration.",
   "tiles": [
    50
   ],
   "modules": []
  },
  {
   "i": 85,
   "g": 2,
   "name": "Program Compatibility Assistant (PCA)",
   "path": "%SystemRoot%\\appcompat\\pca\\Pca*",
   "k": "AppCompatPCA",
   "parser": "PCA text review",
   "links": {},
   "note": "Correlate launch paths and timestamps with process records on supported builds.",
   "tiles": [
    52
   ],
   "modules": [
    "PowerShell_PCAParser"
   ]
  },
  {
   "i": 86,
   "g": 1,
   "name": "RecentDocs",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\RecentDocs",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Review extension subkeys and MRU order. Recent entries may outlast files.",
   "tiles": [
    53
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 87,
   "g": 1,
   "name": "Tracing key",
   "path": "SOFTWARE\\Microsoft\\Tracing",
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "note": "RAS tracing keys may identify network-capable programs. Verify actual connections elsewhere.",
   "tiles": [
    55
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 88,
   "g": 4,
   "name": "OneDrive Microsoft.ListSync.db",
   "path": "%LOCALAPPDATA%\\Microsoft\\OneDrive\\ListSync\\*\\settings\\*\\Microsoft.ListSync.db or account-specific ListSync paths",
   "k": "OneDrive_Metadata",
   "parser": "OneDriveExplorer",
   "links": {},
   "note": "Review SharePoint library metadata. Presence cannot establish download or upload.",
   "tiles": [
    57
   ],
   "modules": []
  },
  {
   "i": 89,
   "g": 1,
   "name": "DRIVER hive (DRIVERS)",
   "path": "%SystemRoot%\\System32\\config\\DRIVERS",
   "k": "RegistryHivesOther",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Review driver inventory with service entries and load events.",
   "tiles": [
    58
   ],
   "modules": [
    "KapeResearch_Registry_DRIVERS_JSON"
   ]
  },
  {
   "i": 90,
   "g": 1,
   "name": "Office MRU",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Office\\<version>\\<app>\\File MRU and User MRU",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Associate document paths with the Office user and application.",
   "tiles": [
    59
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 91,
   "g": 1,
   "name": "LogonUI",
   "path": "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Authentication\\LogonUI",
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Compare last displayed user with actual logon sessions.",
   "tiles": [
    60
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 92,
   "g": 0,
   "name": "EVT / EVTX files",
   "path": "%SystemRoot%\\System32\\winevt\\Logs and legacy System32\\config\\*.evt",
   "k": "EventLogs",
   "parser": "EvtxECmd / legacy Event Viewer",
   "links": {},
   "note": "Inventory channels, retention and event gaps. Inspect the specific event records before attribution.",
   "tiles": [
    61
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 93,
   "g": 2,
   "name": "ETW traces (.etl)",
   "path": "%SystemRoot%\\System32\\LogFiles and provider-specific trace paths",
   "k": "EventTraceLogs",
   "parser": "Windows Performance Analyzer",
   "links": {},
   "note": "Interpret only providers captured during the relevant interval.",
   "tiles": [
    63
   ],
   "modules": []
  },
  {
   "i": 94,
   "g": 1,
   "name": "AppCompatCache (ShimCache)",
   "path": "SYSTEM\\CurrentControlSet\\Control\\Session Manager\\AppCompatCache",
   "k": "RegistryHivesSystem",
   "parser": "AppCompatCacheParser",
   "links": {},
   "note": "Cache entries can demonstrate file presence. Execution inference depends on OS and record flags.",
   "tiles": [
    65
   ],
   "modules": [
    "AppCompatCacheParser"
   ]
  },
  {
   "i": 95,
   "g": 4,
   "name": "SUM (UAL)",
   "path": "%SystemRoot%\\System32\\LogFiles\\Sum\\*.mdb",
   "k": "SUM",
   "parser": "SumECmd",
   "links": {},
   "note": "Windows Server role access aggregates can support user and source correlation.",
   "tiles": [
    67
   ],
   "modules": [
    "SumECmd"
   ]
  },
  {
   "i": 96,
   "g": 4,
   "name": "UpdateStore.db",
   "path": "%ProgramData%\\USOPrivate\\UpdateStore\\UpdateStore.db",
   "k": "-",
   "parser": "SQLite viewer after format check",
   "links": {},
   "note": "Check update history against approved servicing and downgrade evidence. Confirm the location on this build.",
   "tiles": [
    69
   ],
   "modules": []
  },
  {
   "i": 97,
   "g": 1,
   "name": "COMPONENTS hive",
   "path": "%SystemRoot%\\System32\\config\\COMPONENTS",
   "k": "RegistryHivesOther",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Compare servicing state and component changes with update history.",
   "tiles": [
    70
   ],
   "modules": [
    "KapeResearch_Registry_COMPONENTS_JSON"
   ]
  },
  {
   "i": 98,
   "g": 1,
   "name": "Other relevant registry keys",
   "path": "Case-defined HKCU and HKLM paths",
   "k": "RegistryHivesUser RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Define keys from observed activity and compare snapshots. A key does not record reads.",
   "tiles": [
    72
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 99,
   "g": 2,
   "name": "AV log files",
   "path": "Product-specific ProgramData logs",
   "k": "WindowsDefender Sophos SentinelOne",
   "parser": "Vendor parser / text review",
   "links": {},
   "note": "Choose only the installed product. Review detections and policy changes separately.",
   "tiles": [
    74
   ],
   "modules": []
  },
  {
   "i": 100,
   "g": 0,
   "name": "DNS client and server logs",
   "path": "DNS-Client/Operational and DNS Server logs",
   "k": "EventLogs WindowsServerDNSAndDHCP",
   "parser": "EvtxECmd",
   "links": {},
   "note": "Correlate repeated unusual queries with the initiating process and DNS responses.",
   "tiles": [
    75
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 101,
   "g": 1,
   "name": "Amcache.hve",
   "path": "%SystemRoot%\\appcompat\\Programs\\Amcache.hve",
   "k": "Amcache",
   "parser": "AmcacheParser",
   "links": {},
   "note": "Use inventory paths and partial file hashes. Presence alone cannot establish execution.",
   "tiles": [
    78
   ],
   "modules": [
    "AmcacheParser"
   ]
  },
  {
   "i": 102,
   "g": 4,
   "name": "Recall database ukg.db",
   "path": "%LOCALAPPDATA%\\CoreAIPlatform.00\\UKP\\*\\ukg.db",
   "k": "WindowsCopilotRecall",
   "parser": "Authorized Recall review / SQLite if readable",
   "links": {},
   "note": "Only available on enabled systems. Respect encryption and privacy. Ordinary snapshots do not show adversary capture.",
   "tiles": [
    79
   ],
   "modules": []
  },
  {
   "i": 103,
   "g": 4,
   "name": "IconCache.db",
   "path": "%LOCALAPPDATA%\\IconCache.db or %LOCALAPPDATA%\\Microsoft\\Windows\\Explorer\\iconcache*.db",
   "k": "IconCacheDB",
   "parser": "IconCacheViewer",
   "links": {},
   "note": "Icons can be cached from browsing alone.",
   "tiles": [
    80
   ],
   "modules": []
  },
  {
   "i": 104,
   "g": 4,
   "name": "Windows notification database",
   "path": "%LOCALAPPDATA%\\Microsoft\\Windows\\Notifications\\wpndatabase.db",
   "k": "WindowsNotificationsDB",
   "parser": "SQLite read-only viewer",
   "links": {},
   "note": "Compare toast content and app IDs to messages. Delivery is not a click.",
   "tiles": [
    81
   ],
   "modules": []
  },
  {
   "i": 105,
   "g": 1,
   "name": "Syscache.hve",
   "path": "System Volume Information\\Syscache.hve",
   "k": "Syscache",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Legacy cache records may help identify a file. Match NTFS references separately.",
   "tiles": [
    82
   ],
   "modules": []
  },
  {
   "i": 106,
   "g": 1,
   "name": "SOFTWARE hive",
   "path": "%SystemRoot%\\System32\\config\\SOFTWARE",
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Inspect policy, autorun and registration keys. Confirm changes with transaction logs.",
   "tiles": [
    83
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 107,
   "g": 1,
   "name": "ApplicationAssociationToasts",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\ApplicationAssociationToasts",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Compare association notifications with actual class handlers.",
   "tiles": [
    84
   ],
   "modules": []
  },
  {
   "i": 108,
   "g": 2,
   "name": "Chat and call history",
   "path": "Teams or Zoom user profiles",
   "k": "MicrosoftTeams Zoom",
   "parser": "SQLite / LevelDB viewer and vendor log review",
   "links": {},
   "note": "Check messages, attachments and calls. Local history may be incomplete.",
   "tiles": [
    86
   ],
   "modules": [
    "TeamsParser"
   ]
  },
  {
   "i": 109,
   "g": 2,
   "name": "RecentFileCache.bcf",
   "path": "%SystemRoot%\\AppCompat\\Programs\\RecentFileCache.bcf",
   "k": "RecentFileCache",
   "parser": "RecentFileCacheParser",
   "links": {},
   "note": "Legacy application compatibility inventory can preserve paths without execution proof.",
   "tiles": [
    87
   ],
   "modules": [
    "RecentFileCacheParser"
   ]
  },
  {
   "i": 110,
   "g": 1,
   "name": "MUICache",
   "path": "UsrClass.dat\\Local Settings\\Software\\Microsoft\\Windows\\Shell\\MuiCache",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Review cached display names alongside independent execution data.",
   "tiles": [
    88
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 111,
   "g": 1,
   "name": "RecentApps",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Search\\RecentApps",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Check build-specific recent application entries and timestamps.",
   "tiles": [
    90
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 112,
   "g": 4,
   "name": "ActivitiesCache.db",
   "path": "%LOCALAPPDATA%\\ConnectedDevicesPlatform\\*\\ActivitiesCache.db",
   "k": "WindowsTimeline",
   "parser": "SQLite read-only viewer",
   "links": {},
   "note": "Review device origin and activity details. Some records may be synced.",
   "tiles": [
    91
   ],
   "modules": [
    "WxTCmd"
   ]
  },
  {
   "i": 113,
   "g": 4,
   "name": "Application compatibility database (SDB)",
   "path": "%SystemRoot%\\AppPatch\\Custom\\*.sdb",
   "k": "SDB",
   "parser": "Compatibility Administrator",
   "links": {},
   "note": "Inspect matching rules and registry installation records before attributing a shim.",
   "tiles": [
    92
   ],
   "modules": []
  },
  {
   "i": 114,
   "g": 4,
   "name": "ThumbCache",
   "path": "%LOCALAPPDATA%\\Microsoft\\Windows\\Explorer\\thumbcache*.db",
   "k": "ThumbCache",
   "parser": "Thumbcache Viewer",
   "links": {},
   "note": "Reconcile previews with the search index. Generation can be automatic.",
   "tiles": [
    93
   ],
   "modules": [
    "ThumbCacheViewer"
   ]
  },
  {
   "i": 115,
   "g": 1,
   "name": "Registry transaction files",
   "path": "Adjacent .LOG1 and .LOG2 for system and user hives",
   "k": "RegistryHivesSystem RegistryHivesUser RegistryHivesOther",
   "parser": "Registry Explorer on working copies",
   "links": {},
   "note": "Keep matching logs together and compare recovered data with original hive records.",
   "tiles": [
    94
   ],
   "modules": []
  },
  {
   "i": 116,
   "g": 1,
   "name": "SYSTEM hive",
   "path": "%SystemRoot%\\System32\\config\\SYSTEM",
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Resolve Select\\Current for the relevant control set. Sensitive hive.",
   "tiles": [
    95
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 117,
   "g": 1,
   "name": "FileExts",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\FileExts",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Compare UserChoice and OpenWith records against registered commands.",
   "tiles": [
    96
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 118,
   "g": 2,
   "name": "RMM / RAT logs",
   "path": "Vendor directories under ProgramData and user AppData",
   "k": "AnyDesk TeamViewerLogs ScreenConnect",
   "parser": "Vendor session log review",
   "links": {},
   "note": "Select installed agents and match session direction and operator to approved access.",
   "tiles": [
    98
   ],
   "modules": []
  },
  {
   "i": 119,
   "g": 0,
   "name": "Windows RPC firewall logs",
   "path": "RPC and firewall channels or Security 5156, 5157",
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "note": "Match allowed and denied flows with endpoint and process data. RPC traffic has many uses.",
   "tiles": [
    99
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 120,
   "g": 4,
   "name": "Windows Search index (Windows.edb)",
   "path": "%ProgramData%\\Microsoft\\Search\\Data\\Applications\\Windows\\Windows.edb or Windows.db",
   "k": "WindowsIndexSearch",
   "parser": "Windows Search Index Examiner / SQLite by build",
   "links": {},
   "note": "Look for indexed paths and metadata. Indexing is not user access.",
   "tiles": [
    103
   ],
   "modules": [
    "SIDR_WindowsIndexSearchParser"
   ]
  },
  {
   "i": 121,
   "g": 4,
   "name": "EventTranscript.db",
   "path": "%ProgramData%\\Microsoft\\Diagnosis\\EventTranscript\\EventTranscript.db",
   "k": "EventTranscriptDB",
   "parser": "SQLite read-only viewer",
   "links": {},
   "note": "Review retained diagnostic events. Telemetry varies by build and configuration.",
   "tiles": [
    104
   ],
   "modules": []
  },
  {
   "i": 122,
   "g": 1,
   "name": "Search history (WordWheelQuery)",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\WordWheelQuery",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Check Explorer search terms and MRU ordering against access events.",
   "tiles": [
    105
   ],
   "modules": [
    "RECmd_UserActivity"
   ]
  },
  {
   "i": 123,
   "g": 1,
   "name": "ELAM hive",
   "path": "%SystemRoot%\\System32\\config\\ELAM",
   "k": "RegistryHivesOther",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Compare early-launch antimalware configuration with trusted policy.",
   "tiles": [
    106
   ],
   "modules": [
    "KapeResearch_Registry_ELAM_JSON"
   ]
  },
  {
   "i": 124,
   "g": 1,
   "name": "SECURITY hive",
   "path": "%SystemRoot%\\System32\\config\\SECURITY",
   "k": "RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Normal presence is expected. Review access telemetry for unusual reads or copies. Sensitive hive.",
   "tiles": [
    107
   ],
   "modules": [
    "KapeResearch_Registry_SECURITY_JSON"
   ]
  },
  {
   "i": 125,
   "g": 1,
   "name": "FirstFolder",
   "path": "NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ComDlg32\\FirstFolder",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Review build-specific initial dialog folders and correlate navigated paths.",
   "tiles": [
    108
   ],
   "modules": []
  },
  {
   "i": 126,
   "g": 3,
   "name": "$T transactional metadata",
   "path": "$Extend\\$RmMetadata\\$TxfLog\\$Tops:$T",
   "k": "$T",
   "parser": "NTFS transaction structure review",
   "links": {},
   "note": "Assess transaction context where present. This is not a general history of every write.",
   "tiles": [
    113
   ],
   "modules": []
  },
  {
   "i": 127,
   "g": 3,
   "name": "$I30 directory indexes",
   "path": "NTFS directory $I30 streams",
   "k": "-",
   "parser": "INDXParse / forensic image viewer",
   "links": {},
   "note": "Acquire directory streams or a volume image. Slack may retain older entries.",
   "tiles": [
    114
   ],
   "modules": [
    "MFTECmd_$I30"
   ]
  },
  {
   "i": 128,
   "g": 5,
   "name": "Pagefile",
   "path": "%SystemDrive%\\pagefile.sys or configured volumes",
   "k": "MemoryFiles",
   "parser": "Strings / forensic carving",
   "links": {},
   "note": "Fragments may be stale and lack process context. Check alternate pagefile volumes.",
   "tiles": [
    116
   ],
   "modules": []
  },
  {
   "i": 129,
   "g": 5,
   "name": "Hiberfile",
   "path": "%SystemDrive%\\hiberfil.sys",
   "k": "MemoryFiles",
   "parser": "Build-compatible hibernation viewer",
   "links": {},
   "note": "Check capture time and fast startup mode. Contents can be kernel-only.",
   "tiles": [
    117
   ],
   "modules": []
  },
  {
   "i": 130,
   "g": 1,
   "name": "DEFAULT hive",
   "path": "%SystemRoot%\\System32\\config\\DEFAULT",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Check system logon desktop settings. This is not the default user template.",
   "tiles": [
    118
   ],
   "modules": [
    "KapeResearch_Registry_DEFAULT_JSON"
   ]
  },
  {
   "i": 131,
   "g": 1,
   "name": "NTUSER.DAT",
   "path": "%USERPROFILE%\\NTUSER.DAT",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Identify profile SID and preserve transaction logs for per-user settings.",
   "tiles": [
    119
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 132,
   "g": 1,
   "name": "App Paths",
   "path": "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths in HKLM or HKCU",
   "k": "RegistryHivesUser RegistryHivesSystem",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Check redirected executable paths and resolve target provenance.",
   "tiles": [
    120
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 133,
   "g": 0,
   "name": "WMI consumer created",
   "path": "Sysmon/Operational 19–21 or WMI-Activity/Operational 5861",
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "note": "Verify matching filter, consumer and binding. A consumer alone can be inactive.",
   "tiles": [
    121
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 134,
   "g": 0,
   "name": "Microsoft-Windows-Shell-Core/Operational",
   "path": "Microsoft-Windows-Shell-Core/Operational",
   "k": "EventLogs",
   "parser": "EvtxECmd",
   "links": {},
   "note": "Inspect available shell startup and application events in the relevant session.",
   "tiles": [
    123
   ],
   "modules": [
    "EvtxECmd"
   ]
  },
  {
   "i": 135,
   "g": 3,
   "name": "$SDS security descriptors",
   "path": "$Secure:$SDS",
   "k": "$SDS",
   "parser": "NTFS security descriptor viewer",
   "links": {},
   "note": "Join security IDs to file records and compare permissions to known-good values.",
   "tiles": [
    125
   ],
   "modules": [
    "MFTECmd_$SDS"
   ]
  },
  {
   "i": 136,
   "g": 3,
   "name": "$Boot",
   "path": "NTFS volume boot record",
   "k": "$Boot",
   "parser": "Boot sector / NTFS viewer",
   "links": {},
   "note": "Compare primary and backup sectors with known-good geometry. Acquire EFI and disk sectors separately.",
   "tiles": [
    126
   ],
   "modules": [
    "MFTECmd_$Boot"
   ]
  },
  {
   "i": 137,
   "g": 5,
   "name": "WER dumps",
   "path": "%ProgramData%\\Microsoft\\Windows\\WER and %LOCALAPPDATA%\\Microsoft\\Windows\\WER",
   "k": "WER",
   "parser": "WinDbg / Report.wer review",
   "links": {},
   "note": "Identify faulting application and dump type. Reports may lack dump payloads.",
   "tiles": [
    127
   ],
   "modules": []
  },
  {
   "i": 138,
   "g": 5,
   "name": "Swapfile",
   "path": "%SystemDrive%\\swapfile.sys",
   "k": "MemoryFiles",
   "parser": "Strings / forensic carving",
   "links": {},
   "note": "Suspended application fragments may have limited context. Protect sensitive content.",
   "tiles": [
    128
   ],
   "modules": []
  },
  {
   "i": 139,
   "g": 5,
   "name": "Minidump files",
   "path": "%SystemRoot%\\Minidump\\*.dmp",
   "k": "MemoryFiles",
   "parser": "WinDbg",
   "links": {},
   "note": "Inspect faulting driver or process. A crash alone is inconclusive.",
   "tiles": [
    129
   ],
   "modules": []
  },
  {
   "i": 140,
   "g": 1,
   "name": "userdiff hive",
   "path": "%SystemRoot%\\System32\\config\\userdiff",
   "k": "RegistryHivesOther",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Check legacy or upgrade context before interpreting hive differences.",
   "tiles": [
    130
   ],
   "modules": [
    "KapeResearch_Registry_userdiff_JSON"
   ]
  },
  {
   "i": 141,
   "g": 1,
   "name": "UsrClass.dat",
   "path": "%LOCALAPPDATA%\\Microsoft\\Windows\\UsrClass.dat",
   "k": "RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Review per-user class registrations, shell history and associated handlers.",
   "tiles": [
    131
   ],
   "modules": [
    "RECmd_DFIRBatch"
   ]
  },
  {
   "i": 142,
   "g": 1,
   "name": "Uninstall",
   "path": "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall in HKLM or HKCU",
   "k": "RegistryHivesSystem RegistryHivesUser",
   "parser": "Registry Explorer",
   "links": {},
   "note": "Check 32-bit and 64-bit views for installed products. Inventory does not establish discovery activity.",
   "tiles": [
    132
   ],
   "modules": [
    "RECmd_InstalledSoftware"
   ]
  }
 ],
 "kape": {
  "XPRestorePoints": "Targets/Windows/XPRestorePoints.tkape",
  "WindowsUpdate": "Targets/Windows/WindowsUpdate.tkape",
  "WindowsTimeline": "Targets/Windows/WindowsTimeline.tkape",
  "WindowsTelemetryDiagnosticsLegacy": "Targets/Windows/WindowsTelemetryDiagnosticsLegacy.tkape",
  "WindowsServerDNSAndDHCP": "Targets/Windows/WindowsServerDNSAndDHCP.tkape",
  "WindowsPowerDiagnostics": "Targets/Windows/WindowsPowerDiagnostics.tkape",
  "WindowsOSUpgradeArtifacts": "Targets/Windows/WindowsOSUpgradeArtifacts.tkape",
  "WindowsNotificationsDB": "Targets/Windows/WindowsNotificationsDB.tkape",
  "WindowsNetwork": "Targets/Windows/WindowsNetwork.tkape",
  "WindowsMailCalendar": "Targets/Windows/WindowsMailCalendar.tkape",
  "WindowsIndexSearch": "Targets/Windows/WindowsIndexSearch.tkape",
  "WindowsHello": "Targets/Windows/WindowsHello.tkape",
  "WindowsFirewall": "Targets/Windows/WindowsFirewall.tkape",
  "WindowsCopilotRecall": "Targets/Windows/WindowsCopilotRecall.tkape",
  "WindowsApp": "Targets/Windows/WindowsApp.tkape",
  "WER": "Targets/Windows/WER.tkape",
  "WBEM": "Targets/Windows/WBEM.tkape",
  "VirtualDisks": "Targets/Windows/VirtualDisks.tkape",
  "UsersFolders": "Targets/Windows/UsersFolders.tkape",
  "USBDevicesLogs": "Targets/Windows/USBDevicesLogs.tkape",
  "ThumbCache": "Targets/Windows/ThumbCache.tkape",
  "Syscache": "Targets/Windows/Syscache.tkape",
  "StartupInfo": "Targets/Windows/StartupInfo.tkape",
  "StartupFolders": "Targets/Windows/StartupFolders.tkape",
  "SnippingTool": "Targets/Windows/SnippingTool.tkape",
  "SnipAndSketch": "Targets/Windows/SnipAndSketch.tkape",
  "SignatureCatalog": "Targets/Windows/SignatureCatalog.tkape",
  "ScheduledTasks": "Targets/Windows/ScheduledTasks.tkape",
  "SUM": "Targets/Windows/SUM.tkape",
  "SRUM": "Targets/Windows/SRUM.tkape",
  "SDB": "Targets/Windows/SDB.tkape",
  "SCCMClientLogs": "Targets/Windows/SCCMClientLogs.tkape",
  "RoamingProfile": "Targets/Windows/RoamingProfile.tkape",
  "RegistryHivesUser": "Targets/Windows/RegistryHivesUser.tkape",
  "RegistryHivesSystem": "Targets/Windows/RegistryHivesSystem.tkape",
  "RegistryHivesOther": "Targets/Windows/RegistryHivesOther.tkape",
  "RegistryHivesMSIXApps": "Targets/Windows/RegistryHivesMSIXApps.tkape",
  "RecycleBin_InfoFiles": "Targets/Windows/RecycleBin_InfoFiles.tkape",
  "RecycleBin_DataFiles": "Targets/Windows/RecycleBin_DataFiles.tkape",
  "RecentFolders": "Targets/Windows/RecentFolders.tkape",
  "RecentFileCache": "Targets/Windows/RecentFileCache.tkape",
  "RDPLogs": "Targets/Windows/RDPLogs.tkape",
  "RDPJumplist": "Targets/Windows/RDPJumplist.tkape",
  "RDPCache": "Targets/Windows/RDPCache.tkape",
  "QuickAssist": "Targets/Windows/QuickAssist.tkape",
  "PushNotification": "Targets/Windows/PushNotification.tkape",
  "ProgramData": "Targets/Windows/ProgramData.tkape",
  "Prefetch": "Targets/Windows/Prefetch.tkape",
  "PowerShellTranscripts": "Targets/Windows/PowerShellTranscripts.tkape",
  "PowerShell7Config": "Targets/Windows/PowerShell7Config.tkape",
  "PerfLogs": "Targets/Windows/PerfLogs.tkape",
  "OfficeDocumentCache": "Targets/Windows/OfficeDocumentCache.tkape",
  "OfficeDiagnostics": "Targets/Windows/OfficeDiagnostics.tkape",
  "OfficeAutosave": "Targets/Windows/OfficeAutosave.tkape",
  "Notepad": "Targets/Windows/Notepad.tkape",
  "NETCLRUsageLogs": "Targets/Windows/NETCLRUsageLogs.tkape",
  "MicrosoftOfficeBackstage": "Targets/Windows/MicrosoftOfficeBackstage.tkape",
  "MemoryFiles": "Targets/Windows/MemoryFiles.tkape",
  "MOF": "Targets/Windows/MOF.tkape",
  "LogFiles": "Targets/Windows/LogFiles.tkape",
  "LinuxOnWindowsProfileFiles": "Targets/Windows/LinuxOnWindowsProfileFiles.tkape",
  "LNKFilesAndJumpLists": "Targets/Windows/LNKFilesAndJumpLists.tkape",
  "JumpLists": "Targets/Windows/JumpLists.tkape",
  "IntuneManagementExtensionLogs": "Targets/Windows/IntuneManagementExtensionLogs.tkape",
  "ImpacketSMBExec": "Targets/Windows/ImpacketSMBExec.tkape",
  "IconCacheDB": "Targets/Windows/IconCacheDB.tkape",
  "IISConfiguration": "Targets/Windows/IISConfiguration.tkape",
  "HostsFile": "Targets/Windows/HostsFile.tkape",
  "GroupPolicy": "Targets/Windows/GroupPolicy.tkape",
  "ExchangeTransport": "Targets/Windows/ExchangeTransport.tkape",
  "ExchangeSetupLog": "Targets/Windows/ExchangeSetupLog.tkape",
  "ExchangeCve-2021-26855": "Targets/Windows/ExchangeCve-2021-26855.tkape",
  "ExchangeClientAccess": "Targets/Windows/ExchangeClientAccess.tkape",
  "EventTranscriptDB": "Targets/Windows/EventTranscriptDB.tkape",
  "EventTraceLogs": "Targets/Windows/EventTraceLogs.tkape",
  "EventLogs": "Targets/Windows/EventLogs.tkape",
  "EventLogs-RDP": "Targets/Windows/EventLogs-RDP.tkape",
  "EncapsulationLogging": "Targets/Windows/EncapsulationLogging.tkape",
  "Drivers": "Targets/Windows/Drivers.tkape",
  "CertUtil": "Targets/Windows/CertUtil.tkape",
  "CapabilityAccessManager": "Targets/Windows/CapabilityAccessManager.tkape",
  "BITS": "Targets/Windows/BITS.tkape",
  "BCD": "Targets/Windows/BCD.tkape",
  "ApplicationEvents": "Targets/Windows/ApplicationEvents.tkape",
  "AppXPackages": "Targets/Windows/AppXPackages.tkape",
  "AppCompatPCA": "Targets/Windows/AppCompatPCA.tkape",
  "Amcache": "Targets/Windows/Amcache.tkape",
  "ActiveDirectorySysvol": "Targets/Windows/ActiveDirectorySysvol.tkape",
  "ActiveDirectoryNTDS": "Targets/Windows/ActiveDirectoryNTDS.tkape",
  "$T": "Targets/Windows/$T.tkape",
  "$SDS": "Targets/Windows/$SDS.tkape",
  "$MFTMirr": "Targets/Windows/$MFTMirr.tkape",
  "$MFT": "Targets/Windows/$MFT.tkape",
  "$LogFile": "Targets/Windows/$LogFile.tkape",
  "$J": "Targets/Windows/$J.tkape",
  "$Boot": "Targets/Windows/$Boot.tkape",
  "$Bitmap": "Targets/Windows/$Bitmap.tkape",
  "uTorrent": "Targets/P2P/uTorrent.tkape",
  "qBittorrent": "Targets/P2P/qBittorrent.tkape",
  "eMule": "Targets/P2P/eMule.tkape",
  "Usenet": "Targets/P2P/Usenet.tkape",
  "Torrents": "Targets/P2P/Torrents.tkape",
  "Soulseek": "Targets/P2P/Soulseek.tkape",
  "Shareaza": "Targets/P2P/Shareaza.tkape",
  "SABnbzd": "Targets/P2P/SABnbzd.tkape",
  "Nicotine++": "Targets/P2P/Nicotine++.tkape",
  "Newsleecher": "Targets/P2P/Newsleecher.tkape",
  "NewsbinPro": "Targets/P2P/NewsbinPro.tkape",
  "NZBGet": "Targets/P2P/NZBGet.tkape",
  "Gigatribe": "Targets/P2P/Gigatribe.tkape",
  "FrostWire": "Targets/P2P/FrostWire.tkape",
  "Freenet": "Targets/P2P/Freenet.tkape",
  "DC++": "Targets/P2P/DC++.tkape",
  "BitTorrent": "Targets/P2P/BitTorrent.tkape",
  "PowerShellConsole": "Targets/Logs/PowerShellConsole.tkape",
  "NGINXLogs": "Targets/Logs/NGINXLogs.tkape",
  "MongoDBLogs": "Targets/Logs/MongoDBLogs.tkape",
  "ManageEngineLogs": "Targets/Logs/ManageEngineLogs.tkape",
  "MSSQLErrorLog": "Targets/Logs/MSSQLErrorLog.tkape",
  "IISLogFiles": "Targets/Logs/IISLogFiles.tkape",
  "ApacheAccessLog": "Targets/Logs/ApacheAccessLog.tkape",
  "Yandex": "Targets/Browsers/Yandex.tkape",
  "WaveBrowser": "Targets/Browsers/WaveBrowser.tkape",
  "Vivaldi": "Targets/Browsers/Vivaldi.tkape",
  "UCBrowser": "Targets/Browsers/UCBrowser.tkape",
  "Supermium": "Targets/Browsers/Supermium.tkape",
  "QQBrowser": "Targets/Browsers/QQBrowser.tkape",
  "PuffinSecureBrowser": "Targets/Browsers/PuffinSecureBrowser.tkape",
  "PrismaAccessBrowser": "Targets/Browsers/PrismaAccessBrowser.tkape",
  "Opera": "Targets/Browsers/Opera.tkape",
  "InternetExplorer": "Targets/Browsers/InternetExplorer.tkape",
  "Firefox": "Targets/Browsers/Firefox.tkape",
  "EdgeSxSChromium": "Targets/Browsers/EdgeSxSChromium.tkape",
  "EdgeFileSystem": "Targets/Browsers/EdgeFileSystem.tkape",
  "EdgeDevChromium": "Targets/Browsers/EdgeDevChromium.tkape",
  "EdgeChromiumExtensions": "Targets/Browsers/EdgeChromiumExtensions.tkape",
  "EdgeChromium": "Targets/Browsers/EdgeChromium.tkape",
  "EdgeBetaChromium": "Targets/Browsers/EdgeBetaChromium.tkape",
  "Edge": "Targets/Browsers/Edge.tkape",
  "CocCoc": "Targets/Browsers/CocCoc.tkape",
  "Chromium": "Targets/Browsers/Chromium.tkape",
  "ChromeSxS": "Targets/Browsers/ChromeSxS.tkape",
  "ChromeFileSystem": "Targets/Browsers/ChromeFileSystem.tkape",
  "ChromeExtensions": "Targets/Browsers/ChromeExtensions.tkape",
  "ChromeExtension_Metadata": "Targets/Browsers/ChromeExtension_Metadata.tkape",
  "ChromeDev": "Targets/Browsers/ChromeDev.tkape",
  "ChromeBeta": "Targets/Browsers/ChromeBeta.tkape",
  "Chrome": "Targets/Browsers/Chrome.tkape",
  "BrowserCache": "Targets/Browsers/BrowserCache.tkape",
  "BraveBrowser": "Targets/Browsers/BraveBrowser.tkape",
  "Arc": "Targets/Browsers/Arc.tkape",
  "360SecureBrowser": "Targets/Browsers/360SecureBrowser.tkape",
  "pCloudDatabase": "Targets/Apps/pCloudDatabase.tkape",
  "mRemoteNG": "Targets/Apps/mRemoteNG.tkape",
  "mIRC": "Targets/Apps/mIRC.tkape",
  "iTunesBackup": "Targets/Apps/iTunesBackup.tkape",
  "Zoom": "Targets/Apps/Zoom.tkape",
  "ZohoAssist": "Targets/Apps/ZohoAssist.tkape",
  "Zed": "Targets/Apps/Zed.tkape",
  "ZScaler": "Targets/Apps/ZScaler.tkape",
  "Xeox": "Targets/Apps/Xeox.tkape",
  "XYplorer": "Targets/Apps/XYplorer.tkape",
  "Windsurf": "Targets/Apps/Windsurf.tkape",
  "WindowsYourPhone": "Targets/Apps/WindowsYourPhone.tkape",
  "WinSCP": "Targets/Apps/WinSCP.tkape",
  "WhatsApp_Media": "Targets/Apps/WhatsApp_Media.tkape",
  "WhatsApp": "Targets/Apps/WhatsApp.tkape",
  "VisualStudioCode": "Targets/Apps/VisualStudioCode.tkape",
  "VirtualBoxMemory": "Targets/Apps/VirtualBoxMemory.tkape",
  "VirtualBoxLogs": "Targets/Apps/VirtualBoxLogs.tkape",
  "VirtualBoxConfig": "Targets/Apps/VirtualBoxConfig.tkape",
  "Viber": "Targets/Apps/Viber.tkape",
  "Veyon": "Targets/Apps/Veyon.tkape",
  "VNCLogs": "Targets/Apps/VNCLogs.tkape",
  "VMwareMemory": "Targets/Apps/VMwareMemory.tkape",
  "VMwareInventory": "Targets/Apps/VMwareInventory.tkape",
  "VIZOR": "Targets/Apps/VIZOR.tkape",
  "Ultraviewer": "Targets/Apps/Ultraviewer.tkape",
  "UEMS": "Targets/Apps/UEMS.tkape",
  "TrustConnect": "Targets/Apps/TrustConnect.tkape",
  "TreeSize": "Targets/Apps/TreeSize.tkape",
  "Trae": "Targets/Apps/Trae.tkape",
  "TotalCommander": "Targets/Apps/TotalCommander.tkape",
  "TiFLUX": "Targets/Apps/TiFLUX.tkape",
  "Thunderbird": "Targets/Apps/Thunderbird.tkape",
  "Teramind": "Targets/Apps/Teramind.tkape",
  "TeraCopy": "Targets/Apps/TeraCopy.tkape",
  "TeleportConnect": "Targets/Apps/TeleportConnect.tkape",
  "Telegram": "Targets/Apps/Telegram.tkape",
  "TeamViewerLogs": "Targets/Apps/TeamViewerLogs.tkape",
  "Tailscale": "Targets/Apps/Tailscale.tkape",
  "TablacusExplorer": "Targets/Apps/TablacusExplorer.tkape",
  "Syncthing": "Targets/Apps/Syncthing.tkape",
  "SupremoRemoteDesktop": "Targets/Apps/SupremoRemoteDesktop.tkape",
  "SumatraPDF": "Targets/Apps/SumatraPDF.tkape",
  "SugarSync": "Targets/Apps/SugarSync.tkape",
  "SublimeText": "Targets/Apps/SublimeText.tkape",
  "Steam": "Targets/Apps/Steam.tkape",
  "Splashtop": "Targets/Apps/Splashtop.tkape",
  "SpeedCommander": "Targets/Apps/SpeedCommander.tkape",
  "SoftPerfectNetscan": "Targets/Apps/SoftPerfectNetscan.tkape",
  "Snagit": "Targets/Apps/Snagit.tkape",
  "Slack": "Targets/Apps/Slack.tkape",
  "Skype": "Targets/Apps/Skype.tkape",
  "SimpleHelp": "Targets/Apps/SimpleHelp.tkape",
  "Signal": "Targets/Apps/Signal.tkape",
  "SiemensTIA": "Targets/Apps/SiemensTIA.tkape",
  "ShareX": "Targets/Apps/ShareX.tkape",
  "SetMePRO": "Targets/Apps/SetMePRO.tkape",
  "Session": "Targets/Apps/Session.tkape",
  "ScreenConnect": "Targets/Apps/ScreenConnect.tkape",
  "SSHTunnelCommandArtifacts": "Targets/Apps/SSHTunnelCommandArtifacts.tkape",
  "RustDesk": "Targets/Apps/RustDesk.tkape",
  "RooCode": "Targets/Apps/RooCode.tkape",
  "Robo-FTP": "Targets/Apps/Robo-FTP.tkape",
  "Remotely": "Targets/Apps/Remotely.tkape",
  "RemoteUtilities_app": "Targets/Apps/RemoteUtilities_app.tkape",
  "RemoteRipple": "Targets/Apps/RemoteRipple.tkape",
  "RemoteManipulatorSystem": "Targets/Apps/RemoteManipulatorSystem.tkape",
  "RemoteDesktopManager": "Targets/Apps/RemoteDesktopManager.tkape",
  "Remcos": "Targets/Apps/Remcos.tkape",
  "RemSupp": "Targets/Apps/RemSupp.tkape",
  "RcloneConf": "Targets/Apps/RcloneConf.tkape",
  "Radmin": "Targets/Apps/Radmin.tkape",
  "RMMmax": "Targets/Apps/RMMmax.tkape",
  "RDCMan": "Targets/Apps/RDCMan.tkape",
  "QlikSense": "Targets/Apps/QlikSense.tkape",
  "Q-Dir": "Targets/Apps/Q-Dir.tkape",
  "PulseSecure": "Targets/Apps/PulseSecure.tkape",
  "ProtonVPN": "Targets/Apps/ProtonVPN.tkape",
  "PeaZip": "Targets/Apps/PeaZip.tkape",
  "PaloAlto": "Targets/Apps/PaloAlto.tkape",
  "PDQDeploy": "Targets/Apps/PDQDeploy.tkape",
  "PDQConnect": "Targets/Apps/PDQConnect.tkape",
  "OutlookPSTOST": "Targets/Apps/OutlookPSTOST.tkape",
  "OpsBridgeAgent": "Targets/Apps/OpsBridgeAgent.tkape",
  "OpenVPNClient": "Targets/Apps/OpenVPNClient.tkape",
  "OpenSSHServer": "Targets/Apps/OpenSSHServer.tkape",
  "OpenSSHClient": "Targets/Apps/OpenSSHClient.tkape",
  "OpenCode": "Targets/Apps/OpenCode.tkape",
  "OpenClaw": "Targets/Apps/OpenClaw.tkape",
  "OpenAICodex": "Targets/Apps/OpenAICodex.tkape",
  "OneDrive_UserFiles": "Targets/Apps/OneDrive_UserFiles.tkape",
  "OneDrive_Metadata": "Targets/Apps/OneDrive_Metadata.tkape",
  "OneCommander": "Targets/Apps/OneCommander.tkape",
  "Notion": "Targets/Apps/Notion.tkape",
  "Notepad++": "Targets/Apps/Notepad++.tkape",
  "Ninite": "Targets/Apps/Ninite.tkape",
  "NetMonitorforEmployeesProfessional": "Targets/Apps/NetMonitorforEmployeesProfessional.tkape",
  "NetLockRMM": "Targets/Apps/NetLockRMM.tkape",
  "NetBird": "Targets/Apps/NetBird.tkape",
  "Nessus": "Targets/Apps/Nessus.tkape",
  "NVDA": "Targets/Apps/NVDA.tkape",
  "NPKI": "Targets/Apps/NPKI.tkape",
  "MultiCommander": "Targets/Apps/MultiCommander.tkape",
  "MstyDatabase": "Targets/Apps/MstyDatabase.tkape",
  "MouseWithoutBorders": "Targets/Apps/MouseWithoutBorders.tkape",
  "Monitic": "Targets/Apps/Monitic.tkape",
  "MobaXTerm": "Targets/Apps/MobaXTerm.tkape",
  "MidnightCommander": "Targets/Apps/MidnightCommander.tkape",
  "MicrosoftToDo": "Targets/Apps/MicrosoftToDo.tkape",
  "MicrosoftTeams": "Targets/Apps/MicrosoftTeams.tkape",
  "MicrosoftStickyNotes": "Targets/Apps/MicrosoftStickyNotes.tkape",
  "MicrosoftOneNote": "Targets/Apps/MicrosoftOneNote.tkape",
  "MicrosoftAzureCopy": "Targets/Apps/MicrosoftAzureCopy.tkape",
  "MeshAgent": "Targets/Apps/MeshAgent.tkape",
  "Megasync": "Targets/Apps/Megasync.tkape",
  "MediaMonkey": "Targets/Apps/MediaMonkey.tkape",
  "Mattermost": "Targets/Apps/Mattermost.tkape",
  "MacriumReflect": "Targets/Apps/MacriumReflect.tkape",
  "LogMeIn": "Targets/Apps/LogMeIn.tkape",
  "LocalXpose": "Targets/Apps/LocalXpose.tkape",
  "Level": "Targets/Apps/Level.tkape",
  "Kopia": "Targets/Apps/Kopia.tkape",
  "Kiro": "Targets/Apps/Kiro.tkape",
  "KeepassXC": "Targets/Apps/KeepassXC.tkape",
  "Keepass": "Targets/Apps/Keepass.tkape",
  "Kaseya": "Targets/Apps/Kaseya.tkape",
  "KakaoTalk_Media": "Targets/Apps/KakaoTalk_Media.tkape",
  "KakaoTalk": "Targets/Apps/KakaoTalk.tkape",
  "JavaWebCache": "Targets/Apps/JavaWebCache.tkape",
  "JDownloader2": "Targets/Apps/JDownloader2.tkape",
  "IrfanView": "Targets/Apps/IrfanView.tkape",
  "InvGate": "Targets/Apps/InvGate.tkape",
  "ImmyBot": "Targets/Apps/ImmyBot.tkape",
  "ImgBurn": "Targets/Apps/ImgBurn.tkape",
  "IceChat": "Targets/Apps/IceChat.tkape",
  "ITarian": "Targets/Apps/ITarian.tkape",
  "ISLOnline": "Targets/Apps/ISLOnline.tkape",
  "IDrive": "Targets/Apps/IDrive.tkape",
  "HopToDesk": "Targets/Apps/HopToDesk.tkape",
  "HexChat": "Targets/Apps/HexChat.tkape",
  "HeidiSQL": "Targets/Apps/HeidiSQL.tkape",
  "HancomOffice": "Targets/Apps/HancomOffice.tkape",
  "GoreloRMM": "Targets/Apps/GoreloRMM.tkape",
  "Goose": "Targets/Apps/Goose.tkape",
  "GoogleEarth": "Targets/Apps/GoogleEarth.tkape",
  "GoogleDrive_Metadata": "Targets/Apps/GoogleDrive_Metadata.tkape",
  "GoogleDriveBackupSync_UserFiles": "Targets/Apps/GoogleDriveBackupSync_UserFiles.tkape",
  "GoToMyPC": "Targets/Apps/GoToMyPC.tkape",
  "GitHubCopilot": "Targets/Apps/GitHubCopilot.tkape",
  "GetScreen": "Targets/Apps/GetScreen.tkape",
  "GeminiCLI": "Targets/Apps/GeminiCLI.tkape",
  "GLPIAgent": "Targets/Apps/GLPIAgent.tkape",
  "Freshservice": "Targets/Apps/Freshservice.tkape",
  "FreeFileSync": "Targets/Apps/FreeFileSync.tkape",
  "FreeDownloadManager": "Targets/Apps/FreeDownloadManager.tkape",
  "FreeCommander": "Targets/Apps/FreeCommander.tkape",
  "FortiClientVPN": "Targets/Apps/FortiClientVPN.tkape",
  "FleetDeck": "Targets/Apps/FleetDeck.tkape",
  "FileZillaServer": "Targets/Apps/FileZillaServer.tkape",
  "FileZillaClient": "Targets/Apps/FileZillaClient.tkape",
  "Fences": "Targets/Apps/Fences.tkape",
  "FastStoneImageViewer": "Targets/Apps/FastStoneImageViewer.tkape",
  "FaronicsDeploy": "Targets/Apps/FaronicsDeploy.tkape",
  "FaronicsDeepFreeze": "Targets/Apps/FaronicsDeepFreeze.tkape",
  "Evernote": "Targets/Apps/Evernote.tkape",
  "EFCommander": "Targets/Apps/EFCommander.tkape",
  "Dropbox_UserFiles": "Targets/Apps/Dropbox_UserFiles.tkape",
  "Dropbox_Metadata": "Targets/Apps/Dropbox_Metadata.tkape",
  "DoubleCommander": "Targets/Apps/DoubleCommander.tkape",
  "Discord": "Targets/Apps/Discord.tkape",
  "DirectoryOpus": "Targets/Apps/DirectoryOpus.tkape",
  "DeveloperCloudCredentials": "Targets/Apps/DeveloperCloudCredentials.tkape",
  "DWAgent": "Targets/Apps/DWAgent.tkape",
  "Cursor": "Targets/Apps/Cursor.tkape",
  "Controlio": "Targets/Apps/Controlio.tkape",
  "ControlR": "Targets/Apps/ControlR.tkape",
  "Continue": "Targets/Apps/Continue.tkape",
  "ConfluenceLogs": "Targets/Apps/ConfluenceLogs.tkape",
  "ClipboardMaster": "Targets/Apps/ClipboardMaster.tkape",
  "Cline": "Targets/Apps/Cline.tkape",
  "ClaudeDesktop": "Targets/Apps/ClaudeDesktop.tkape",
  "ClaudeCode": "Targets/Apps/ClaudeCode.tkape",
  "CiscoJabber": "Targets/Apps/CiscoJabber.tkape",
  "Chocolatey": "Targets/Apps/Chocolatey.tkape",
  "ChatGPT": "Targets/Apps/ChatGPT.tkape",
  "BreezeRMM": "Targets/Apps/BreezeRMM.tkape",
  "BoxDrive_UserFiles": "Targets/Apps/BoxDrive_UserFiles.tkape",
  "BoxDrive_Metadata": "Targets/Apps/BoxDrive_Metadata.tkape",
  "AteraAgent": "Targets/Apps/AteraAgent.tkape",
  "Aspia": "Targets/Apps/Aspia.tkape",
  "AsperaConnect": "Targets/Apps/AsperaConnect.tkape",
  "AnyDesk": "Targets/Apps/AnyDesk.tkape",
  "Antigravity": "Targets/Apps/Antigravity.tkape",
  "Amp": "Targets/Apps/Amp.tkape",
  "Ammyy": "Targets/Apps/Ammyy.tkape",
  "AmazonQ": "Targets/Apps/AmazonQ.tkape",
  "Alpemix": "Targets/Apps/Alpemix.tkape",
  "Aider": "Targets/Apps/Aider.tkape",
  "AgentRansack": "Targets/Apps/AgentRansack.tkape",
  "AdvancedPortScanner": "Targets/Apps/AdvancedPortScanner.tkape",
  "AdvancedIPScanner": "Targets/Apps/AdvancedIPScanner.tkape",
  "Action1": "Targets/Apps/Action1.tkape",
  "AcronisTrueImage": "Targets/Apps/AcronisTrueImage.tkape",
  "AceText": "Targets/Apps/AceText.tkape",
  "AccessRemotePC": "Targets/Apps/AccessRemotePC.tkape",
  "4KVideoDownloader": "Targets/Apps/4KVideoDownloader.tkape",
  "1Password": "Targets/Apps/1Password.tkape",
  "WindowsDefender": "Targets/Antivirus/WindowsDefender.tkape",
  "WinDefendDetectionHist": "Targets/Antivirus/WinDefendDetectionHist.tkape",
  "Webroot": "Targets/Antivirus/Webroot.tkape",
  "VIPRE": "Targets/Antivirus/VIPRE.tkape",
  "TrendMicro": "Targets/Antivirus/TrendMicro.tkape",
  "TotalAV": "Targets/Antivirus/TotalAV.tkape",
  "Symantec_AV_Logs": "Targets/Antivirus/Symantec_AV_Logs.tkape",
  "Sophos": "Targets/Antivirus/Sophos.tkape",
  "SentinelOne": "Targets/Antivirus/SentinelOne.tkape",
  "SecureAge": "Targets/Antivirus/SecureAge.tkape",
  "SUPERAntiSpyware": "Targets/Antivirus/SUPERAntiSpyware.tkape",
  "RogueKiller": "Targets/Antivirus/RogueKiller.tkape",
  "MicrosoftSafetyScanner": "Targets/Antivirus/MicrosoftSafetyScanner.tkape",
  "McAfee_ePO": "Targets/Antivirus/McAfee_ePO.tkape",
  "McAfee": "Targets/Antivirus/McAfee.tkape",
  "Malwarebytes": "Targets/Antivirus/Malwarebytes.tkape",
  "HitmanPro": "Targets/Antivirus/HitmanPro.tkape",
  "FSecure": "Targets/Antivirus/FSecure.tkape",
  "Emsisoft": "Targets/Antivirus/Emsisoft.tkape",
  "ElasticDefend": "Targets/Antivirus/ElasticDefend.tkape",
  "ESET": "Targets/Antivirus/ESET.tkape",
  "Cylance": "Targets/Antivirus/Cylance.tkape",
  "Cybereason": "Targets/Antivirus/Cybereason.tkape",
  "CrowdStrikeFalcon": "Targets/Antivirus/CrowdStrikeFalcon.tkape",
  "Combofix": "Targets/Antivirus/Combofix.tkape",
  "Bitdefender": "Targets/Antivirus/Bitdefender.tkape",
  "AviraAVLogs": "Targets/Antivirus/AviraAVLogs.tkape",
  "Avast": "Targets/Antivirus/Avast.tkape",
  "AVG": "Targets/Antivirus/AVG.tkape",
  "openSUSE": "Targets/Windows/WSL/openSUSE.tkape",
  "Ubuntu": "Targets/Windows/WSL/Ubuntu.tkape",
  "SUSELinuxEnterpriseServer": "Targets/Windows/WSL/SUSELinuxEnterpriseServer.tkape",
  "Kali": "Targets/Windows/WSL/Kali.tkape",
  "Debian": "Targets/Windows/WSL/Debian.tkape",
  "WindowsSubsystemforAndroid": "Targets/Windows/WSA/WindowsSubsystemforAndroid.tkape"
 },
 "revision": "62b43d7ebe47163008310dda813c840e4619b19c",
 "modules": {
  "EvtxECmd": {
   "path": "Modules/EZTools/EvtxECmd/EvtxECmd.mkape",
   "exe": "EvtxECmd.exe",
   "info": "EVTX records only. Check channel retention and available event maps."
  },
  "EvtxECmd_RDP": {
   "path": "Modules/EZTools/EvtxECmd/EvtxECmd_RDP.mkape",
   "exe": "EvtxECmd.exe",
   "info": "Filtered RDP event IDs. Use the full EVTX parse for broader coverage."
  },
  "LogParser_LogonLogoffEvents": {
   "path": "Modules/Apps/LogParser/LogParser_LogonLogoffEvents.mkape",
   "exe": "LogParser.exe",
   "info": "Selected Security.evtx logon and logoff events."
  },
  "LogParser_DetailedNetworkShareAccess": {
   "path": "Modules/Apps/LogParser/LogParser_DetailedNetworkShareAccess.mkape",
   "exe": "LogParser.exe",
   "info": "Security.evtx event 5145 only."
  },
  "PowerShell_ConvertWindowsDefenderMPLogTo-CSV": {
   "path": "Modules/Apps/GitHub/PowerShell_ConvertWindowsDefenderMPLogTo-CSV.mkape",
   "exe": "powershell.exe",
   "info": "Defender MPLog-*.log files. Requires the companion PowerShell script."
  },
  "RECmd_RegistryASEPs": {
   "path": "Modules/EZTools/RECmd/RECmd_RegistryASEPs.mkape",
   "exe": "RECmd.exe",
   "info": "Review autoruns with the RegistryASEPs batch."
  },
  "RECmd_SystemASEPs": {
   "path": "Modules/EZTools/RECmd/RECmd_SystemASEPs.mkape",
   "exe": "RECmd.exe",
   "info": "SYSTEM autostart entries. Verify service paths in the hive."
  },
  "RECmd_UserActivity": {
   "path": "Modules/EZTools/RECmd/RECmd_UserActivity.mkape",
   "exe": "RECmd.exe",
   "info": "User activity batch. Confirm the specific key is included in your installed batch."
  },
  "RECmd_DFIRBatch": {
   "path": "Modules/EZTools/RECmd/RECmd_DFIRBatch.mkape",
   "exe": "RECmd.exe",
   "info": "General registry triage. Check batch coverage and inspect missing keys manually."
  },
  "RECmd_InstalledSoftware": {
   "path": "Modules/EZTools/RECmd/RECmd_InstalledSoftware.mkape",
   "exe": "RECmd.exe",
   "info": "Installed software batch for registry inventories."
  },
  "SBECmd": {
   "path": "Modules/EZTools/SBECmd.mkape",
   "exe": "SBECmd.exe",
   "info": "ShellBag entries in collected user hives."
  },
  "PECmd": {
   "path": "Modules/EZTools/PECmd.mkape",
   "exe": "PECmd.exe",
   "info": "Windows Prefetch files."
  },
  "LECmd": {
   "path": "Modules/EZTools/LECmd.mkape",
   "exe": "LECmd.exe",
   "info": "Shortcut files only. Inspect other Startup folder files separately."
  },
  "PowerShell_ParseScheduledTasks": {
   "path": "Modules/Windows/PowerShell_ParseScheduledTasks.mkape",
   "exe": "powershell.exe",
   "info": "Scope the source directory to collected task XML files."
  },
  "PowerShell_ConvertPSHistoryTo-CSV": {
   "path": "Modules/Apps/GitHub/PowerShell_ConvertPSHistoryTo-CSV.mkape",
   "exe": "powershell.exe",
   "info": "ConsoleHost_history.txt files. Requires the companion PowerShell script."
  },
  "OneDriveExplorer": {
   "path": "Modules/Apps/GitHub/OneDriveExplorer.mkape",
   "exe": "OneDriveExplorer.exe",
   "info": "The pinned definition describes .dat and .previous.dat files. Verify CLI compatibility before using it with other formats."
  },
  "JLECmd": {
   "path": "Modules/EZTools/JLECmd.mkape",
   "exe": "JLECmd.exe",
   "info": "Jump Lists, including RDP destination history."
  },
  "RBCmd": {
   "path": "Modules/EZTools/RBCmd.mkape",
   "exe": "RBCmd.exe",
   "info": "Recycle Bin metadata. Review recovered content separately."
  },
  "MFTECmd_$MFT": {
   "path": "Modules/EZTools/MFTECmd/MFTECmd_$MFT.mkape",
   "exe": "MFTECmd.exe",
   "info": "NTFS $MFT data. Check the module file mask against the collected filename."
  },
  "MFTECmd_$J": {
   "path": "Modules/EZTools/MFTECmd/MFTECmd_$J.mkape",
   "exe": "MFTECmd.exe",
   "info": "NTFS $J data. Check the module file mask against the collected filename."
  },
  "MFTECmd_$LogFile": {
   "path": "Modules/EZTools/MFTECmd/MFTECmd_$LogFile.mkape",
   "exe": "MFTECmd.exe",
   "info": "NTFS $LogFile data. Check the module file mask against the collected filename."
  },
  "MFTECmd_$I30": {
   "path": "Modules/EZTools/MFTECmd/MFTECmd_$I30.mkape",
   "exe": "MFTECmd.exe",
   "info": "NTFS $I30 data. Check the module file mask against the collected filename."
  },
  "MFTECmd_$SDS": {
   "path": "Modules/EZTools/MFTECmd/MFTECmd_$SDS.mkape",
   "exe": "MFTECmd.exe",
   "info": "NTFS $SDS data. Check the module file mask against the collected filename."
  },
  "MFTECmd_$Boot": {
   "path": "Modules/EZTools/MFTECmd/MFTECmd_$Boot.mkape",
   "exe": "MFTECmd.exe",
   "info": "NTFS $Boot data. Check the module file mask against the collected filename."
  },
  "BrowserParser": {
   "path": "Modules/Apps/GitHub/BrowserParser.mkape",
   "exe": "browserparser.exe",
   "info": "Check supported browsers and profile layout."
  },
  "SrumECmd": {
   "path": "Modules/EZTools/SrumECmd.mkape",
   "exe": "SrumECmd.exe",
   "info": "SRUM database. Preserve the SOFTWARE hive and ESE logs with it."
  },
  "BitsParser": {
   "path": "Modules/Apps/GitHub/BitsParser.mkape",
   "exe": "BitsParser.exe",
   "info": "Expects C\\ProgramData\\Microsoft\\Network\\Downloader\\qmgr.db below the source directory."
  },
  "WMI-Parser": {
   "path": "Modules/Apps/GitHub/WMI-Parser.mkape",
   "exe": "wmi-parser.exe",
   "info": "OBJECTS.DATA persistence analysis."
  },
  "LogParser_ApacheAccessLogs": {
   "path": "Modules/Apps/LogParser/LogParser_ApacheAccessLogs.mkape",
   "exe": "LogParser.exe",
   "info": "Apache access.log in NCSA format only."
  },
  "BMC-Tools_RDPBitmapCacheParser": {
   "path": "Modules/Apps/GitHub/BMC-Tools_RDPBitmapCacheParser.mkape",
   "exe": "bmc-tools.exe",
   "info": "RDP bitmap cache .bmc and Cache*.bin files."
  },
  "PowerShell_PCAParser": {
   "path": "Modules/Apps/GitHub/PowerShell_PCAParser.mkape",
   "exe": "powershell.exe",
   "info": "Windows 11 PCA records. Requires the companion PowerShell script."
  },
  "AppCompatCacheParser": {
   "path": "Modules/EZTools/AppCompatCacheParser.mkape",
   "exe": "AppCompatCacheParser.exe",
   "info": "ShimCache in the SYSTEM hive."
  },
  "SumECmd": {
   "path": "Modules/EZTools/SumECmd.mkape",
   "exe": "SumECmd.exe",
   "info": "User Access Logging database directory."
  },
  "AmcacheParser": {
   "path": "Modules/EZTools/AmcacheParser.mkape",
   "exe": "AmcacheParser.exe",
   "info": "Amcache.hve application inventory."
  },
  "TeamsParser": {
   "path": "Modules/Apps/GitHub/TeamsParser.mkape",
   "exe": "TeamsParser/ms_teams_parser.exe",
   "info": "Supported Teams IndexedDB data only. Check the required profile path."
  },
  "RecentFileCacheParser": {
   "path": "Modules/EZTools/RecentFileCacheParser.mkape",
   "exe": "RecentFileCacheParser.exe",
   "info": "Legacy RecentFileCache.bcf files."
  },
  "WxTCmd": {
   "path": "Modules/EZTools/WxTCmd.mkape",
   "exe": "WxTCmd.exe",
   "info": "ActivitiesCache.db timeline records."
  },
  "ThumbCacheViewer": {
   "path": "Modules/Apps/GitHub/ThumbCacheViewer.mkape",
   "exe": "thumbcache_viewer_cmd.exe",
   "info": "Thumbnail cache databases."
  },
  "SIDR_WindowsIndexSearchParser": {
   "path": "Modules/Apps/GitHub/SIDR_WindowsIndexSearchParser.mkape",
   "exe": "sidr.exe",
   "info": "Windows Search index. Check OS and database format."
  },
  "KapeResearch_Registry_DRIVERS_JSON": {
   "path": "Modules/KapeResearch/KapeResearch_Registry_DRIVERS_JSON.mkape",
   "exe": "RECmd.exe",
   "info": "DRIVERS hive JSON export for manual key review."
  },
  "KapeResearch_Registry_COMPONENTS_JSON": {
   "path": "Modules/KapeResearch/KapeResearch_Registry_COMPONENTS_JSON.mkape",
   "exe": "RECmd.exe",
   "info": "COMPONENTS hive JSON export for manual key review."
  },
  "KapeResearch_Registry_ELAM_JSON": {
   "path": "Modules/KapeResearch/KapeResearch_Registry_ELAM_JSON.mkape",
   "exe": "RECmd.exe",
   "info": "ELAM hive JSON export for manual key review."
  },
  "KapeResearch_Registry_SECURITY_JSON": {
   "path": "Modules/KapeResearch/KapeResearch_Registry_SECURITY_JSON.mkape",
   "exe": "RECmd.exe",
   "info": "SECURITY hive JSON export for manual key review."
  },
  "KapeResearch_Registry_DEFAULT_JSON": {
   "path": "Modules/KapeResearch/KapeResearch_Registry_DEFAULT_JSON.mkape",
   "exe": "RECmd.exe",
   "info": "DEFAULT hive JSON export for manual key review."
  },
  "KapeResearch_Registry_userdiff_JSON": {
   "path": "Modules/KapeResearch/KapeResearch_Registry_userdiff_JSON.mkape",
   "exe": "RECmd.exe",
   "info": "userdiff hive JSON export for manual key review."
  }
 },
 "tips": {
  "T1003.001": "Review access to lsass.exe, granted rights and any associated dump file.",
  "T1003.002": "Check for unusual access to or copies of the SAM and SYSTEM hives.",
  "T1005": "Connect access to relevant local files with copies or staging.",
  "T1016": "Check for network configuration queries in suspicious process chains.",
  "T1021.001": "Correlate client destinations with type 10 logons and session events on the target.",
  "T1021.002": "Pair remote share access with target file operations and remote execution.",
  "T1021.006": "Match WinRM sessions to remote logons and target-side shell activity.",
  "T1047": "Correlate WMI operations with provider activity and process creation.",
  "T1052.001": "Correlate device identity and mount times with writes to removable media.",
  "T1053.005": "Compare task actions, trigger and principal to registration and run events.",
  "T1059.001": "Review script content and parent process. A host launch alone cannot establish what ran.",
  "T1059.003": "Inspect cmd.exe arguments, parent process and child commands.",
  "T1070.001": "Investigate the actor, channel, maintenance window and gaps around a clear event.",
  "T1070.004": "Reconstruct the original path and deletion time and identify the responsible process.",
  "T1071.001": "Relate web traffic patterns to the initiating process and destination.",
  "T1071.004": "Investigate unusual query patterns and the process responsible.",
  "T1074.001": "Look for copies gathered into a common local directory before transfer.",
  "T1078.003": "Compare local account logons with the usual host, source and session history.",
  "T1083": "Look for recursive listings or enumeration outside normal activity.",
  "T1087.001": "Look for local user enumeration and its execution context.",
  "T1105": "Match an inbound transfer to a new tool on disk and its use.",
  "T1112": "Review changes to specific values alongside the writing process.",
  "T1136.001": "Identify the creator and confirm the account was created on the endpoint.",
  "T1204.002": "Link user interaction with a suspect file to a process tree and follow-on activity.",
  "T1218.011": "Resolve the DLL and export in the command line. Validate provenance.",
  "T1486": "Investigate widespread changes, unreadable content and ransom notes.",
  "T1490": "Verify destructive recovery changes and check backup administration activity.",
  "T1543.003": "Look for a new or modified service, its image path and account.",
  "T1546.003": "Match a permanent filter, consumer and binding to triggered activity.",
  "T1547.001": "Resolve autostart targets and verify execution at logon.",
  "T1560.001": "Check archive arguments, source files and output creation.",
  "T1562.001": "Compare security configuration changes to approved policy and servicing.",
  "T1566.001": "Trace an attachment from the message to its saved path and any subsequent execution.",
  "T1566.002": "Match a message URL with a visit, redirect chain and download.",
  "T1567.002": "Confirm outbound upload direction, destination account and successful completion.",
  "T1569.002": "Connect service control activity to a process started by services.exe."
 }
};
