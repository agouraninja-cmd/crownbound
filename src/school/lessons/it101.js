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
];
