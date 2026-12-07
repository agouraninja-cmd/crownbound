// IT 101 — IT Fundamentals. Professor Desta Gebremariam, the Rack Room (the
// Slate Vault, Coppercrown). The parts inside the case, operating systems,
// software and updates, and a troubleshooting method — the ground floor of
// every IT career and of the CompTIA A+ exam's first topics. Stations: 0 the
// demonstration table (an opened slate; a sluggish one), 1 the slate-racks
// (Dev's blank test machine), 2 the help desk (Marisol's tickets). The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'it101-1',
    title: 'Inside the Case: Processor, Memory, Storage and Ports',
    minutes: 13,
    goals: [
      'Name the main parts inside a computer and say what each one does',
      'Tell memory (RAM) from storage, and a hard drive from a solid-state drive',
      'Pick the right port or cable for a device',
    ],
    steps: [
      {
        say: "Welcome to the Rack Room. I'm Professor Gebremariam. Rule one is back up, rule two is test it. Today we open the case.",
        board: {
          title: 'IT 101 · Lesson 1: Inside the Case',
          lines: [
            'Processor (CPU): does the work',
            'Memory (RAM): holds what you are working on now',
            'Storage: keeps everything, even with the power off',
            'Ports: how the outside world plugs in',
          ],
        },
      },
      { say: 'I ran a hospital’s systems for years. When a machine misbehaved at 3 AM, knowing what each part does told me where to look first.' },
      {
        say: 'Every computer, from a phone to a server, does four jobs. It thinks, it remembers for now, it remembers for good, and it connects.',
        board: {
          title: 'The four jobs',
          lines: [
            'Think: the processor (CPU)',
            'Remember for now: memory (RAM)',
            'Remember for good: storage (SSD or hard drive)',
            'Connect: ports, Wi-Fi, and the motherboard that joins it all',
          ],
        },
      },
      { say: 'The processor, or CPU, follows instructions: add these numbers, compare these, move that. Billions of them every second.' },
      { say: 'Two numbers describe it. Clock speed, in gigahertz, is billions of steps a second. Cores are separate workers inside one chip.' },
      { say: 'More cores help when many things run at once. Gigahertz alone does not tell you which processor is faster.' },
      { say: 'Memory, called RAM, is the desk you work at. Open programs and files sit on it, because it is very fast to reach.' },
      { say: 'But RAM forgets. The moment power goes off, it is empty. That is why unsaved work disappears in a power cut.' },
      {
        check: {
          ask: 'A user types a long report, forgets to save, and the power fails. Which part lost the report?',
          replies: ['The solid-state drive', 'The RAM', 'The motherboard'],
          right: 1,
          why: 'The report was only on the RAM, the working desk. RAM empties without power. Saved files live on storage, which keeps them.',
        },
      },
      {
        say: 'Storage is the filing cabinet. It keeps files with the power off. Two kinds matter: the old hard drive and the solid-state drive.',
        board: {
          title: 'Kinds of storage',
          lines: [
            'Hard drive (HDD): spinning platters, cheap per gigabyte, slow',
            'Solid-state drive (SSD): flash chips, no moving parts, fast',
            'NVMe SSD: a small stick on the board, the fastest',
            'Moving to an SSD is the best upgrade for an old machine',
          ],
        },
      },
      { say: "Look at the ladder of storage on the wall. A floppy disk held 1.44 megabytes. A card the size of a fingernail now holds a terabyte." },
      { say: 'Sizes: a megabyte, then a gigabyte (1,000 megabytes), then a terabyte (1,000 gigabytes). Drive makers count in thousands.' },
      { say: 'Windows counts in 1,024s, so a 1 TB drive shows as about 931 GB there. Nothing is missing. A Mac counts in thousands and shows 1 TB.' },
      {
        solve: {
          title: 'How many photos fit?',
          prompt: 'A new 500 GB drive is empty. Each photo is 5 MB. How many photos fit? Use 1 GB = 1,000 MB, the way drive makers count.',
          answer: 100000,
          unit: 'photos',
          accept: ['100,000'],
          hints: [
            'First turn gigabytes into megabytes: 500 GB × 1,000 = ? MB.',
            'You have 500,000 MB. Divide by 5 MB per photo.',
          ],
          solution: '500 GB × 1,000 = 500,000 MB. 500,000 MB ÷ 5 MB per photo = 100,000 photos.',
          after: 'In real life the system files take some room, but that is the method you use to size a backup drive.',
        },
      },
      {
        say: 'Three more parts. The motherboard joins everything. The power supply turns wall power into low voltage. The GPU draws the picture.',
        board: {
          title: 'The other parts',
          lines: [
            'Motherboard: the board every part plugs into',
            'Power supply (PSU): wall power to low-voltage direct current',
            'GPU: graphics chip, on its own card or inside the CPU',
            'Cooling: a heatsink and fans; a hot CPU slows itself down',
          ],
        },
      },
      {
        say: 'Ports are the doors. Learn the common ones, because half of a help desk day is the right cable.',
        board: {
          title: 'Ports to know',
          lines: [
            'USB-A: the old rectangle · USB-C: the small oval, reversible',
            'HDMI and DisplayPort: video (and sound) to a screen',
            'Ethernet (RJ-45): the wired network jack',
            '3.5 mm jack: headphones and microphone',
          ],
        },
      },
      { say: 'One trap. USB-C is only a shape. Two USB-C ports can be very different: one charges, one carries video, one is fast. Read the label.' },
      {
        lab: {
          title: 'Open the case',
          at: 0,
          intro: 'Come over to the demonstration table. An opened slate lies in front of you, unplugged. Always unplug before you touch the parts.',
          steps: [
            {
              do: 'Open the side panel and look in',
              see: 'A big green board: the motherboard. Over the processor sits a metal heatsink with a fan. Two sticks of RAM stand in slots beside it. A small flat stick screwed to the board is the SSD.',
            },
            {
              do: 'Find the short-term memory',
              ask: 'Which part holds what the machine is working on right now?',
              replies: ['The RAM sticks', 'The SSD stick', 'The power supply'],
              right: 0,
              why: 'RAM is the working desk. The SSD keeps files for good, and the power supply only delivers power.',
            },
            {
              do: 'Close up, power on, type, save, type more, pull the plug',
              see: 'You close the case and power on. You type a paragraph, save it, type another, and pull the plug. The screen goes black at once. You plug in and boot. The saved paragraph is there. The last one is gone.',
            },
            {
              do: 'Explain what you saw',
              ask: 'Why did the saved text survive and the new paragraph vanish?',
              replies: [
                'Saved text went to storage; RAM empties without power',
                'The processor keeps a copy of the last paragraph',
                'The power supply stores a day of work',
              ],
              right: 0,
              why: 'Saving writes the file to storage, which does not need power to remember. The new paragraph was only in RAM.',
            },
            {
              do: 'Read a user’s complaint about a slow old machine',
              ask: 'Memory use sits at 95 percent with a few programs open. What is the best first upgrade?',
              replies: ['More RAM', 'A bigger monitor', 'A stronger power supply'],
              right: 0,
              why: 'When RAM is nearly full, the system pushes work onto the drive, which is far slower. More RAM gives the desk more room.',
            },
          ],
          record: 'In your own words: what is the difference between RAM and storage?',
          after: 'Nicely done. When someone says the computer is slow, you now know which part to check first.',
        },
      },
      {
        check: {
          ask: 'A friend wants to connect a laptop to a monitor and says both have a USB-C port. What is the safest way to find out?',
          replies: [
            'Any USB-C cable will carry video',
            'Check the ports for a video symbol or the specs for video output',
            'Buy an HDMI cable',
          ],
          right: 1,
          why: 'USB-C is only the shape. Some ports carry video, some only data or charging. A small symbol or the spec sheet tells you.',
        },
      },
      {
        say: 'Safety, before you ever open a real machine: shut down, unplug, hold the power button to drain it, and touch bare metal to discharge static.',
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between RAM and storage, and what happens to each when the power goes off?',
          look: ['RAM', 'storage', 'power', 'saved'],
          model: 'RAM is the fast working memory for what is open right now, and it empties when the power goes off. Storage, like an SSD, keeps saved files for good even without power.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the four jobs: think, remember for now, remember for good, connect. Every machine you meet does all four.' },
    ],
    recap: [
      'The CPU does the work, RAM is the fast desk that empties without power, and storage keeps files for good.',
      'An SSD has no moving parts and is far faster than a hard drive. It is the best upgrade for an old machine.',
      'Drive makers count 1 GB as 1,000 MB, so Windows shows a drive as a little less than its label.',
      'USB-C is only a shape. Check what a port can really do before you buy a cable.',
    ],
    words: [
      { term: 'CPU', means: 'the processor: the chip that follows instructions' },
      { term: 'core', means: 'one of several separate workers inside a processor chip' },
      { term: 'RAM', means: 'fast working memory for open programs; it empties when power goes off' },
      { term: 'SSD', means: 'solid-state drive: flash storage with no moving parts' },
      { term: 'motherboard', means: 'the main board that every other part plugs into' },
      { term: 'port', means: 'a socket where a cable or device connects' },
    ],
    homework: {
      deed: 'Find your own computer’s processor, RAM and storage',
      how: 'On Windows open Settings > System > About, then Task Manager (Ctrl+Shift+Esc) > Performance. On a Mac use the Apple menu > About This Mac. Write down the processor, the RAM and the drive size and type. Then see how much RAM is in use right now.',
      link: 'https://support.microsoft.com/windows',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'it101-2',
    title: 'Operating Systems: Windows, macOS and Linux',
    minutes: 13,
    goals: [
      'Say what an operating system does between a program and the hardware',
      'Compare Windows, macOS and Linux and their file systems and paths',
      'Walk through installing an operating system step by step',
    ],
    steps: [
      {
        say: 'Last time we opened the case. Today: the software that makes those parts useful, the operating system.',
        board: {
          title: 'IT 101 · Lesson 2: Operating Systems',
          lines: [
            'What an OS does for every program',
            'Windows, macOS and Linux side by side',
            'File systems and file paths',
            'How an install really goes',
          ],
        },
      },
      {
        say: 'An operating system is the manager. It shares the hardware among programs so that each one thinks it has the machine to itself.',
        board: {
          title: 'The OS has four jobs',
          lines: [
            'Run programs and share the CPU and RAM among them',
            'Talk to hardware, using drivers',
            'Keep files organized on storage',
            'Keep users apart and the system safe: accounts, permissions',
          ],
        },
      },
      { say: 'A program never touches the drive or the screen itself. It asks the OS, and the OS asks the hardware through a driver.' },
      { say: 'A driver is a small piece of software that knows how to talk to one device. No driver, no printer. That is why drivers are so often the fix.' },
      { say: 'The three you will meet: Windows, macOS and Linux. Each runs on the same kind of hardware, and each has its place.' },
      {
        say: 'Windows is on most business desktops. macOS is Apple’s, on Macs only. Linux is free, runs most servers, and is the base of Android.',
        board: {
          title: 'Three operating systems',
          lines: [
            'Windows (Microsoft): most business PCs · file system NTFS',
            'macOS (Apple): Macs only · file system APFS',
            'Linux: free and open source, many versions (Ubuntu, Debian)',
            'Linux file system: usually ext4',
          ],
        },
      },
      { say: 'The kernel is the core of any OS, the part that actually controls the hardware. Everything else is built on top of it.' },
      { say: 'Linux comes as distributions, or distros: a kernel plus tools, packaged by a group. Ubuntu is the friendly one, Debian the steady one.' },
      {
        say: 'A file system is how an OS keeps track of where every file sits on a drive. Without one, a drive is just a field of numbers.',
      },
      {
        say: 'Windows names drives with letters and uses backslashes. macOS and Linux have one tree starting at a slash.',
        board: {
          title: 'The same file in three places',
          lines: [
            'Windows: C:\\Users\\sam\\Documents\\notes.txt',
            'macOS: /Users/sam/Documents/notes.txt',
            'Linux: /home/sam/Documents/notes.txt',
            'Windows: backslash \\ · macOS and Linux: forward slash /',
          ],
        },
      },
      {
        check: {
          ask: 'Which one is a Linux path?',
          replies: ['C:\\Users\\sam\\notes.txt', '/home/sam/notes.txt', 'D:\\home\\sam\\notes.txt'],
          right: 1,
          why: 'Linux starts at a single slash and uses forward slashes. A drive letter and backslashes mean Windows.',
        },
      },
      {
        say: 'Now the install. Before anything else: back up. Installing normally formats the drive, and formatting erases what is on it.',
        board: {
          title: 'Installing an OS',
          lines: [
            '1. Back up everything you need, and test the backup',
            '2. Get the installer from the maker; put it on a USB drive',
            '3. Boot from it (boot-menu key at power-on: F12, F9, Esc)',
            '4. Choose the disk, create a partition, format it',
            '5. Create the first account, then install all updates',
          ],
        },
      },
      { say: 'The first software to run is firmware, UEFI (older machines: BIOS), stored on the motherboard. It wakes the hardware and hands over to the OS.' },
      { say: 'A partition is a section of a disk. Formatting a partition builds a file system in it. Only then can the OS save a file there.' },
      {
        lab: {
          title: 'Installing an operating system',
          at: 1,
          intro: 'Come to the slate-racks. Dev has a blank test machine racked up. We will install an operating system on it, start to finish.',
          steps: [
            {
              do: 'Boot from the installer drive',
              see: 'The maker’s logo gives way to a boot menu. You pick the USB installer. A few seconds later the installer’s first screen asks for a language.',
            },
            {
              do: 'Look at the disk screen',
              ask: 'The installer lists the disk as “unallocated space, 256 GB.” What must happen before files can be saved?',
              replies: [
                'Create a partition and format it with a file system',
                'Nothing; the disk is ready to use',
                'Plug in a second drive',
              ],
              right: 0,
              why: 'Raw space has no file system. A partition marks out the section, and formatting builds the file system the OS needs.',
            },
            {
              do: 'Prepare a second USB stick for the office',
              ask: 'It must be read and written by both Windows and Mac laptops. Which format?',
              replies: ['exFAT', 'ext4', 'NTFS'],
              right: 0,
              why: 'exFAT reads and writes on both. A Mac reads NTFS but does not write to it, and ext4 is for Linux.',
            },
            {
              do: 'Create the first account',
              see: 'You type a username and a long passphrase. Dev says: this first account is an administrator, so the password is strong and never shared.',
            },
            {
              do: 'Reboot and run the updates',
              see: 'The new system starts. The first thing it offers is updates, because the installer was built weeks or months ago. Dev installs them before putting anything on the machine.',
            },
          ],
          record: 'In your own words: the steps to install an operating system, in order.',
          after: 'That is the install: installer, disk, file system, account, updates. It is the same on every OS.',
        },
      },
      {
        check: {
          ask: 'You are installing over an old OS and choose to format the drive. What happens to the files on it?',
          replies: [
            'They are erased, so back up first',
            'They move into a Recycle Bin on the new system',
            'They merge with the new system files',
          ],
          right: 0,
          why: 'Formatting builds a fresh file system and erases what was there. A backup made and tested before the install is what saves the files.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does an operating system do between a program and the hardware?',
          look: ['program', 'hardware', 'driver', 'share'],
          model: 'The OS sits between them. A program asks the OS to use the drive, screen or network, and the OS uses a driver to talk to the hardware, sharing it among all the programs.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we keep this machine healthy: the software on it, and the updates that keep it safe.' },
    ],
    recap: [
      'The OS runs programs, talks to hardware through drivers, keeps files organized and keeps users apart.',
      'Windows uses NTFS and drive letters, macOS uses APFS, and Linux commonly uses ext4. Both Mac and Linux start at a single slash.',
      'To install: back up, make a USB installer, boot from it, partition and format, create the account, update.',
      'exFAT is the format both Windows and Mac can read and write on a USB stick.',
    ],
    words: [
      { term: 'operating system', means: 'the software that runs programs and manages the hardware, files and users' },
      { term: 'driver', means: 'software that lets the OS talk to one particular device' },
      { term: 'kernel', means: 'the core of an OS, the part that controls the hardware' },
      { term: 'file system', means: 'how an OS organizes files on a drive, such as NTFS or APFS' },
      { term: 'partition', means: 'a marked-off section of a disk' },
      { term: 'UEFI', means: 'the firmware on the motherboard that starts the machine and loads the OS' },
    ],
    homework: {
      deed: 'Look at your own OS: its version, drive format and one path',
      how: 'Find out which OS and version you run (Windows: Settings > System > About; Mac: About This Mac). Open the file manager and find the full path of your Documents folder. Then look up what file system your main drive uses: on Windows, This PC > right-click the drive > Properties.',
      link: 'https://support.microsoft.com/windows',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'it101-3',
    title: 'Software, Updates and Keeping a Machine Healthy',
    minutes: 13,
    goals: [
      'Install and remove software from safe sources',
      'Explain why updates matter and how to apply them safely',
      'Give a machine a health check and plan a backup',
    ],
    steps: [
      {
        say: 'The machine is installed. Now it must stay healthy. Most of that is boring habits, and boring habits are what keep hospitals running.',
        board: {
          title: 'IT 101 · Lesson 3: Software and Updates',
          lines: [
            'Getting software from places you can trust',
            'Why updates matter, and how to apply them',
            'A health check for a sluggish machine',
            'Backups you can count on',
          ],
        },
      },
      { say: 'Software comes in layers. The OS, then drivers, then applications you use, and firmware under it all. Each layer needs updating.' },
      {
        say: 'Where you get software decides how safe it is. Best is the vendor’s own site or the official app store. Better still, a package manager.',
        board: {
          title: 'Safe sources',
          lines: [
            'The maker’s own website, typed in yourself',
            'The official store: Microsoft Store, App Store, Play Store',
            'Package managers: winget, Homebrew, apt',
            'Not: cracked software, or “free download” ad links',
          ],
        },
      },
      { say: 'A package manager installs from a trusted list with one command and can update everything later. It is how servers are managed.' },
      { say: 'Cracked software and “download” buttons in ads are a common way malware gets in. Malware is software built to harm or spy.' },
      { say: 'On Windows, remove software in Settings, Apps; deleting its folder leaves bits behind. On a Mac, dragging the app to the Trash is normal.' },
      {
        say: 'Updates fix problems. Most important are security updates, called patches, which close holes that attackers know about.',
        board: {
          title: 'What updates are for',
          lines: [
            'Security patches: close holes attackers use',
            'Bug fixes: stop crashes and odd behavior',
            'New features: nice to have, never urgent',
            'OS, apps, drivers and firmware all get them',
          ],
        },
      },
      { say: 'When a patch comes out, attackers read it to learn the hole and go after machines that have not installed it yet. Waiting is the risk.' },
      {
        check: {
          ask: 'Two updates are waiting: a security patch for a flaw being exploited now, and a new look for the settings app. Which first?',
          replies: ['The new look; it is the newer one', 'Neither; wait a month to be safe', 'The security patch'],
          right: 2,
          why: 'A patch for a flaw already being used by attackers is the urgent one. Looks and features can wait; security cannot.',
        },
      },
      { say: 'Windows has a rhythm: a big batch of security fixes on the second Tuesday of each month. Many companies call it Patch Tuesday.' },
      { say: 'Some updates only finish after a restart. If a machine says restart required for weeks, it is not actually patched.' },
      {
        say: 'Before a big update: back up, plug in the laptop, and make sure there is free space. Never power off in the middle of one.',
        board: {
          title: 'A healthy machine',
          lines: [
            'Automatic updates on, and restart when asked',
            'At least 15 to 20 percent of the drive free',
            'Fewer programs starting at login',
            'Daily work on a standard account, not an administrator',
            'Built-in antivirus on (Windows Security)',
          ],
        },
      },
      {
        say: 'And backups. Look at the 3-2-1 rule on the wall: three copies, on two kinds of storage, with one somewhere else.',
        board: {
          title: 'The 3-2-1 rule',
          lines: [
            '3 copies of anything that matters',
            '2 different kinds of storage (laptop + external drive)',
            '1 copy somewhere else (a cloud service, or off-site)',
            'A backup you never restored is only a hope: test it',
          ],
        },
      },
      {
        solve: {
          title: 'How long will the backup take?',
          prompt: 'You copy 120 GB to an external drive that writes at a steady 100 MB per second. How many minutes does it take? Use 1 GB = 1,000 MB.',
          answer: 20,
          unit: 'minutes',
          hints: [
            'Turn 120 GB into megabytes first: 120 × 1,000 = ?',
            'You have 120,000 MB. At 100 MB per second that is 1,200 seconds. How many minutes is that?',
          ],
          solution: '120 GB = 120,000 MB. 120,000 ÷ 100 = 1,200 seconds. 1,200 ÷ 60 = 20 minutes.',
          after: 'Twenty minutes. Real drives slow down on many small files, so plan some extra. It is also what a restore costs in time.',
        },
      },
      {
        lab: {
          title: 'A health check on a sluggish slate',
          at: 0,
          intro: 'Back to the demonstration table. This slate is a user’s, and she says it has slowed down over the months. We give it a health check.',
          steps: [
            {
              do: 'Open the task manager',
              see: 'CPU is at 4 percent and memory at 61 percent, so neither is the problem. On the Startup tab fourteen programs launch at login, nine of them enabled.',
            },
            {
              do: 'Check the drive’s free space',
              ask: 'The system drive has 238 GB used of 256 GB. How full is it, and is that a problem?',
              replies: [
                'About 93 percent full; yes, it needs room to work',
                'About 50 percent full; that is fine',
                'About 7 percent full; that is fine',
              ],
              right: 0,
              why: '238 ÷ 256 is about 93 percent. A system needs free space for updates and temporary files, so keep 15 to 20 percent free.',
            },
            {
              do: 'Look for pending updates',
              see: 'The Update page says Restart required, waiting for 23 days. The user clicked “Remind me later” each time. The patches have not taken effect.',
            },
            {
              do: 'Decide what to do first',
              ask: 'Which plan fixes the most with the least risk?',
              replies: [
                'Back up, restart to finish the updates, trim startup programs',
                'Wipe the machine and reinstall tonight',
                'Delete system folders to free up space',
              ],
              right: 0,
              why: 'Back up first, then do the safe, reversible fixes. Reinstalling is a last resort, and deleting system folders breaks the machine.',
            },
            {
              do: 'Restart and measure again',
              see: 'The updates finish. With four startup items left, sign-in is far quicker. No new parts and no reinstall: only the boring habits.',
            },
          ],
          record: 'In your own words: what three things did you check, and what did each tell you?',
          after: 'That is a real health check. Most slow machines are fixed by habits, not hardware.',
        },
      },
      {
        check: {
          ask: 'A pop-up says “Your PC is infected! Call this number now.” What should a user do?',
          replies: [
            'Call the number quickly',
            'Close it and run the built-in antivirus; real alerts do not give a phone number',
            'Install the tool it offers',
          ],
          right: 1,
          why: 'Fake alerts are a common scam. Real antivirus never asks you to call a stranger. Close the window and scan with the built-in tool.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-line maintenance checklist for your computer, in your own words.',
          example: 'Updates on and restart weekly. 20 percent drive free. Trim startup items. Backup to an external drive and the cloud. Antivirus on.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we put it all to work: a method for finding out what is wrong with a machine, in any situation.' },
    ],
    recap: [
      'Install only from the maker, an official store or a package manager, and remove software the proper way, not by deleting folders.',
      'Updates matter most for security. Attackers go after machines that have not installed a patch yet. Restart when asked.',
      'A healthy machine has automatic updates, 15 to 20 percent free space, a short startup list and antivirus.',
      '3-2-1: three copies, two kinds of storage, one off-site. A backup is real only after you have restored from it.',
    ],
    words: [
      { term: 'patch', means: 'an update that fixes a flaw, usually a security hole' },
      { term: 'malware', means: 'software built to harm a computer or spy on its user' },
      { term: 'package manager', means: 'a tool that installs and updates software from a trusted list' },
      { term: 'firmware', means: 'software stored on a device’s own chip, such as a motherboard’s' },
      { term: 'startup program', means: 'a program set to open automatically when you sign in' },
      { term: '3-2-1 rule', means: 'three copies, two kinds of storage, one copy off-site' },
    ],
    homework: {
      deed: 'Give your own computer a health check and make one backup',
      how: 'Check for pending updates and install them. Look at how full your main drive is (keep 15 to 20 percent free). Open the startup list (Task Manager > Startup on Windows) and turn off two programs you never need. Then copy your Documents folder to an external drive or cloud folder and open one file from the copy to prove it worked.',
      link: 'https://support.microsoft.com/windows',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'it101-4',
    title: 'Troubleshooting: A Method That Works on Anything',
    minutes: 13,
    goals: [
      'Follow the six steps of a troubleshooting method in order',
      'Form a theory and test it by changing one thing at a time',
      'Document a fix so the next person can use it',
    ],
    steps: [
      {
        say: 'This is the lesson I would keep if I could keep only one. A good method beats a good memory every time.',
        board: {
          title: 'IT 101 · Lesson 4: Troubleshooting',
          lines: [
            '1. Identify the problem',
            '2. Theory of probable cause',
            '3. Test the theory',
            '4. Plan and fix  ·  5. Verify  ·  6. Document',
          ],
        },
      },
      { say: 'Once, a hospital pharmacy printer went down on a Sunday night. Three people tried random things. I followed these six steps, and it took ten minutes.' },
      {
        say: 'Step one: identify. Ask what is wrong, what changed, and whether it can be made to happen again. Back up before you change anything.',
        board: {
          title: 'Step 1: identify the problem',
          lines: [
            'Ask the user: what happened, in their words?',
            'Ask: what changed? New software, a move, an update?',
            'Look at the screen and read any error message exactly',
            'Try to make it happen again',
            'Several problems? Take them one at a time',
          ],
        },
      },
      { say: 'Marisol at the help desk always asks, what changed? Most problems start right after something was installed, moved or updated.' },
      { say: 'Step two: form a theory. Start with the simple and obvious: is it plugged in, switched on, connected? The answer is yes more often than you think.' },
      { say: 'Step three: test it. If the theory is confirmed, go on. If not, form a new theory, or ask someone more senior. Do not guess twice at once.' },
      {
        check: {
          ask: 'A laptop will not start. Which theory should you test first?',
          replies: [
            'The processor has failed',
            'The power adapter is not plugged in or the outlet is dead',
            'The OS needs reinstalling',
          ],
          right: 1,
          why: 'Test the cheapest, most likely cause first. Power is checked in seconds. A failed processor is rare and costly to confirm.',
        },
      },
      {
        say: 'Step four: make a plan and carry it out. Think about side effects, and ask permission if the fix touches other people or their data.',
      },
      { say: 'Step five: verify the whole system works, not just the part you touched. Ask the user to confirm. Then think about how to stop it recurring.' },
      {
        say: 'Step six: document. Write what was wrong, what you tried and what fixed it. It is the step that turns a fix into knowledge.',
        board: {
          title: 'Three habits that save hours',
          lines: [
            'Change one thing at a time, and undo it if it does not help',
            'Swap in a known-good part: cable, monitor, outlet',
            'Split the problem in half: does it fail with another user?',
            'Write everything down as you go',
          ],
        },
      },
      { say: 'Why one change at a time? If you change three things and it works, you do not know which one fixed it, or what to do next time.' },
      {
        say: 'A known-good swap is the fastest test there is. Put the same cable on another screen. Put another cable on the same screen.',
      },
      {
        say: 'And be kind. A person with a broken computer is stressed. Do not blame them, and do not say you told them so.',
        board: {
          title: 'A good ticket note',
          lines: [
            'Problem: screen black since Tuesday morning',
            'Tried: reseated cable; swapped monitor',
            'Cause: monitor power fault',
            'Fix: monitor replaced; user confirmed',
          ],
        },
      },
      {
        lab: {
          title: 'The black screen',
          at: 2,
          intro: 'Come to the help desk. Marisol has a ticket: a black screen. We will work it step by step, and you make the calls.',
          steps: [
            {
              do: 'Read the ticket and ask what changed',
              see: 'Ticket: “My screen is black since this morning.” Marisol asks the user. It worked fine yesterday. The cleaning crew moved the desk last night. Nothing was installed.',
            },
            {
              do: 'Look at the machine',
              see: 'The tower’s power light is on and its fan is spinning. The monitor’s light is amber. The keyboard’s Caps Lock light responds when you press it.',
            },
            {
              do: 'Form a theory',
              ask: 'The PC is on, the screen is black, and the desk was moved. Which theory is likely and cheap to test?',
              replies: ['A loose or unplugged video cable', 'The processor has failed', 'Windows needs reinstalling'],
              right: 0,
              why: 'The machine is clearly running, and the desk moved, so a knocked cable is both likely and a ten-second test.',
            },
            {
              do: 'Test it: push the cable in at both ends',
              see: 'The cable was snug. The monitor stays amber and black. The theory did not hold, so you do not stop. You form the next one.',
            },
            {
              do: 'Swap in a known-good monitor on the same cable',
              ask: 'A second monitor on the same cable shows the desktop at once. What does that tell you?',
              replies: [
                'The first monitor is at fault',
                'The computer is at fault',
                'The cable is at fault',
              ],
              right: 0,
              why: 'Same computer, same cable, different monitor: the only thing that changed is the monitor. That is what a known-good swap isolates.',
            },
            {
              do: 'Fix it and close the loop',
              see: 'You replace the monitor, ask the user to confirm the picture and sign in, then write the ticket: symptom, tests, cause, fix. The next person will thank you.',
            },
          ],
          record: 'In your own words: the six steps, with one example of your own.',
          after: 'Six steps, one change at a time. That method works on a printer, a server, or a car that will not start.',
        },
      },
      {
        check: {
          ask: 'Your fix worked. The user says thanks and hangs up. Which step have you not done yet?',
          replies: ['Identify the problem', 'Document the findings in the ticket', 'Form a theory'],
          right: 1,
          why: 'The last step is to document. A fix that is not written down has to be rediscovered, usually at a bad time.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you change only one thing at a time when troubleshooting?',
          look: ['one', 'know', 'fixed', 'undo'],
          model: 'If I change only one thing, I know whether it was the fix, and I can undo it if it was not. Change several at once and I cannot tell what worked or what made things worse.',
        },
      },
      { pause: PAUSE },
      { say: 'That is IT 101. Back up, test the backup, and follow the method. Everything else in IT grows out of this.' },
    ],
    recap: [
      'The six steps: identify, theory of cause, test, plan and fix, verify, document.',
      'Ask what changed, and test the simple and likely causes before the rare and costly ones.',
      'Change one thing at a time and swap in a known-good part. Then you know what fixed it.',
      'Write the fix in the ticket. Documentation is what helps the next person, who is often you.',
    ],
    words: [
      { term: 'symptom', means: 'what the user sees going wrong' },
      { term: 'theory of probable cause', means: 'your best guess for what is wrong, which you then test' },
      { term: 'known-good part', means: 'a part you know works, swapped in to test another' },
      { term: 'ticket', means: 'the written record of a problem and how it was solved' },
      { term: 'verify', means: 'confirm that the whole system works after the fix' },
    ],
    homework: {
      deed: 'Fix a real problem for someone, using the six steps',
      how: 'Choose a real small problem: a slow laptop, a printer or Wi-Fi that will not connect. Work through the six steps and write short notes at each one: what the problem was, what changed, your theory, what you tested, the fix and how you confirmed it. Keep the notes as your first ticket.',
      link: 'https://www.comptia.org/certifications/a',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'it101-5',
    title: 'Reading Specs and Sizing a Machine for a Person',
    minutes: 13,
    goals: [
      'Read a laptop spec sheet and say what each line means for the user',
      'Work out how much storage a person really needs',
      'Compare two machines by cost per year, not sticker price',
    ],
    steps: [
      {
        say: 'Unit one taught you the parts. Now you use them. The first real skill: someone asks, "What should I buy?" and you answer well.',
        board: {
          title: 'IT 101 · Lesson 5: Sizing a Machine',
          lines: [
            'Read a spec sheet line by line',
            'Start from the person, not the product',
            'Storage math with room to spare',
            'Cost per year of use',
          ],
        },
      },
      { say: 'At the hospital I watched people buy the fastest machine for a job that needed only a browser. Money wasted. Others bought too little and suffered.' },
      { say: 'Always begin with questions. What does the person do all day? Which programs? Where do they work? How long must it last? What is the budget?' },
      {
        say: 'Here is a spec sheet, the kind a store posts. Read it as a list of the four jobs from lesson one: think, remember for now, remember for good, connect.',
        board: {
          title: 'A laptop spec sheet',
          lines: [
            'Processor: 10-core, up to 4.6 GHz',
            'Memory: 16 GB RAM',
            'Storage: 512 GB NVMe SSD',
            'Ports: 2 × USB-C, 1 × HDMI, headphone jack · Wi-Fi 6E',
            'Screen: 14 inch, 1920 × 1080 · Weight: 1.4 kg',
          ],
        },
      },
      { say: 'Processor first. Cores matter when many things run at once. For email, documents and video calls, any modern mid-range chip is plenty.' },
      { say: 'Memory is where people get burned. Browsers with many tabs, a video call and a spreadsheet at once eat RAM quickly.' },
      {
        say: 'Rules of thumb as of today: 8 GB is the bare minimum for office work, 16 GB is comfortable, and heavy video or design work wants more.',
        board: {
          title: 'Rules of thumb for most people',
          lines: [
            'RAM: 8 GB bare minimum, 16 GB comfortable',
            'Storage: SSD always; 256 GB small, 512 GB comfortable',
            'Ports: count what the user plugs in; a dock fills gaps',
            'Warranty: at least one year, and know who repairs it',
          ],
        },
      },
      { say: 'Check the soldered question. On many thin laptops the RAM is fixed to the board. You cannot add more later, so buy enough on day one.' },
      {
        check: {
          ask: 'A user keeps 30 browser tabs open and a video call running. The laptop has 8 GB of RAM soldered on. What do you advise?',
          replies: [
            'Buy a laptop with at least 16 GB, since RAM cannot be added later',
            'Add a faster hard drive',
            'Ignore RAM; the processor decides it all',
          ],
          right: 0,
          why: 'Heavy multitasking fills RAM. Soldered RAM cannot be upgraded, so the safe answer is more RAM in the first purchase.',
        },
      },
      { say: 'Now storage. People guess, and guess low. Do the sum instead: add what they have today, then leave room to grow.' },
      { say: 'A drive that is more than about 75 percent full slows down and has no space for updates. So size the drive so everything fits in three quarters of it.' },
      {
        solve: {
          title: 'How big a drive?',
          prompt: 'A user has 12,000 photos at 5 MB each, 25 GB of music, and 65 GB of system and apps. She wants the drive no more than 75% full. Minimum size in GB? (1 GB = 1,000 MB)',
          answer: 200,
          unit: 'GB',
          hints: [
            'Photos first: 12,000 × 5 MB = 60,000 MB. Turn that into GB.',
            'Total used is 60 + 25 + 65 GB. For 75% full, divide the total by 0.75.',
          ],
          solution: 'Photos: 12,000 × 5 = 60,000 MB = 60 GB. Used: 60 + 25 + 65 = 150 GB. Drive size = 150 ÷ 0.75 = 200 GB. Shops sell 256 GB, so that is the smallest fit.',
          after: 'And you buy the next standard size up: 256 GB. Better yet, 512, since photos only grow.',
        },
      },
      {
        say: 'Price next. A cheap machine that dies in two years is not cheap. Divide the price by the years you expect to use it.',
        board: {
          title: 'Cost per year',
          lines: [
            'Cost per year = price ÷ years of use',
            'Add the extras: warranty, dock, case',
            'Cheaper per year usually means better value',
            'Not always: do not buy power you will not use',
          ],
        },
      },
      {
        solve: {
          title: 'Which laptop is cheaper?',
          prompt: 'Laptop A costs $700 and should last 4 years. Laptop B costs $450 and should last 2 years. How many dollars a year cheaper is A?',
          answer: 50,
          unit: 'dollars a year',
          hints: [
            'A per year: $700 ÷ 4. B per year: $450 ÷ 2.',
            'A is $175 a year and B is $225. Subtract.',
          ],
          solution: 'A: 700 ÷ 4 = $175 a year. B: 450 ÷ 2 = $225 a year. The difference is 225 − 175 = $50 a year in favor of A.',
          after: 'Lifespan is a guess, so say so when you advise. But the habit of dividing by years beats staring at the sticker.',
        },
      },
      { say: 'Last check before you recommend: does it fit the job? One port is a headache for someone with a mouse, a monitor and a printer.' },
      {
        check: {
          ask: 'A user plugs in a monitor over HDMI, a USB mouse, and a USB drive. A laptop has two USB-C ports and no HDMI. What do you suggest?',
          replies: [
            'Nothing; it will work as it is',
            'Add a USB-C dock or adapter that gives HDMI and USB-A',
            'Choose a laptop with a bigger screen',
          ],
          right: 1,
          why: 'Count the devices. A dock or adapter turns a USB-C port into HDMI and USB-A ports, which solves it for a few dollars.',
        },
      },
      { say: 'Last rule: write your advice down in three lines: what to buy, why, and the cost per year. Advice on paper is easy to check later.' },
      {
        note: {
          prompt: 'Write the three-line recommendation you would give a student who writes papers and watches video.',
          example: 'Buy a 16 GB laptop with a 512 GB SSD. It will not slow down with many tabs, and photos fit. About $700 over four years.',
        },
      },
      { pause: PAUSE },
      { say: 'Specs are only words. Your job is to turn them into a good choice for one real person.' },
    ],
    recap: [
      'Start from the person: what they do, what they plug in, how long it must last, and their budget.',
      'RAM is the spec people regret most. 16 GB is comfortable, and soldered RAM cannot be added later.',
      'Size storage by adding what they have and dividing by 0.75, then round up to the next standard size.',
      'Compare machines by cost per year of use, and write your advice down in a few lines.',
    ],
    words: [
      { term: 'spec sheet', means: 'the list of a machine’s parts and ports, as sellers post it' },
      { term: 'soldered RAM', means: 'memory fixed to the board that can never be upgraded' },
      { term: 'dock', means: 'a box or cable that adds ports to a laptop' },
      { term: 'cost per year', means: 'price divided by the years you expect to use something' },
      { term: 'headroom', means: 'spare room beyond what is needed today' },
    ],
    homework: {
      deed: 'Size a machine for a real person and write the advice',
      how: '1. Pick a real person (yourself, a family member or a friend) who might need a computer soon. 2. Ask them three questions: what they do, what they plug in, and their budget. 3. Find two real laptops online that fit. 4. Work out the storage they need and the cost per year of each. 5. Write a short recommendation of three lines and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'it101-6',
    title: 'Folders, Paths and the Command Line',
    minutes: 14,
    goals: [
      'Move around folders and files with a few command-line commands',
      'Read a path and tell where it leads, absolute or relative',
      'Avoid the commands that cannot be undone',
    ],
    steps: [
      {
        say: 'You learned paths in lesson two. Now you will use them the way every IT person does: from the command line, where one line does what ten clicks would.',
        board: {
          title: 'IT 101 · Lesson 6: The Command Line',
          lines: [
            'A terminal is a text window for giving orders',
            'Where am I? What is here? Go there.',
            'Absolute paths and relative paths',
            'The commands you cannot undo',
          ],
        },
      },
      { say: 'Why bother? Speed, and repeating. Dev renames a hundred files with one line. And a server often has no mouse at all.' },
      { say: 'Open Terminal on a Mac or Linux machine, or PowerShell on Windows. You will see a prompt, a line waiting for your command.' },
      { say: 'Three questions answer most of it. Where am I? What is here? How do I go somewhere else?' },
      {
        say: 'Here are the commands for those, side by side. Many are the same on every system, and PowerShell even accepts the short ones.',
        board: {
          title: 'Where am I? What is here? Go there.',
          lines: [
            'Where am I:   pwd   (PowerShell: Get-Location)',
            'What is here: ls    (PowerShell: dir or Get-ChildItem)',
            'Go there:     cd Documents',
            'Up one level: cd ..',
            'Home folder:  cd ~   (Mac and Linux)',
          ],
        },
      },
      {
        say: 'An absolute path starts at the very top of the tree: /home/ana/work, or C:\\Users\\Ana. It means the same wherever you stand.',
      },
      { say: 'A relative path starts from where you are now. From /home/ana, the path work means /home/ana/work. Two dots mean one folder up.' },
      {
        solve: {
          title: 'Where do I end up?',
          prompt: 'You are in /home/ana/work and type `cd ../photos`. What is your new location? Type the full path.',
          answer: '/home/ana/photos',
          hints: [
            'Two dots mean go up one folder. Up from /home/ana/work is /home/ana.',
            'From /home/ana, now go into photos.',
          ],
          solution: 'The two dots take you from /home/ana/work up to /home/ana. Then photos goes down into /home/ana/photos.',
          after: 'Reading a path like a map is most of the skill. Say it out loud if you must.',
        },
      },
      { say: 'Two helpers will save your fingers. Press Tab to finish a name for you. Press the up arrow to bring back your last command.' },
      { say: 'Names with spaces need quotes: cd "My Documents". Without them the system thinks "My" and "Documents" are two separate things.' },
      {
        check: {
          ask: 'A folder is called Tax Papers 2024. Which command goes into it?',
          replies: ['cd Tax Papers 2024', 'cd "Tax Papers 2024"', 'cd Tax-Papers-2024'],
          right: 1,
          why: 'Quotes keep the words together as one name. Without them the shell sees three separate words and fails.',
        },
      },
      {
        say: 'Now copy, move and make. On Mac and Linux they are cp, mv and mkdir. In PowerShell the full names are Copy-Item and Move-Item, and mkdir works too.',
        board: {
          title: 'Copy, move, make',
          lines: [
            'mkdir backup        make a folder',
            'cp report.docx backup/       copy a file in',
            'mv report.docx archive/      move it (cut and paste)',
            'mv old.txt new.txt           renaming is a move',
            'PowerShell: Copy-Item, Move-Item',
          ],
        },
      },
      {
        say: 'Now the danger. rm on Mac and Linux, and Remove-Item in PowerShell, delete for good. There is no trash can on the command line.',
        board: {
          title: 'No undo here',
          lines: [
            'rm file.txt (Remove-Item): gone, no trash can',
            'A wildcard such as * means every file that matches',
            'Check with ls first, then delete',
            'Copy first, delete later',
          ],
        },
      },
      { say: 'Habit from my hospital years: list first, then act. Run ls, look at exactly what would match, and only then use the dangerous command.' },
      {
        lab: {
          title: 'Move around a test machine',
          at: 1,
          intro: 'Come to the slate-racks. Dev has a blank test machine and a terminal. Nothing here matters, so you can break things safely.',
          steps: [
            {
              do: 'Type pwd and press Enter',
              see: 'The terminal prints /home/student. That is your home folder, and the top of your own space on this machine.',
            },
            {
              do: 'Type ls to list the home folder',
              see: 'You see three folders: Documents, Downloads and Pictures, and a file called notes.txt.',
            },
            {
              do: 'Go into Documents and ask where you are',
              ask: 'After cd Documents, what does pwd print?',
              replies: ['/home/student', '/home/student/Documents', '/Documents'],
              right: 1,
              why: 'cd Documents is a relative path, so it goes down into Documents from where you stood. pwd prints the full absolute path.',
            },
            {
              do: 'Type cp ../notes.txt . and then ls',
              see: 'A copy of notes.txt now sits in Documents too. The two dots reached up to the home folder, and the single dot means "here."',
            },
            {
              do: 'Try to delete every text file at once',
              ask: 'You type rm *.txt. What happens to the files that end in .txt in this folder?',
              replies: ['They go to the trash', 'They are deleted for good', 'Nothing; it only asks'],
              right: 1,
              why: 'The star means every match, and rm does not use a trash can. Always run ls first to see what the star would catch.',
            },
          ],
          record: 'In your own words: what is the difference between an absolute and a relative path?',
          after: 'That is how Dev moves around every server. Slow and careful at first, then fast.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why list a folder with ls before you delete with a wildcard?',
          look: ['wildcard', 'every', 'match', 'trash'],
          model: 'A wildcard matches every file that fits, and the command line has no trash can. Listing first shows exactly what the pattern would catch, so I do not delete something I needed.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'You are in /home/ana/work and want to reach /home/ana/notes.txt. Which relative path gets to it?',
          replies: ['../notes.txt', 'notes.txt', '/work/notes.txt'],
          right: 0,
          why: 'The file sits one folder up, in /home/ana. Two dots go up one level, so ../notes.txt. Plain notes.txt would look inside work.',
        },
      },
      { say: 'Where am I, what is here, go there. Learn those and the terminal stops being scary.' },
    ],
    recap: [
      'Three questions open the terminal: where am I (pwd), what is here (ls), go there (cd).',
      'An absolute path starts at the top of the tree. A relative path starts where you stand, and two dots mean up one folder.',
      'Quote any name with a space in it, and use Tab to finish names and the up arrow to repeat commands.',
      'rm and Remove-Item delete for good. List first, copy first, and delete last.',
    ],
    words: [
      { term: 'terminal', means: 'a text window where you type commands to the computer' },
      { term: 'prompt', means: 'the line that waits for your command' },
      { term: 'absolute path', means: 'a full address starting at the top of the file tree' },
      { term: 'relative path', means: 'an address that starts from the folder you are in now' },
      { term: 'wildcard', means: 'a symbol such as * that matches many file names at once' },
    ],
    homework: {
      deed: 'Make a practice folder and move files with the command line',
      how: '1. Open Terminal (Mac or Linux) or PowerShell (Windows). 2. Type pwd (or Get-Location) and write down where you are. 3. Make a folder called practice with mkdir. 4. Make two small text files in it with a text editor. 5. Copy one into a new folder called backup, rename the other with mv, and run ls to check. 6. Take a screenshot or copy the commands into a note as proof. Do not use rm.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'it101-7',
    title: 'Safe Software: Vet, Install, Update and Undo',
    minutes: 13,
    goals: [
      'Vet a download before running it, from its address to its checksum',
      'Install software and update many machines with a plan to undo it',
      'Plan an update window and work out how long it takes',
    ],
    steps: [
      {
        say: 'Lesson three told you where software should come from. Today you practice it, because the help desk sees the same mistakes every week.',
        board: {
          title: 'IT 101 · Lesson 7: Safe Software',
          lines: [
            'Vetting a download',
            'Installing without the extras',
            'Updating many machines with a plan',
            'Undoing a change that went wrong',
          ],
        },
      },
      { say: 'Marisol told me about her worst week. One user installed a free PDF tool from a search result. It came with a search-bar takeover and three popups.' },
      { say: 'Step one is the address. Real vendors use their own domain. Search results can show ads that look official and are not.' },
      {
        say: 'Stop at the first single slash. The last two names before it, such as microsoft.com, show the real owner. Anything left of them is decoration.',
        board: {
          title: 'Whose site is this?',
          lines: [
            'support.microsoft.com  → owner: microsoft.com',
            'microsoft.com.fix-pc.example → owner: fix-pc.example',
            'Look just before the first single slash',
            'Typed it yourself or used a bookmark? Safer than a link',
          ],
        },
      },
      {
        check: {
          ask: 'Which address belongs to Microsoft?',
          replies: [
            'microsoft.update-center.example',
            'support.microsoft.com',
            'microsoft-support.fixmypc.example',
          ],
          right: 1,
          why: 'The owner is the part right before the first single slash. Only support.microsoft.com ends in microsoft.com. The others end in domains someone else owns.',
        },
      },
      { say: 'Step two for important downloads: the checksum. A checksum is a fingerprint of a file. If one byte differs, the fingerprint is completely different.' },
      {
        say: 'Vendors often post the fingerprint beside the download. You compute your own and compare. If they match, the file arrived whole and unaltered.',
        board: {
          title: 'Checking a fingerprint (SHA-256)',
          lines: [
            'Windows PowerShell: Get-FileHash setup.exe',
            'Mac or Linux: shasum -a 256 setup.exe',
            'Compare to the one on the vendor’s page',
            'One letter off? Do not run it. Download again.',
          ],
        },
      },
      { say: 'Step three, the install itself. Slow down at every screen. Choose "custom" or "advanced" if offered, and uncheck bundled extras.' },
      { say: 'Before a big change, make a restore point or a backup. On Windows, System Restore can roll back the system. On a Mac, Time Machine can.' },
      {
        check: {
          ask: 'You are about to install an unfamiliar driver on a work PC. What should you do first?',
          replies: [
            'Disable the antivirus so it installs quickly',
            'Make a restore point or backup so you can roll back',
            'Install it on three machines at once',
          ],
          right: 1,
          why: 'A restore point gives you a way back if the driver breaks something. Disabling security software and rushing both raise the risk.',
        },
      },
      { say: 'Updating one home computer is easy. In an office of thirty it needs a plan, because a bad update can stop everyone from working at once.' },
      {
        say: 'Professionals roll out in waves. First one test machine, then a small group, then everyone. If trouble appears, they stop at the small group.',
        board: {
          title: 'A safe rollout',
          lines: [
            'Wave 1: one test machine, watch a day',
            'Wave 2: a few volunteers',
            'Wave 3: everyone else, after hours if possible',
            'Always: a backup and a way to roll back first',
          ],
        },
      },
      {
        solve: {
          title: 'How long is the update window?',
          prompt: 'An office has 30 laptops. Each update takes 12 minutes. Your tool can update 3 laptops at once. How many minutes will the whole job take?',
          answer: 120,
          unit: 'minutes',
          hints: [
            'Three at a time means 30 ÷ 3 rounds. How many rounds?',
            'Ten rounds, each 12 minutes. Multiply.',
          ],
          solution: '30 laptops ÷ 3 at a time = 10 rounds. 10 rounds × 12 minutes = 120 minutes, which is two hours.',
          after: 'Add a margin for the ones that fail. Two hours of work needs a three-hour window.',
        },
      },
      { say: 'Uninstalling matters too. Programs nobody uses are attack surface and clutter. Remove them from Settings, not by deleting folders.' },
      { say: 'And when an update breaks something, the order is: note the symptoms, stop the rollout, roll back the one machine, and tell the vendor and the users.' },
      {
        note: {
          prompt: 'Write your own three-step rule for installing any new program, in your own words.',
          example: 'Check the address, check the fingerprint if there is one, and back up before I install. Uncheck extras.',
        },
      },
      { pause: PAUSE },
      { say: 'Careful and boring wins in IT. A calm checklist beats a clever shortcut every time.' },
    ],
    recap: [
      'Read an address from the right: the name before the first single slash is the real owner of the site.',
      'For important downloads, compare the file’s SHA-256 checksum with the vendor’s. A single difference means do not run it.',
      'Make a restore point or backup before a change, and roll out updates in waves: one machine, a few, then everyone.',
      'Plan the window: machines ÷ machines at once × minutes each, plus a margin for failures.',
    ],
    words: [
      { term: 'checksum', means: 'a fingerprint of a file used to prove it arrived unchanged' },
      { term: 'restore point', means: 'a saved snapshot of system settings you can roll back to' },
      { term: 'rollout', means: 'sending a change out to many machines' },
      { term: 'domain', means: 'the name of a website’s owner, such as microsoft.com' },
      { term: 'bundled software', means: 'extra programs hidden in an installer' },
    ],
    homework: {
      deed: 'Vet a real download and check its checksum or source',
      how: '1. Pick a free program you actually want from its maker’s own website. 2. Write down the exact web address and the real owner’s domain. 3. If the page lists a SHA-256 checksum, download the file and compute yours with Get-FileHash (Windows) or shasum -a 256 (Mac or Linux), then compare. 4. If there is no checksum, note that. 5. Make a restore point or backup before installing. 6. Write three lines of what you checked.',
      link: 'https://support.microsoft.com/windows',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'it101-8',
    title: 'Troubleshooting Drills: Slow, Dead and Offline',
    minutes: 14,
    goals: [
      'Work the six steps on three very common problems',
      'Use quick tests that split a problem in half',
      'Write the result so the next person can reuse it',
    ],
    steps: [
      {
        say: 'You know the six steps. Practice makes them automatic. Today three cases that make up half of all help desk calls: slow, dead and offline.',
        board: {
          title: 'IT 101 · Lesson 8: Three Drills',
          lines: [
            'The slow machine',
            'The machine that will not power on',
            'The machine with no internet',
            'Split the problem in half',
          ],
        },
      },
      { say: 'The best troubleshooters do not guess. They cut the problem in half with a quick test, then cut it again. Three or four tests find most faults.' },
      {
        say: 'Case one: slow. Ask when it started and what changed. Then look at the resources, because a slow machine is always short of one of them.',
        board: {
          title: 'Slow? Check these four',
          lines: [
            'CPU high? Something is working hard (Task Manager)',
            'RAM almost full? Too many programs open',
            'Disk at 100% or nearly full? Storage is the choke point',
            'Startup list long? Many programs start with the machine',
          ],
        },
      },
      { say: 'Open Task Manager with Ctrl+Shift+Esc on Windows, or Activity Monitor on a Mac. Sort by the column that is high and see who is eating it.' },
      { say: 'Do not trust a number without a question. High CPU for one minute after a boot is normal. High CPU for an hour with nothing open is a clue.' },
      {
        check: {
          ask: 'Task Manager shows memory at 94 percent and disk at 3 percent, with 40 browser tabs open. What is the likely cause?',
          replies: [
            'The hard drive is failing',
            'RAM is full, so close tabs or add memory',
            'The power supply is weak',
          ],
          right: 1,
          why: 'Memory is nearly full and the disk is idle. The tabs are using the RAM. Closing them helps; more RAM fixes it for good.',
        },
      },
      {
        say: 'Case two: it will not power on. Start at the wall and work inward, because the cheapest causes sit at the outside.',
        board: {
          title: 'Dead machine: outside in',
          lines: [
            '1. Is the outlet live? Try a lamp',
            '2. Is the power cable seated at both ends?',
            '3. Try a known-good cable or charger',
            '4. Laptop: reseat a removable battery; hold power 15 s',
            '5. Any lights or fan noise? Tell the next person',
          ],
        },
      },
      { say: 'Never open a power supply, and never open a laptop battery. They hold energy that can hurt you. If it is not the cable, escalate.' },
      { say: 'Write what you tried. "Checked outlet with a lamp, swapped cable, still dead" tells the next person exactly where to start.' },
      {
        say: 'Case three: no internet. The first split is huge: is it this device, or the whole network? Check another device on the same Wi-Fi.',
        board: {
          title: 'No internet: split it',
          lines: [
            'Other devices work? Then it is this device',
            'Nothing works? It is the router, modem or the provider',
            'Check airplane mode and the Wi-Fi switch first',
            'Restart order: modem, wait, then router, wait',
          ],
        },
      },
      { say: 'IT 102 covers networks in depth. For now, remember the split: one device or all devices. It halves the problem at once.' },
      {
        lab: {
          title: 'The sluggish slate',
          at: 0,
          intro: 'Come to the demonstration table. A slate here has been getting slower for weeks. Your task is to find out why, one test at a time.',
          steps: [
            {
              do: 'Ask the owner what changed',
              see: 'She says it slowed down about two weeks ago, after she installed a free photo tool and a coupon browser add-on.',
            },
            {
              do: 'Open Task Manager and sort by memory',
              ask: 'Memory shows 91% used, and the top item is the browser using 3.8 GB. What does it suggest?',
              replies: [
                'Too many tabs and add-ons use the RAM',
                'The processor is broken',
                'The drive is empty',
              ],
              right: 0,
              why: 'The browser is the biggest user and RAM is nearly full, so tabs and add-ons are the first suspects.',
            },
            {
              do: 'Open the startup list',
              see: 'Eleven programs start with the machine. Three are tools she never uses, including the photo tool.',
            },
            {
              do: 'Disable the three and remove the coupon add-on, then reboot',
              see: 'The machine starts in half the time, and memory sits at 58% right after the boot.',
            },
            {
              do: 'Verify with the owner',
              ask: 'What is the right last step?',
              replies: [
                'Walk away; it looks fine',
                'Have her use it as she normally would, then write the fix in the ticket',
                'Reinstall Windows',
              ],
              right: 1,
              why: 'Verify with real use, then document the cause and fix. A reinstall would be far more work than the problem needed.',
            },
          ],
          record: 'In your own words: which tests found the cause of the slowness, and why those?',
          after: 'Good drill. You asked what changed, split the problem with data, and changed one thing at a time.',
        },
      },
      {
        check: {
          ask: 'A user says her laptop is dead. The charger light on the wall brick is off, and a lamp in the same outlet also does not work. What next?',
          replies: [
            'Replace the laptop battery',
            'Check the breaker or try a different outlet',
            'Reinstall the operating system',
          ],
          right: 1,
          why: 'If a lamp is also dead, the outlet has no power. The problem is outside the laptop. Try another outlet or the breaker first.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does it mean to split a problem in half, and why does it find faults fast?',
          look: ['half', 'test', 'rule out', 'cause'],
          model: 'A quick test that rules out half the possible causes, such as whether other devices have internet. Each split removes half the places to look, so a few tests are enough.',
        },
      },
      { pause: PAUSE },
      { say: 'Notice what you did not do. You did not reinstall anything, and you did not change five things at once. Small, testable steps.' },
      { say: 'Three drills, one method. Ask what changed, split the problem, change one thing, verify, and write it down.' },
    ],
    recap: [
      'A slow machine is short of CPU, RAM or disk, or has too much starting up. Task Manager shows which.',
      'For a dead machine, start at the wall and work inward: outlet, cable, charger, battery. Never open a power supply.',
      'For no internet, the first split is one device or every device on the network.',
      'Split the problem with quick tests, change one thing, verify with real use and write the fix in the ticket.',
    ],
    words: [
      { term: 'Task Manager', means: 'the Windows tool that shows what is using the processor, memory and disk' },
      { term: 'startup program', means: 'a program that launches whenever the machine starts' },
      { term: 'known-good', means: 'proven to work, so safe to swap in as a test' },
      { term: 'split the problem', means: 'a quick test that rules out half the possible causes' },
    ],
    homework: {
      deed: 'Find out why a real machine is slow and fix one thing',
      how: '1. Choose a computer that feels slow (yours or a family member’s, with permission). 2. Ask when it started and what changed. 3. Open Task Manager or Activity Monitor and note CPU, memory and disk. 4. Open the startup list and disable one program you are sure you do not need, and write down its name so you can turn it back on. 5. Restart and check the same numbers again. 6. Write a short ticket: problem, cause, fix and result.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'it101-9',
    title: 'The Help Desk Ticket: From First Call to Closed',
    minutes: 14,
    goals: [
      'Take a support call and fill in a ticket others can act on',
      'Set a priority from impact and urgency',
      'Close a ticket with a clear message to the user',
    ],
    steps: [
      {
        say: 'Unit two made you sure of the skills. Now the job. Most people paid in IT start at a help desk, and a help desk runs on tickets.',
        board: {
          title: 'IT 101 · Lesson 9: The Help Desk Ticket',
          lines: [
            'Call in, ticket opened',
            'Questions that find the facts',
            'Priority: impact and urgency',
            'Fix, verify, close and tell the user',
          ],
        },
      },
      { say: 'A ticket is a record in a tracking tool, such as Jira Service Management, ServiceNow or Freshservice. Same ideas in all of them.' },
      { say: 'Marisol is at the counter now, with a call. Priya in accounting says she cannot print the month-end invoices, and they are due to a client at three.' },
      {
        say: 'Marisol opens a ticket before she does anything else. A good one has the same fields every time, so anyone can pick it up cold.',
        board: {
          title: 'What a ticket holds',
          lines: [
            'Who: name, contact, device or asset tag',
            'What: the symptom, in the user’s words',
            'When: when it started, and what changed',
            'Tried: what has already been tried',
            'Priority, status and, at the end, the fix',
          ],
        },
      },
      { say: 'Her first questions are always the same. What exactly happens? Since when? What changed? Does it happen to anyone else? Can you show me the message?' },
      { say: 'Priya says it began this morning after a Windows update. Her coworker prints fine. So suspect her machine or her queue, not the printer.' },
      {
        say: 'Now priority. Do not guess by who shouts loudest. Two things set it: impact, how many people and how much work, and urgency, how soon it matters.',
        board: {
          title: 'Priority = impact × urgency',
          lines: [
            'P1: many people stopped, or the business cannot work',
            'P2: one person stopped, or a team slowed; a deadline raises it',
            'P3: annoying but working around it',
            'P4: a request or nice-to-have',
          ],
        },
      },
      {
        check: {
          ask: 'The whole office cannot reach email, and it is 9 AM Monday. Which priority?',
          replies: ['P4: a request', 'P1: many people stopped', 'P3: annoying'],
          right: 1,
          why: 'Many people are stopped and it is urgent. That is the top priority. Priorities describe impact and urgency, not who is asking.',
        },
      },
      { say: 'Priya has a deadline, but only she is stopped. That is P2. Many desks promise a first reply within an hour for P2. Your team sets the targets.' },
      { say: 'Marisol asks permission before taking control of Priya’s screen. Remote access always needs a yes, and she says out loud what she is about to do.' },
      {
        lab: {
          title: 'Work the ticket',
          at: 2,
          intro: 'Come to the help desk counter. Marisol has Priya’s ticket open on the screen. Let’s take it through to a fix.',
          steps: [
            {
              do: 'Check the print queue on Priya’s PC',
              see: 'One job from this morning sits at the top marked "Error." Behind it, eleven invoices are waiting and none will print.',
            },
            {
              do: 'Decide the likely cause',
              ask: 'One stuck job at the front and the rest waiting. What is the best theory?',
              replies: [
                'The printer is broken',
                'A stuck job is blocking the queue behind it',
                'Priya’s password has expired',
              ],
              right: 1,
              why: 'A single job in error at the front blocks everything behind it. The printer works for her coworker, so the fault sits in her queue.',
            },
            {
              do: 'Cancel the stuck job and restart the print service',
              see: 'The queue empties. You print a test page. It comes out, and then the eleven invoices follow.',
            },
            {
              do: 'Ask Priya to check the invoices',
              ask: 'What is the right next step before closing?',
              replies: [
                'Close it now',
                'Confirm with Priya that all invoices printed correctly',
                'Reinstall her printer driver anyway',
              ],
              right: 1,
              why: 'Verify with the user before closing. The user is the one who knows whether the real problem is gone.',
            },
            {
              do: 'Write the resolution in the ticket',
              see: 'Cause: stuck job in the print queue after this morning’s update. Fix: cleared the queue, restarted the print service, test page printed. Time: 15 minutes.',
            },
          ],
          record: 'In your own words: why did Marisol compare Priya’s printing with her coworker’s first?',
          after: 'Clean work. The ticket now helps whoever sees a stuck queue next time.',
        },
      },
      { say: 'Now tell Priya. A closing message is part of the job, and it is the one thing the user actually reads. Short, kind and clear.' },
      {
        say: 'Say what was wrong, what you did, what to do if it happens again, and thank them. Skip the jargon and never blame them.',
        board: {
          title: 'A closing message',
          lines: [
            '1. It works now (the good news first)',
            '2. What was wrong, in plain words',
            '3. What you did',
            '4. What to do if it returns (call, ticket number)',
          ],
        },
      },
      {
        code: {
          title: 'Close the ticket with a message',
          kind: 'write',
          prompt: 'Write the closing message to Priya, in 40 to 110 words. Say the invoices should print now, what the cause was (a stuck job in the print queue), what to do if it returns, and thank her.',
          starter: 'Fixed it. Try again.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names the cause (the print queue)', uses: 'queue', flags: 'i' },
            { name: 'Says what to do if it happens again', uses: 'if (it|this|that)', flags: 'i' },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: 'Does not blame her', lacks: 'your fault|user error|you should have', flags: 'i' },
          ],
          hints: [
            'Start with the good news: your invoices should print now.',
            'Then say, in plain words, that a stuck job in the print queue was blocking the rest, and what you did to clear it.',
            'End with what to do if it returns, such as calling the help desk with the ticket number, and a thank you.',
          ],
          solution: 'Hi Priya, your invoices should print now. A stuck job in the print queue was blocking everything behind it. I cleared the queue, restarted the print service and printed a test page to check. If it happens again, call the help desk and mention ticket 4821, and we will fix it quickly. Thank you for your patience this morning.',
          review: 'The professor looks for the good news first, a plain-words cause, what was done, what to do next time, and a kind close with no blame.',
          after: 'That is a message a user will remember kindly, and it protects you if the problem returns.',
        },
      },
      {
        check: {
          ask: 'You fixed a problem but the user has gone to lunch. What should the ticket say?',
          replies: [
            'Closed. Fixed.',
            'The cause, the fix and what you verified, so anyone can follow up',
            'Nothing; it is solved',
          ],
          right: 1,
          why: 'A fix written down can be reused. Without the cause and the fix, the next person starts over and learns nothing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a ticket be written so that someone else could pick it up cold?',
          look: ['someone else', 'shift', 'again', 'history'],
          model: 'People change shifts and the same problem comes back. If the ticket holds who, what, when, what was tried and the fix, anyone can continue or reuse it without asking the user again.',
        },
      },
      { pause: PAUSE },
      { say: 'Ask, record, prioritize, fix, verify, tell. That is the whole help desk day, over and over, and doing it well is a career.' },
    ],
    recap: [
      'A ticket records who, what, when, what changed, what was tried, the priority and finally the fix.',
      'Priority comes from impact and urgency together, never from who asks loudest.',
      'Get permission before remote access, and verify the fix with the user before you close.',
      'A closing message says it works, what was wrong, what you did and what to do next time, and never blames the user.',
    ],
    words: [
      { term: 'ticket', means: 'the written record of one support request from start to finish' },
      { term: 'priority', means: 'how soon a ticket must be handled, from impact and urgency' },
      { term: 'impact', means: 'how many people and how much work a problem stops' },
      { term: 'urgency', means: 'how soon the problem must be fixed' },
      { term: 'escalate', means: 'hand a ticket to someone with more skill or authority' },
    ],
    homework: {
      deed: 'Log a real support request as a ticket, then close it',
      how: '1. Think of a real tech problem a friend or family member has right now. 2. In a document or spreadsheet, make a ticket with who, what, when, what changed and what has been tried. 3. Set a priority from impact and urgency. 4. Work it using the six steps. 5. Write the resolution and a short closing message to the person. 6. Keep the ticket.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'it101-10',
    title: 'Setting Up a New Employee’s Laptop',
    minutes: 14,
    goals: [
      'Follow an onboarding checklist for a new laptop from start to handoff',
      'Say why standard accounts, encryption and multi-factor sign-in matter',
      'Record the device so it can be found and supported later',
    ],
    steps: [
      {
        say: 'Here is a job you will do again and again: a new hire starts Monday and needs a laptop. It sounds simple. Done badly, it causes trouble for years.',
        board: {
          title: 'IT 101 · Lesson 10: New Hire Laptop',
          lines: [
            'A checklist, not memory',
            'Accounts and least privilege',
            'Encryption and sign-in protection',
            'Inventory and handoff',
          ],
        },
      },
      { say: 'The request comes from HR: Marcus Lee starts Monday in accounting. Dev handles the setup. Notice the request names a person and a role.' },
      { say: 'Professionals use a checklist, because the dull steps are exactly the ones we forget. A checklist is how a tired person at 4 PM still does it right.' },
      {
        say: 'Here is the core of a typical setup. Your company will add its own steps, but the shape is the same everywhere.',
        board: {
          title: 'New laptop checklist',
          lines: [
            '1. Update the operating system and the drivers',
            '2. Name the device and give it an asset tag',
            '3. Create Marcus’s account, a standard one',
            '4. Turn on disk encryption, store the recovery key',
            '5. Install the work apps; set up sign-in protection',
          ],
        },
      },
      {
        say: 'Accounts first. Marcus gets a standard user account, not an administrator. An admin can change anything, and so can any malware he clicks.',
        board: {
          title: 'Least privilege',
          lines: [
            'Standard user: daily work, no system changes',
            'Administrator: IT only, for installs and repairs',
            'Needs a program? He asks; a record is kept',
            'Never share one account between people',
          ],
        },
      },
      { say: 'This is least privilege: give people only the access their job needs. If he needs a program installed, he asks the help desk, and a record exists.' },
      {
        check: {
          ask: 'Marcus asks for administrator rights "so I can install things myself." What is the best response?',
          replies: [
            'Give them; it saves the help desk time',
            'Keep him a standard user and offer to install what he needs through a request',
            'Share the admin password with his whole team',
          ],
          right: 1,
          why: 'Least privilege limits the damage from mistakes and malware. Requests also leave a record of what is installed.',
        },
      },
      {
        say: 'Next, encryption. If a laptop is lost, a thief can pull out the drive and read it. Full-disk encryption makes it unreadable without the sign-in.',
        board: {
          title: 'Full-disk encryption',
          lines: [
            'Windows Pro and up: BitLocker (Home: device encryption)',
            'Mac: FileVault',
            'Save the recovery key somewhere else, not on the laptop',
            'A lost laptop is then a loss of hardware, not data',
          ],
        },
      },
      { say: 'The recovery key matters. If Marcus forgets his sign-in after a hardware change, only that key opens the drive. Store it where only IT can reach it.' },
      { say: 'Then sign-in protection. Multi-factor authentication asks for a second proof, such as a code on his phone, besides the password.' },
      { say: 'A stolen password alone then fails. Many break-ins start with a reused password, so turning this on is among the best things you do for anyone.' },
      {
        lab: {
          title: 'Build the new laptop',
          at: 1,
          intro: 'Come to the slate-racks. Dev has the new laptop on the bench with Marcus’s request next to it. Follow the checklist.',
          steps: [
            {
              do: 'Run the updates before anything else',
              see: 'The laptop installs 14 updates and restarts twice. Dev says it takes about 40 minutes, so he starts it first and does paperwork meanwhile.',
            },
            {
              do: 'Create Marcus’s account',
              ask: 'Which type of account does Marcus get?',
              replies: ['Administrator', 'Standard user', 'No account; share the IT one'],
              right: 1,
              why: 'A standard user covers his work and limits damage. Sharing one account also means no record of who did what.',
            },
            {
              do: 'Turn on disk encryption and save the key',
              see: 'The drive begins to encrypt. Dev copies the recovery key into the company’s protected record for this laptop, not into a file on the laptop itself.',
            },
            {
              do: 'Set up two-step sign-in with Marcus’s phone',
              ask: 'Why does Marcus need a code from his phone as well as a password?',
              replies: [
                'A stolen password alone will not be enough to get in',
                'It makes the laptop run faster',
                'It lets IT read his messages',
              ],
              right: 0,
              why: 'The second proof defeats most password theft. It does nothing for speed and does not let IT read anything.',
            },
            {
              do: 'Add it to the inventory',
              see: 'Dev fills in a row: asset tag AC-014, serial number, model, Marcus Lee, purchase date, warranty end, and setup date. A label with AC-014 goes on the lid.',
            },
          ],
          record: 'In your own words: why does the recovery key live somewhere other than on the laptop?',
          after: 'Done in about an hour, and ready for Monday. That quiet reliability is what good IT looks like.',
        },
      },
      { say: 'Handoff matters as much as setup. Sit with Marcus for ten minutes. Show him the sign-in, where files go, and how to call the help desk.' },
      { say: 'Give him a one-page note: what is on the laptop, what is backed up, and who to call. People forget what they were told, but they keep a page.' },
      {
        check: {
          ask: 'Why record an asset tag, serial number and warranty date for every laptop?',
          replies: [
            'So IT can find, support and replace it later',
            'It is only for tax forms',
            'It makes the laptop faster',
          ],
          right: 0,
          why: 'With a record you know who has what, whether it is under warranty, and when to replace it. Without one, you are guessing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we use a checklist for something we do all the time?',
          look: ['forget', 'steps', 'same', 'mistake'],
          model: 'The dull steps are the easiest to forget, especially when tired or rushed. A checklist makes every laptop the same and catches a missed step like encryption before it matters.',
        },
      },
      { pause: PAUSE },
      { say: 'A good setup is invisible: the new person sits down, signs in and works. Everything you did is why nothing went wrong.' },
    ],
    recap: [
      'Use a checklist: update, name and tag, create a standard account, encrypt, protect the sign-in and install the apps.',
      'Least privilege: people get the access their job needs, so mistakes and malware do less damage.',
      'Encrypt the disk and store the recovery key away from the laptop. Turn on a second sign-in step.',
      'Record the device in the inventory and hand over with a short walkthrough and a one-page note.',
    ],
    words: [
      { term: 'onboarding', means: 'getting a new person set up with accounts, equipment and access' },
      { term: 'least privilege', means: 'giving only the access a job needs, and no more' },
      { term: 'BitLocker', means: 'the encryption built into Windows Pro and higher that locks the whole drive' },
      { term: 'FileVault', means: 'the Mac’s built-in full-disk encryption' },
      { term: 'multi-factor authentication', means: 'proving who you are with two things, such as a password and a phone code' },
      { term: 'asset tag', means: 'a number on a label that identifies one company device' },
    ],
    homework: {
      deed: 'Write and test a setup checklist on your own computer',
      how: '1. Write a ten-line setup checklist for a new laptop, covering updates, a standard account, encryption, sign-in protection, backups and a handoff note. 2. Check your own computer against it: is the disk encrypted (BitLocker or FileVault) and could you add a standard account for daily use? (Never demote your only administrator account.) 3. Turn on two-step sign-in for one important account, such as your email. 4. Mark what you found, and fix one gap. Keep the checklist.',
      link: 'https://www.cisa.gov/secure-our-world',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'it101-11',
    title: 'Inventory, Backups and Patching for a Small Office',
    minutes: 13,
    goals: [
      'Keep an inventory spreadsheet that answers real questions',
      'Plan backups to keep several restore points and size the storage',
      'Schedule patching with a way back and tell the office about it',
    ],
    steps: [
      {
        say: 'A small office has no IT department. Often one person, you, keeps eight computers and a file server alive. Three habits do most of the work.',
        board: {
          title: 'IT 101 · Lesson 11: A Small Office',
          lines: [
            'Know what you have: inventory',
            'Be able to get it back: backups',
            'Stay current: patching',
            'Tell people before you change things',
          ],
        },
      },
      { say: 'The case: an accounting office of eight people, eight laptops, one file server and one printer. Their old "IT guy" left no notes. You start today.' },
      { say: 'First job: find out what exists. Walk the office and write down every device. A spreadsheet in Excel or Google Sheets is all you need.' },
      {
        say: 'One row per device. The columns answer the questions you will be asked: whose is this, how old, still in warranty, and is it up to date?',
        board: {
          title: 'The inventory sheet',
          lines: [
            'Asset tag · Device · User · Serial number',
            'Purchase date · Warranty end',
            'OS version · Last patched · Last backup',
            'Notes: what it does, who to call',
          ],
        },
      },
      { say: 'A formula can do the planning. If purchase date is in column D, =EDATE(D2,48) gives the date four years later, a common time to replace a laptop.' },
      { say: 'Sort or filter by that date, and you can tell the owner next year’s budget in minutes. A spreadsheet that answers questions is a real tool.' },
      {
        check: {
          ask: 'The owner asks which laptops fall out of warranty this year. What does your inventory need?',
          replies: [
            'A warranty end date for each device',
            'Only the user’s name',
            'A photo of each laptop',
          ],
          right: 0,
          why: 'A warranty end date lets you filter and answer in a minute. Names and photos are nice but do not answer the question.',
        },
      },
      { say: 'Backups next. The file server holds every client’s files. If it dies, the firm stops. You remember the 3-2-1 rule.' },
      {
        say: 'A smart plan keeps a full backup each week and small changes each day, called incrementals, so the firm can go back to any of several days.',
        board: {
          title: 'A backup plan that restores',
          lines: [
            '3 copies · 2 kinds of storage · 1 off-site',
            'Weekly full backup; daily incrementals',
            'Keep about a month of restore points',
            'Test a restore every quarter, and log it',
          ],
        },
      },
      {
        solve: {
          title: 'How much backup storage?',
          prompt: 'A full backup of the server is 500 GB. You keep 4 weekly fulls and 24 daily incrementals of 20 GB each. How many GB of backup storage do you need?',
          answer: 2480,
          unit: 'GB',
          accept: ['2,480'],
          hints: [
            'Fulls first: 4 × 500 GB.',
            'Then the incrementals: 24 × 20 GB. Add the two totals.',
          ],
          solution: 'Fulls: 4 × 500 = 2,000 GB. Incrementals: 24 × 20 = 480 GB. Total: 2,000 + 480 = 2,480 GB. Round up when you buy, and leave room for growth.',
          after: 'Add a third more for growth. The server will not stay the size it is today.',
        },
      },
      { say: 'A backup nobody has restored is only a hope. Each quarter, pick one file or folder and restore it to a test spot. Write the date in the log.' },
      {
        say: 'Patching now. Microsoft puts out its monthly security updates on the second Tuesday of the month. Many admins call it Patch Tuesday.',
        board: {
          title: 'Patching a small office',
          lines: [
            'Back up first, always',
            'Patch one test machine, then the rest',
            'Pick a quiet time, such as after closing',
            'Write a note: what, when, how to undo it',
          ],
        },
      },
      { say: 'And tell people. A short email, "Updates will install Thursday at 6 PM. Please save your work and leave laptops plugged in," prevents half your calls.' },
      {
        check: {
          ask: 'When is the best moment to restart the office server for updates?',
          replies: [
            'During the busiest hour, to get it over with',
            'After closing, with a backup done and a note sent to staff',
            'Whenever the update finishes downloading',
          ],
          right: 1,
          why: 'Quiet hours, a fresh backup and a heads-up to users keep the surprise and the damage small if something goes wrong.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why test a restore instead of only checking that the backup ran?',
          look: ['restore', 'test', 'works', 'only'],
          model: 'A backup that ran can still be empty or corrupt. Restoring one file proves the backup works and that I know the steps, before I need them in an emergency.',
        },
      },
      { pause: PAUSE },
      { say: 'Inventory, backups, patches, notice. Do those four well and a small office rarely has a bad day.' },
    ],
    recap: [
      'An inventory sheet with purchase date, warranty end, OS version, last patch and last backup answers most questions in a minute.',
      'Keep several restore points: weekly fulls plus daily incrementals, sized by adding them up with room to grow.',
      'Test a restore each quarter. A backup you have never restored is only a hope.',
      'Patch after a backup, on a test machine first, at a quiet hour, and tell people before it happens.',
    ],
    words: [
      { term: 'inventory', means: 'a list of every device, who has it and its dates' },
      { term: 'incremental backup', means: 'a backup of only what changed since the last one' },
      { term: 'full backup', means: 'a copy of everything' },
      { term: 'patch', means: 'a fix for a flaw or bug, delivered as an update' },
      { term: 'warranty', means: 'the maker’s promise to repair or replace for a period' },
      { term: 'change window', means: 'a time set aside for changes, when few people are working' },
    ],
    homework: {
      deed: 'Build an inventory of the devices in your home or club',
      how: '1. Open a spreadsheet in Excel or Google Sheets. 2. Make columns: device, user, purchase date, warranty end, operating system and last backup. 3. Fill one row for every computer, phone and tablet you can reach in your home. Find serial numbers in Settings or on the label, and leave blanks if unknown. 4. Add a column with =EDATE and the purchase date to estimate a replacement date (format that column as a date). 5. Sort by it. Note which device is oldest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'it101-12',
    title: 'Safe Hands: Security, Safety and Ethics at Work',
    minutes: 14,
    goals: [
      'Handle what you can see as a trusted IT person without snooping',
      'Work safely around power, static, weight and old equipment',
      'Report a problem to a manager clearly, with a recommendation',
    ],
    steps: [
      {
        say: 'One more part of the job is why people trust you: how you behave. IT staff can open almost anything. That is power, and it needs rules.',
        board: {
          title: 'IT 101 · Lesson 12: Safe Hands',
          lines: [
            'Trust and privacy: what you see, you keep',
            'Passwords and the people who ask for them',
            'Physical safety and e-waste',
            'Reporting a problem upward',
          ],
        },
      },
      { say: 'At my hospital, a technician could open any record. The rule was strict: you look only at what the ticket needs, and only while you fix it.' },
      {
        say: 'Here is the standard. Whatever you see in a person’s files or email while fixing their machine stays with you. Do not read, share or joke about it.',
        board: {
          title: 'The rules of trust',
          lines: [
            'Access only what the ticket needs',
            'Nothing you see leaves the room',
            'Never ask for a password; reset it instead',
            'Own your mistakes, and report them fast',
          ],
        },
      },
      {
        check: {
          ask: 'While fixing a coworker’s laptop, you notice an email about a surprise party and another about her health. What do you do?',
          replies: [
            'Read the health one to be sure it is not a virus',
            'Finish the fix, keep quiet about everything you saw',
            'Mention the party to her boss',
          ],
          right: 1,
          why: 'You are trusted with access to repair, not to read. What you see stays private, and no part of it is yours to share.',
        },
      },
      { say: 'Passwords. A real IT person never asks a user to say a password over chat or the phone. You reset it so the user chooses a new one nobody else knows.' },
      { say: 'The reverse is a warning sign. Someone phones claiming to be IT and asks for a password or a code. That is a common scam. Real IT does not need it.' },
      { say: 'If a user clicks a bad link, the worst thing is shame, because shame makes people hide it. Thank them for telling you, and act fast to limit it.' },
      {
        check: {
          ask: 'A user calls, upset: she entered her password on a fake login page an hour ago. What is the best first response?',
          replies: [
            'Tell her it is her fault and to be more careful',
            'Thank her, have her change the password now, and check for other signs',
            'Wait to see whether anything happens',
          ],
          right: 1,
          why: 'Speed matters, and people report faster when they are not blamed. Change the password, check sign-ins, and log what happened.',
        },
      },
      {
        say: 'Now the physical side. Most of the dangers in IT are small, but real. Know them before you take a screwdriver to anything.',
        board: {
          title: 'Working safely',
          lines: [
            'Unplug before opening a case; touch bare metal for static',
            'Never open a power supply or a swollen battery',
            'Lift with your legs; a rack server can weigh 25 kg or more',
            'Keep cables out of walkways; tape or route them',
          ],
        },
      },
      { say: 'A swollen laptop battery is a fire risk. If you see one bulging, stop. Power it off, keep it away from anything flammable, and call your supervisor.' },
      {
        say: 'Last, retiring equipment. Old drives hold clients’ data. Wipe or destroy them before a machine leaves, and use an electronics recycler, never the bin.',
        board: {
          title: 'End of life',
          lines: [
            'Back up what is needed, then wipe the drive',
            'The standard guide: NIST SP 800-88 (media sanitization)',
            'Unsure? Remove and destroy the drive',
            'Recycle electronics through a certified recycler',
          ],
        },
      },
      { say: 'Keep a record: which device, which date, how it was wiped, who did it. If anyone ever asks where that laptop went, you can show them.' },
      {
        say: 'In health or finance, the law adds rules. In the U.S. a clinic must protect patient data. If you work there, ask your compliance officer what applies.',
      },
      { say: 'Finally, how to report a problem upward. Managers are busy. Lead with the risk, give the facts, then your recommendation and what you need.' },
      {
        code: {
          title: 'Report a problem to your manager',
          kind: 'write',
          prompt: 'Three laptops in the office have not installed security updates for two months. Write a short message to your manager, 50 to 130 words, in two or three paragraphs: the risk, the facts, and your recommendation.',
          starter: 'Some laptops are behind. Please advise.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Two or three paragraphs', paragraphs: [2, 3] },
            { name: 'Gives the count: three laptops', uses: 'three|\\b3\\b', flags: 'i' },
            { name: 'States the risk', uses: 'risk|exposed|vulnerab|attack', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|propose|plan', flags: 'i' },
          ],
          hints: [
            'Lead with the risk: laptops without updates can be attacked through flaws already fixed.',
            'Then the facts: three laptops, two months, and which users have them.',
            'End with your recommendation, such as patching them after hours on Thursday, and what you need from the manager.',
          ],
          solution: 'I want to flag a risk. Three laptops have not installed security updates for two months, which leaves them open to attacks that the updates already fix.\n\nThe three belong to accounting staff who often delay restarts. All three hold client files, and none has had a problem so far.\n\nI recommend we patch all three this Thursday after 6 PM, with a backup first. I will email the users today. I need your approval to ask them to leave the laptops on and plugged in.',
          review: 'The professor looks for the risk first, plain facts with a count, a clear recommendation, and a specific ask.',
          after: 'That is the shape of every good report: risk, facts, recommendation, ask. A busy manager can act on it in a minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it better to reset a user’s password than to ask them to tell it to you?',
          look: ['secret', 'reset', 'only', 'scam'],
          model: 'A password should be known only by its owner. Resetting lets the user choose a new one nobody else knows, and it keeps me from teaching users to give passwords to callers, which is how scams work.',
        },
      },
      { pause: PAUSE },
      { say: 'Skill gets you hired. Trust keeps you there. Handle every machine as if the owner were standing beside you.' },
    ],
    recap: [
      'Access only what the ticket needs, keep everything you see private, and never ask for a password. Reset it instead.',
      'Do not shame a user who clicked a bad link. Thank them, change the password, check for signs and log it.',
      'Work safely: unplug, discharge static, never open a power supply or a swollen battery, and lift with care.',
      'Wipe or destroy drives before disposal, recycle electronics properly, and report problems with risk, facts, recommendation and ask.',
    ],
    words: [
      { term: 'least access', means: 'looking at only what a task needs and nothing more' },
      { term: 'social engineering', means: 'tricking a person into giving up access or secrets' },
      { term: 'static discharge', means: 'a spark of stored static electricity that can damage parts' },
      { term: 'sanitize', means: 'wipe a drive so its data cannot be recovered' },
      { term: 'e-waste', means: 'discarded electronic equipment that needs special recycling' },
    ],
    homework: {
      deed: 'Write a one-page security and safety checklist and use it',
      how: '1. Write ten short rules for yourself as a helper to family or friends: privacy, passwords, safe handling, disposal. 2. Find one old device or drive at home, with the owner’s permission. 3. Look up your area’s electronics recycling rules. 4. Write down how you would wipe it (a factory reset, or removing the drive) and where it would go. 5. Do not open any power supply or swollen battery. Keep the page.',
      link: 'https://www.cisa.gov/secure-our-world',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'it101-13',
    title: 'Your Project, Step One: Plan the Tech Care Binder',
    minutes: 13,
    goals: [
      'Choose a real project for your own household and set its scope',
      'Say what finished looks like, so you can tell when you are done',
      'Plan four short sittings and the rules for privacy',
    ],
    steps: [
      {
        say: 'Now a project that is yours. Over four lessons you will build a Tech Care Binder for your household, which almost no family has.',
        board: {
          title: 'IT 101 · Lesson 13: Plan the Binder',
          lines: [
            'The project, in one sentence',
            'What goes in the binder',
            'What done looks like',
            'Four sittings and the privacy rules',
          ],
        },
      },
      { say: 'The sentence: inventory your household’s devices, protect them with a tested backup and updates, and write a one-page guide anyone can follow.' },
      { say: 'Why this one? It uses everything from IT 101, and it leaves you something real: a folder you keep, show an employer and use when something breaks.' },
      { say: 'A real project also teaches what a class cannot: the surprises. A device you forgot, a password you cannot recall, a backup that stalls. Welcome them.' },
      {
        say: 'The binder is a folder on your computer, plus one printed page. It has four parts, and each part matches a lesson you have already had.',
        board: {
          title: 'The four parts',
          lines: [
            '1. Inventory: every device, who uses it, key dates',
            '2. Backup: a plan, done, and one restore tested',
            '3. Health: updates on, sign-in protection, a checklist',
            '4. Guide: one page to fix the three common problems',
          ],
        },
      },
      { say: 'Scope is a skill. Pick a size you can finish in four sittings. Start with your own devices and one other person’s, with their permission.' },
      { say: 'Resist adding more. A finished small binder beats an unfinished big one every time. You can grow it later, and that is a good sign.' },
      {
        check: {
          ask: 'Halfway in, you think of adding a home network map, a spreadsheet of subscriptions and a photo archive. What do you do?',
          replies: [
            'Add all three now so it is complete',
            'Write them on a "later" list and finish the plan you made',
            'Drop the backup to make room',
          ],
          right: 1,
          why: 'A finished small project beats an unfinished big one. A later list keeps good ideas without wrecking the scope you set.',
        },
      },
      {
        check: {
          ask: 'You have time for four sittings. Which scope is best for this project?',
          replies: [
            'Every device in your whole extended family',
            'Your own devices plus one household member’s, with permission',
            'A single phone',
          ],
          right: 1,
          why: 'It is big enough to be real and small enough to finish. Touching other people’s devices needs their permission, so keep it to a few.',
        },
      },
      { say: 'Now, what does done look like? Write it before you start. A project with no finish line never ends, or ends because you lost interest.' },
      {
        say: 'A good done-test can be checked by anyone. "Backup works" is vague. "I restored a file from the backup and it opened" is a test you can pass or fail.',
        board: {
          title: 'Done means checkable',
          lines: [
            'Inventory lists every device, with dates and OS',
            'A backup exists and one file was restored from it',
            'Updates are on; two-step sign-in is on for email',
            'Someone else followed the guide and fixed a problem',
          ],
        },
      },
      {
        say: 'Privacy rules, now, before you collect anything. The binder never holds passwords. It notes where they live, in a password manager, not what they are.',
        board: {
          title: 'Rules for the binder',
          lines: [
            'No passwords, ever: note where they are kept',
            'Ask each person before you touch their device',
            'Only your own machines and household’s, with leave',
            'Share the page, not the serial numbers, when you show it',
          ],
        },
      },
      {
        lab: {
          title: 'Interview a user',
          at: 2,
          intro: 'Come to the help desk. Marisol will show how she interviews a user before planning any work. You plan yours the same way.',
          steps: [
            {
              do: 'Ask what the person uses every day',
              see: 'Marisol asks Sam: "Which devices do you use daily? What would hurt most to lose?" Sam says his phone, a laptop with his thesis, and photos on an old tablet.',
            },
            {
              do: 'Pick the first thing to protect',
              ask: 'Sam’s thesis exists only on one laptop. What goes first in the plan?',
              replies: [
                'A new case for the tablet',
                'A backup of the laptop thesis',
                'A faster phone',
              ],
              right: 1,
              why: 'Plan around what would hurt most to lose. A thesis on one laptop is unprotected and hard to replace.',
            },
            {
              do: 'Write down what Sam says he wants',
              see: 'Marisol notes: "Wants to stop losing things. Does not want to learn new software. Has one free afternoon." That shapes the plan.',
            },
            {
              do: 'Estimate the work',
              ask: 'Sam has 3 devices and a free afternoon. Which plan is realistic?',
              replies: [
                'Set up everything perfectly across three days',
                'Inventory all three, back up the laptop, and turn on updates, in one afternoon',
                'Replace all his devices',
              ],
              right: 1,
              why: 'A plan has to fit the time and the person. A small first win, a safe backup, beats a perfect plan that never starts.',
            },
          ],
          record: 'In your own words: why does Marisol ask what would hurt most to lose?',
          after: 'Good. A plan begins with the person’s real needs, not with the tools.',
        },
      },
      {
        say: 'Last, the calendar. Four sittings of about half an hour: plan today, do next, check, then finish. Put each on your calendar now.',
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 50 to 130 words. Say whose devices you will cover, which two or three devices come first, what done will look like, and when your four sittings are.',
          starter: 'I will fix my computers.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says what done means (a test you can check)', uses: 'done|finished|complete', flags: 'i' },
            { name: 'Names the backup and a restore test', uses: 'restore', flags: 'i' },
            { name: 'Gives when the sittings are', uses: 'sitting|session|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|evening|weekend', flags: 'i' },
            { name: 'Mentions permission or privacy', uses: 'permission|private|privacy|passwords', flags: 'i' },
          ],
          hints: [
            'Begin with whose devices and how many, for example mine and my sister’s, three in all.',
            'Then say what done means in a way you can check, such as a file restored from the backup.',
            'Finish with the four sittings and when they are, and a line about permission and keeping passwords out of the binder.',
          ],
          solution: 'I will build a Tech Care Binder for my own laptop and phone and for my brother’s laptop, with his permission. I will start with the laptops because they hold my schoolwork. I will be done when the inventory is complete, a backup exists, and I have restored one file from it. Passwords stay out of the binder. My four sittings are Saturday morning, Sunday evening, next Wednesday and next Saturday.',
          review: 'The professor looks for a clear scope, a done-test that can be checked, the restore test, the schedule, and a note on permission and privacy.',
          after: 'A plan this clear is half the project. Now do not change it unless you have a reason.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you decide what "done" looks like before you start?',
          look: ['finish', 'check', 'scope', 'end'],
          model: 'Without a finish line a project never ends or drifts. If I write a done-test I can check, I know when to stop and I can show it is really finished.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan done. Next time, you do the work, with a plan in your hand and a clear idea of when to stop.' },
    ],
    recap: [
      'The project: inventory your household’s devices, protect them with a tested backup and updates, and write a one-page guide.',
      'Pick a scope you can finish in four sittings, and add other people’s devices only with their permission.',
      'Write a done-test you can check, such as restoring one file from the backup.',
      'The binder never holds passwords. It records where they are kept, and you share the page without serial numbers.',
    ],
    words: [
      { term: 'scope', means: 'how much a project includes, and what it leaves out' },
      { term: 'done-test', means: 'a check that shows whether the project is really finished' },
      { term: 'inventory', means: 'a list of every device with who uses it and its dates' },
      { term: 'password manager', means: 'an app that stores your passwords safely behind one strong password' },
    ],
    homework: {
      deed: 'Plan your Tech Care Binder and set up its folder',
      how: '1. Make a folder called Tech Care Binder on your computer. 2. Write your plan (scope, which devices first, your done-test, privacy rules) in a document inside it. 3. Ask any household member whose device you will touch, and note their yes. 4. Put four sittings of about 30 minutes on your calendar. 5. Make a blank spreadsheet called Inventory with columns: device, user, purchase date, warranty end, operating system, last backup.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'it101-14',
    title: 'Your Project, Step Two: Inventory, Back Up, Restore',
    minutes: 14,
    goals: [
      'Fill in the inventory from the real devices, not from memory',
      'Set up a backup and work out how long the first one takes',
      'Restore one file to prove the backup works',
    ],
    steps: [
      {
        say: 'This is the doing lesson. You have a plan and a folder. Today you inventory the devices, start a backup, and prove it works.',
        board: {
          title: 'IT 101 · Lesson 14: Do the Work',
          lines: [
            'Inventory from the real devices',
            'Choose where the backup goes',
            'Time the first backup',
            'Restore one file, and log it',
          ],
        },
      },
      { say: 'Inventory first, from the devices themselves. Memory is wrong more often than you think, and the real model number is on a label or in Settings.' },
      {
        say: 'On Windows, Settings, then System, then About shows the model, processor, RAM and Windows version. On a Mac, Apple menu, then About This Mac.',
        board: {
          title: 'Finding the facts',
          lines: [
            'Windows: Settings > System > About',
            'Mac: Apple menu > About This Mac',
            'iPhone/iPad: Settings > General > About',
            'Android: Settings > About phone',
            'Serial numbers: there, or on a label under the device',
          ],
        },
      },
      { say: 'Fill every column you can. If you do not know the purchase date, look at an old receipt or email, or write "unknown" and move on.' },
      { say: 'Do not let the inventory become the whole project. Twenty minutes is enough. A good-enough list today beats a perfect one next month.' },
      {
        check: {
          ask: 'You are unsure of your laptop’s RAM. Where do you get the right answer?',
          replies: [
            'Guess from how fast it feels',
            'Settings, System, About, or Task Manager',
            'Ask a friend what he thinks',
          ],
          right: 1,
          why: 'Settings and Task Manager show the exact figure. An inventory is only useful if it is built from facts.',
        },
      },
      { say: 'Now the backup. Choose the 3-2-1 shape you can afford: the laptop, an external drive at home, and a cloud service as the off-site copy.' },
      {
        say: 'On Windows you can use File History or OneDrive backup, and on a Mac, Time Machine. Pick one built-in tool first. Simple beats clever.',
        board: {
          title: 'Choosing the backup',
          lines: [
            'Copy 1: the working files on the laptop',
            'Copy 2: an external drive, backed up automatically',
            'Copy 3: a cloud copy, off-site',
            'Windows: File History · Mac: Time Machine',
          ],
        },
      },
      { say: 'Use an encrypted external drive for private data, and keep it unplugged except for backups if you can. A thief or virus should not reach both.' },
      {
        solve: {
          title: 'Time the first backup',
          prompt: 'Your first backup is 180 GB and the drive writes at about 100 MB per second. How many minutes will it take? (1 GB = 1,000 MB)',
          answer: 30,
          unit: 'minutes',
          hints: [
            'Turn 180 GB into MB: 180 × 1,000.',
            'Divide 180,000 MB by 100 MB per second, then turn the seconds into minutes.',
          ],
          solution: '180 GB = 180,000 MB. At 100 MB a second: 180,000 ÷ 100 = 1,800 seconds. 1,800 ÷ 60 = 30 minutes. Real drives are often slower with many small files.',
          after: 'Start it before dinner and let it run. Later backups copy only what changed, so they take far less.',
        },
      },
      {
        lab: {
          title: 'Restore one file',
          at: 1,
          intro: 'Come to the slate-racks. Dev has a backup running on a test machine. He will show how to prove a backup, by restoring one file.',
          steps: [
            {
              do: 'Create a test file and let the backup run',
              see: 'Dev saves a file called restore-test.txt and waits for the backup to finish. The log says "completed, 1 file added."',
            },
            {
              do: 'Delete the original',
              ask: 'Why delete the original before the restore?',
              replies: [
                'So you can tell the restored file came from the backup',
                'To free up space',
                'Because the backup needs it deleted',
              ],
              right: 0,
              why: 'If the original is still there, you cannot tell whether the restore worked. Removing it makes the test honest.',
            },
            {
              do: 'Restore restore-test.txt from the backup',
              see: 'Dev opens the backup tool, picks the file and the date, and chooses Restore. The file reappears in its folder.',
            },
            {
              do: 'Open the restored file',
              ask: 'The file opens and shows the right words. What do you now know?',
              replies: [
                'The backup works and you know the steps',
                'Every file is safe forever',
                'The disk will never fail',
              ],
              right: 0,
              why: 'One good restore proves the backup works and that you can do it. It does not prove everything, so test again every few months.',
            },
          ],
          record: 'In your own words: why is restoring one file better proof than a green "completed" message?',
          after: 'That is the test that counts. Write the date in your log.',
        },
      },
      {
        say: 'Before the backup runs, run this quick checklist so the first one succeeds. Most failed backups fail for the same few boring reasons.',
        board: {
          title: 'Before the first backup',
          lines: [
            'Free space on the drive at least the size of the data',
            'The drive is plugged in and shows up in the file list',
            'The laptop is on power, and will not sleep',
            'You know where the backup is going',
          ],
        },
      },
      { say: 'Updates and sign-in next. Turn on automatic updates for the operating system and your browser. Then switch on two-step sign-in for your main email.' },
      { say: 'Install a password manager if you do not have one. Make one long, unique password for it and write the recovery information on paper kept at home.' },
      {
        check: {
          ask: 'You finished the backup and it says completed. What is the next step?',
          replies: [
            'Done for good; never look at it again',
            'Restore one file to prove it, and log the date',
            'Delete the originals to save space',
          ],
          right: 1,
          why: 'A completed message is not proof. A restored file is. Log the test so you know when it was last checked.',
        },
      },
      { say: 'Keep a work log: the date, what you did, what you found and what you will do next. It takes a minute and it is exactly what an employer wants to see.' },
      {
        note: {
          prompt: 'Write today’s log entry for your project: the date, what you did, what you found and what is next.',
          example: 'Saturday: inventoried laptop and phone, started backup (about 30 minutes), turned on updates. Next: restore a file and set up two-step sign-in.',
        },
      },
      { pause: PAUSE },
      { say: 'The inventory, the backup and the restore are the heart of the binder. If you have done those, you have done most of it.' },
    ],
    recap: [
      'Build the inventory from the real devices: Settings, About and the labels, not from memory.',
      'Use a built-in backup tool, follow 3-2-1, and time the first run: size in MB divided by speed, then into minutes.',
      'Prove the backup by deleting a test file and restoring it. A completed message is not proof.',
      'Turn on automatic updates, two-step sign-in and a password manager, and keep a dated work log.',
    ],
    words: [
      { term: 'File History', means: 'the Windows tool that backs up files to a drive automatically' },
      { term: 'Time Machine', means: 'the Mac’s built-in backup tool' },
      { term: 'restore', means: 'to bring a file or system back from a backup' },
      { term: 'work log', means: 'a dated record of what you did and what is next' },
      { term: 'off-site', means: 'stored somewhere other than where the originals are' },
    ],
    homework: {
      deed: 'Inventory, back up and restore one file — in real life',
      how: '1. Fill in your Inventory for every device in scope, from Settings and labels. 2. Turn on a backup (File History, Time Machine or a cloud backup) and note how long the first one takes. 3. Make a test file, wait for the backup, delete the original and restore it. 4. Turn on automatic updates and two-step sign-in for your email. 5. Write a work log line with the date and the result. Keep it all in the binder folder.',
      link: 'https://support.microsoft.com/windows',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'it101-15',
    title: 'Your Project, Step Three: Check and Improve It',
    minutes: 13,
    goals: [
      'Audit your own work against the done-test and find the gaps',
      'Rewrite a vague instruction into clear numbered steps',
      'Test the guide on another person and fix what they stumble on',
    ],
    steps: [
      {
        say: 'Most people stop when it seems to work. Professionals stop when they have checked it. Today you hunt for what is wrong with your own binder.',
        board: {
          title: 'IT 101 · Lesson 15: Check and Improve',
          lines: [
            'Audit against your done-test',
            'Look for the gaps and the single points of failure',
            'Write clear steps others can follow',
            'Test on a real person',
          ],
        },
      },
      { say: 'Go back to your plan. Read the done-test line by line and mark each pass or fail. An audit that finds nothing is suspicious.' },
      {
        say: 'Then ask the hard questions. If this device died today, what would I lose? If I were away, could someone else recover it? What breaks first?',
        board: {
          title: 'Questions that find gaps',
          lines: [
            'What is on only one device?',
            'Is the backup drive always plugged in, and so exposed?',
            'Who else could restore it if I could not?',
            'When was the last restore test?',
          ],
        },
      },
      { say: 'The phrase is single point of failure: one thing whose loss ruins everything. A thesis and its only backup on one laptop is one.' },
      {
        check: {
          ask: 'Your backup drive is plugged in all the time, next to the laptop. Which risk does that leave?',
          replies: [
            'A fire, theft or virus could destroy both the laptop and the backup',
            'The drive will wear out the laptop',
            'No risk at all',
          ],
          right: 0,
          why: 'One event can reach both if they sit together. That is why 3-2-1 has an off-site copy, and why the drive is best unplugged.',
        },
      },
      { say: 'Next, check the human parts. Does everyone in the household know where the guide is? Does anyone else know how to start a restore?' },
      { say: 'If the answer is no, that is a finding, not a failure. Write it down. A gap you have named is half fixed already.' },
      { say: 'Now the guide itself. Most guides fail the same way: they are vague. "Make sure your files are backed up" is advice, not an instruction.' },
      {
        say: 'A good instruction names one action, where to click and what you will see. Number the steps, and test them on someone who does not know.',
        board: {
          title: 'Clear steps',
          lines: [
            'One action per step, starting with a verb',
            'Name the exact menu or button',
            'Say what you should see when it works',
            'Number them, and keep each short',
          ],
        },
      },
      {
        check: {
          ask: 'Which step is the clearest?',
          replies: [
            'Make sure the printer is OK',
            'Check the settings and fix anything wrong',
            'Press the printer’s power button and wait until the green light stays on',
          ],
          right: 2,
          why: 'It names one action and what you should see. The others leave the reader guessing which settings or what "OK" means.',
        },
      },
      {
        code: {
          title: 'Rewrite the vague guide',
          kind: 'write',
          prompt: 'Rewrite this vague advice as a numbered list of at least four clear steps (40 to 120 words): "Make sure your files are backed up and your computer is updated." Number each line 1. 2. 3. 4., and name the exact menu or button.',
          starter: 'Make sure your files are backed up and your computer is updated.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'At least four numbered steps', count: '^\\s*\\d+[.)] ', min: 4, flags: 'm' },
            { name: 'Names an exact place (Settings, a menu or a button)', uses: 'Settings|menu|button', flags: 'i' },
            { name: 'Says what you should see', uses: 'you (will |should )?see|appears|shows', flags: 'i' },
            { name: 'Avoids vague words', lacks: 'make sure|\\betc\\b|and so on', flags: 'i' },
          ],
          hints: [
            'Number your lines. Start each with a verb, such as Open, Click, Check or Plug in.',
            'Name where: Settings, then Windows Update, then the Check for updates button.',
            'After the key steps say what you will see, such as a message that says "You’re up to date."',
          ],
          solution: '1. Plug in your backup drive and wait ten seconds.\n2. Open Settings, then click Backup, then click Back up now.\n3. When the bar finishes, you will see "Last backup: today."\n4. Open Settings, then click Windows Update, then click Check for updates.\n5. Click Restart now if asked. You should see "You’re up to date."',
          review: 'The professor looks for numbered steps, one action each, exact places to click, and what the reader should see at the end.',
          after: 'Every step now has one action, a place and a result. Anyone in your house could follow that.',
        },
      },
      { say: 'Now the real test: hand your guide to a person and watch. Say nothing. Where they hesitate, or ask, is where your guide is weak.' },
      {
        say: 'Fix what they stumbled on, not what you think is wrong. Their confusion is data. Then test the fixed version again, if you can.',
        board: {
          title: 'The follow-the-guide test',
          lines: [
            'Pick one task from the guide',
            'Hand it over and say nothing',
            'Note every pause, question and mistake',
            'Fix the guide, not the person',
          ],
        },
      },
      { say: 'Do one more restore test now, since a month may have passed in some projects. Log the date and the result next to the first one.' },
      {
        explain: {
          ask: 'In your own words: why watch someone follow your guide instead of just rereading it yourself?',
          look: ['know', 'blind', 'confus', 'fresh'],
          model: 'I already know what I meant, so I cannot see where the guide is unclear. A fresh person shows exactly where it breaks, and those are the places to fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Audit, fix, test again. That loop is how every reliable system gets made, from a household binder to a hospital’s servers.' },
    ],
    recap: [
      'Audit your work against the done-test and mark each line honestly as pass or fail.',
      'Hunt for single points of failure: things on only one device, or a backup stored next to the original.',
      'Clear steps name one action, the exact menu or button, and what you should see, and they are numbered.',
      'Watch someone follow your guide without help, then fix the guide where they stumbled.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of work against a standard' },
      { term: 'single point of failure', means: 'one thing whose loss would break everything' },
      { term: 'instruction', means: 'a numbered step with one action and a clear result' },
      { term: 'follow-the-guide test', means: 'watching a new person use your guide without any help' },
    ],
    homework: {
      deed: 'Audit your binder and test the guide on another person',
      how: '1. Read your done-test and mark each line pass or fail. 2. Write down your single points of failure and fix at least one, for example move the backup drive away from the laptop. 3. Write the one-page guide: how to check a backup, install updates and fix a slow computer, as numbered steps. 4. Ask a household member to follow one task without help, and note where they pause. 5. Fix the guide, then do and log a second restore test.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'it101-16',
    title: 'Your Project, Step Four: Finish and Show It',
    minutes: 13,
    goals: [
      'Finish the binder and prepare a version safe to show others',
      'Describe the project on a résumé with a number and a result',
      'Tell the project as a short story in an interview and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last step. The work is not finished until someone can see it, and until you can say what you did. Today you finish, protect and show it.',
        board: {
          title: 'IT 101 · Lesson 16: Finish and Show It',
          lines: [
            'Finish the binder, and trim it for sharing',
            'The résumé line',
            'The interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Finishing means checking the done-test one last time. Every line should now pass. If one does not, fix it or note honestly what is left.' },
      { say: 'Then make a shareable version. You will show this to a teacher, an employer or a friend, and it must not hold anything private.' },
      {
        say: 'Cover serial numbers and addresses, and anything not yours to share. Never include a password, a recovery key or a screenshot of one.',
        board: {
          title: 'Safe to show',
          lines: [
            'No passwords, recovery keys or account numbers',
            'Cover serial numbers and addresses',
            'Names only with the person’s okay',
            'Keep the full private copy to yourself',
          ],
        },
      },
      {
        check: {
          ask: 'You want to put a screenshot of your inventory in a public portfolio. Which edit is essential first?',
          replies: [
            'Make the text bigger',
            'Cover the serial numbers and remove anything private, such as keys',
            'Add a colorful border',
          ],
          right: 1,
          why: 'Serial numbers and keys can be misused. Show the structure and the skills, and keep the private details out.',
        },
      },
      { say: 'A portfolio piece has three parts: the problem, what you did, and the result. Add a screenshot or two and the one-page guide. That is enough.' },
      { say: 'Host it simply: a PDF, or a page on a free site. Name it plainly, such as "Home IT project," so a hiring manager knows what it is at a glance.' },
      {
        say: 'Now the résumé. Employers skim. A strong line starts with a verb, says what you did, and gives a number or a result.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + a number or result',
            'Set up automatic backups for 3 household devices',
            'Restored a test file to prove the backup worked',
            'Avoid: "responsible for IT"',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is the strongest for a résumé?',
          replies: [
            'Helped with computers at home',
            'Responsible for family IT',
            'Built a backup and update plan for 3 devices and restored a test file to prove it',
          ],
          right: 2,
          why: 'It starts with a verb, says what was done, and includes a number and a proof. The others describe a role, not a result.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets about this project, 15 to 60 words in all. Each starts with an action verb and includes a number. Do not use "responsible for".',
          starter: 'Responsible for computer stuff at home.',
          tests: [
            { name: 'Between 15 and 60 words', words: [15, 60] },
            { name: 'Includes a number', uses: '\\d', flags: '' },
            { name: 'Starts with an action verb', uses: '^\\s*[-•*]?\\s*(Built|Set|Created|Backed|Tested|Restored|Documented|Inventoried|Configured|Organized|Wrote|Installed|Audited|Developed|Enabled|Updated|Protected|Secured|Verified|Planned|Made|Ran|Turned|Labeled|Cataloged|Compiled|Taught|Fixed)', flags: 'im' },
            { name: 'Avoids "responsible for"', lacks: 'responsible for', flags: 'i' },
            { name: 'Two lines', paragraphs: [1, 1] },
          ],
          hints: [
            'Begin each line with a verb such as Built, Set up, Backed up, Restored or Documented.',
            'Add a number: how many devices, how many minutes, how many steps.',
            'Put one bullet on each line, with no blank line between them.',
          ],
          solution: '- Built a tested backup plan for 3 household devices and restored a file to prove it worked.\n- Wrote a one-page, 5-step guide that a family member used to fix a slow laptop without help.',
          review: 'The professor looks for strong verbs, numbers, a proof of results and no vague role words.',
          after: 'Those two lines say more than a paragraph of "I am good with computers."',
        },
      },
      { say: 'Interviews now. They often ask, "Tell me about a project you are proud of." Use a simple shape: the situation, what you did, and what came of it.' },
      {
        say: 'Keep it under two minutes. Name one problem you hit, such as a backup drive always left plugged in, and how you fixed it. Problems make it real.',
        board: {
          title: 'Tell it in three beats',
          lines: [
            'Situation: why the project mattered',
            'Action: what you did, and one problem you solved',
            'Result: what works now, and what you learned',
            'Practice it out loud once',
          ],
        },
      },
      { say: 'What next? You have the shape of the A+ certification’s topics, which CompTIA tests across two exams. IT 102 on networking is the natural next class.' },
      { say: 'Do not wait for a job to keep building. Add one thing a month to the binder, such as a home network map. A growing folder shows steady habits.' },
      {
        explain: {
          ask: 'In your own words: how would you tell your binder project in an interview, in a few sentences?',
          look: ['problem', 'did', 'result', 'learned'],
          model: 'My family had no backups and old devices, so I inventoried them, set up and tested a backup, turned on updates and wrote a guide. Now a restore works, and I learned to test, not trust.',
        },
      },
      { pause: PAUSE },
      { say: 'You built something real: a plan, a record, a tested backup and a guide. That is the start of IT work, and you can show it.' },
    ],
    recap: [
      'Finish by re-running the done-test, then make a shareable copy with no passwords, keys or serial numbers.',
      'A portfolio piece shows the problem, what you did and the result, with a screenshot and your one-page guide.',
      'A résumé line is a verb, what you did and a number or result. Avoid "responsible for".',
      'Tell the project in three beats: situation, action and result. Next steps are IT 102 and the CompTIA A+ topics.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you show to others' },
      { term: 'résumé bullet', means: 'a short line that states one thing you did and its result' },
      { term: 'action verb', means: 'a strong verb that starts a bullet, such as built or restored' },
      { term: 'CompTIA A+', means: 'an entry-level IT certification covering hardware, software and troubleshooting' },
    ],
    homework: {
      deed: 'Finish your binder and write the résumé lines and story',
      how: '1. Run your done-test one last time and fix any failure. 2. Make a shareable copy: cover serial numbers and remove passwords, keys and addresses. 3. Write one portfolio page: the problem, what you did and the result, with one screenshot and your guide. 4. Write two résumé bullets with verbs and numbers, claiming only what you really did. 5. Practice telling the project in two minutes out loud, and record it on your phone if you wish. 6. Pick your next step: IT 102 or a CompTIA A+ study plan.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A user says a long email vanished when the power flickered, but the files she saved are fine. Which part held the email she lost?',
    replies: ['The hard drive', 'The RAM', 'The motherboard', 'The power supply'],
    right: 1,
    why: 'The unsaved email lived only in RAM, which empties when power drops. Saved files sit on storage, which keeps them without power.',
  },
  {
    ask: 'An old laptop has a spinning hard drive and takes five minutes to start. Which single upgrade will most likely help the most?',
    replies: ['A bigger screen', 'A higher-clocked CPU', 'A new keyboard', 'Replacing the drive with an SSD'],
    right: 3,
    why: 'A hard drive is the slowest part. An SSD has no moving parts and is far faster, so startup and opening programs speed up a lot.',
  },
  {
    ask: 'A 2 TB drive is marked as 2 TB, but Windows shows about 1.8 TB. What explains this?',
    replies: [
      'Makers count in thousands, and Windows in 1,024s, so it shows less',
      'Half of it is reserved for Windows',
      'The drive is defective',
      'The drive is partly full of malware',
    ],
    right: 0,
    why: 'Makers count 1 TB as a trillion bytes. Windows counts in 1,024s, so the same bytes display as about 1.8 TB. Nothing is wrong.',
  },
  {
    ask: 'Your coworker needs one USB stick that both his Windows PC and his Mac can read and write. Which format fits?',
    replies: ['ext4', 'APFS', 'exFAT', 'NTFS only'],
    right: 2,
    why: 'exFAT reads and writes on both Windows and macOS. ext4 is Linux, APFS is Apple, and a Mac reads NTFS but does not write to it.',
  },
  {
    ask: 'A program wants to save a file to the disk. Which describes what really happens?',
    replies: [
      'The program writes to the drive directly',
      'The program asks the RAM to do it',
      'The motherboard saves it automatically',
      'The program asks the OS, which uses a driver to reach the drive',
    ],
    right: 3,
    why: 'Programs never touch hardware directly. They ask the operating system, which uses a driver to talk to the specific device.',
  },
  {
    ask: 'Which path is a macOS path?',
    replies: ['/Users/ana/Documents', 'C:\\Users\\Ana\\Documents', 'D:/Ana/Documents', '\\\\Ana\\Documents'],
    right: 0,
    why: 'macOS has one tree beginning with a forward slash, with /Users holding the home folders. A drive letter or backslashes means Windows.',
  },
  {
    ask: 'A machine has told its user “restart to finish updates” for a month. Which is true?',
    replies: [
      'It is fully patched; the message is only a reminder',
      'The updates are partly unfinished, so it is still exposed until a restart',
      'Updates install only on the second Tuesday',
      'Restarting would delete the updates',
    ],
    right: 1,
    why: 'Many updates only take effect after a restart. Until then, the machine still has the holes that the patch was meant to close.',
  },
  {
    ask: 'You are about to back up 600 GB to an external drive writing 150 MB per second. About how long will the copy take? (1 GB = 1,000 MB)',
    replies: ['About 40 minutes', 'About 4 minutes', 'About 66 minutes', 'About 10 hours'],
    right: 2,
    why: '600 GB = 600,000 MB. Divided by 150 MB per second is 4,000 seconds, which is about 66 minutes. Plan extra for many small files.',
  },
  {
    ask: 'You keep a laptop copy, an external drive copy, and one more copy at your house, where the laptop sits. Which part of 3-2-1 is missing?',
    replies: [
      'A copy somewhere else, off-site',
      'Three copies',
      'Two kinds of storage',
      'A copy on the same device',
    ],
    right: 0,
    why: 'A fire or theft at home would take all three. The 1 in 3-2-1 is one copy kept somewhere else, such as a cloud service.',
  },
  {
    ask: 'A user says her PC won\'t print anymore. You change the driver, the printer cable and the default printer at once, and it works. What is the problem with that?',
    replies: [
      'Nothing; it worked',
      'You skipped asking permission',
      'Drivers should never be changed',
      'You cannot tell which change fixed it or what to do next time',
    ],
    right: 3,
    why: 'Change one thing at a time. Then you know which change fixed the problem, and you can undo any that did not help.',
  },
  {
    ask: 'A user has 150 GB of files and wants the drive no more than 75 percent full. Which drive is the smallest that fits?',
    replies: ['128 GB', '256 GB', '512 GB', '1 TB'],
    right: 1,
    why: '150 ÷ 0.75 is 200 GB of drive needed. 128 GB is too small, and 256 GB is the smallest standard size that covers it.',
  },
  {
    ask: 'While fixing a user’s laptop, you need to sign in as her. What is the best way to get access?',
    replies: [
      'Reset her password so she can set a new one',
      'Ask her to read you her password over chat',
      'Guess common passwords until one works',
      'Use a coworker’s password who knows hers',
    ],
    right: 0,
    why: 'A reset keeps the password known only to her. Asking for or guessing a password breaks trust and teaches users to give passwords away.',
  },
  {
    ask: 'You are in /home/lee/projects/web and type cd ../../music. Where do you end up?',
    replies: ['/home/lee/projects/music', '/home/music', '/music', '/home/lee/music'],
    right: 3,
    why: 'Each pair of dots goes up one folder: web to projects to lee. Then music goes down into /home/lee/music.',
  },
  {
    ask: 'You want to delete the old .log files in a folder with rm *.log. What should you do first?',
    replies: [
      'Nothing; deleted files go to the trash',
      'Run ls *.log to see exactly which files match',
      'Run it as administrator',
      'Run it twice to be sure',
    ],
    right: 1,
    why: 'rm has no trash can, and the star matches every file that fits. Listing first shows what you would delete before it is too late.',
  },
  {
    ask: 'A link in an email says it is from Apple. Which address really belongs to Apple?',
    replies: [
      'apple.support-help.example',
      'apple-id.verify-now.example',
      'support.apple.com',
      'support.apple.account-check.example',
    ],
    right: 2,
    why: 'Read from the right: the owner is the name just before the first single slash. Only support.apple.com ends in apple.com.',
  },
  {
    ask: 'An office has 24 laptops. Each update takes 15 minutes, and 4 can update at once. How long does the whole job take?',
    replies: ['90 minutes', '6 hours', '15 minutes', '360 minutes'],
    right: 0,
    why: '24 ÷ 4 is 6 rounds. Six rounds of 15 minutes is 90 minutes. Add a margin for machines that fail.',
  },
  {
    ask: 'Four tickets arrive at once. Which is the highest priority?',
    replies: [
      'A user wants a new mouse',
      'One person’s laptop is slow',
      'A user asks about a new monitor',
      'The whole sales team cannot sign in, and a call is starting',
    ],
    right: 3,
    why: 'Priority comes from impact and urgency. Many people are stopped and it matters right now, so it goes first.',
  },
  {
    ask: 'A new hire asks for administrator rights on his laptop "to be faster." What is the best answer?',
    replies: [
      'Yes; it saves the help desk time',
      'Keep him a standard user and install what he needs through a request',
      'Give him the admin password for the whole company',
      'Share one admin account among the whole team',
    ],
    right: 1,
    why: 'Least privilege limits damage from mistakes and malware, and requests leave a record of what is installed.',
  },
  {
    ask: 'Your server backup has reported "completed" every night for a year. What best shows it will work in an emergency?',
    replies: [
      'The green completed message itself',
      'A bigger backup drive',
      'Restoring a real file from it and checking that it opens',
      'The age of the backup software',
    ],
    right: 2,
    why: 'A backup that ran can still be empty or broken. Restoring a file proves it works and that you know the steps.',
  },
  {
    ask: 'Your finished Tech Care Binder will go in a public portfolio. Which edit matters most before you share it?',
    replies: [
      'Use a larger font',
      'Remove passwords, keys and serial numbers, and keep the private copy to yourself',
      'Add every device you own to look impressive',
      'Delete the guide so nobody copies it',
    ],
    right: 1,
    why: 'Anything private can be misused. Show the structure and your skills, and keep passwords, recovery keys and serials out of it.',
  },
];
