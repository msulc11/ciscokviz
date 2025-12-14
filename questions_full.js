// Complete database of all 352 IT Essentials questions
const questions = [
    {
        question: "1. In which situation would an ESD strike potentially cause harm to the PC?",
        options: [
            "when installing RAM",
            "when using a grounded mat and working on a computer on an ungrounded workbench",
            "when installing a dual-voltage power supply"
        ],
        correct:   0,
        explanation: "Minimize the risk of electrostatic discharge. Whenever 2 things touch, there is always an exchange of electrons at the atomic level. Most of the time, this exchange is so negligible that you don't notice it, but even tiny bolts of static electricity can fry your RAM modules. In fact, any electrical component in your computer has a chance to be damaged by static electricity."
    },
    {
        question: "2. A person has started a new technical job. In which situation would ESD be an issue?",
        options: [
            "when installing a processor",
            "when using a grounded mat and working on a computer on an ungrounded workbench",
            "when installing a dual-voltage power supply",
            "while exchanging one laptop AC adapter with one that is not from the original equipment manufacturer"
        ],
        correct: 0,
        explanation: "ESD can damage electronic components, especially when installing sensitive parts like processors or RAM."
    },
    {
        question: "3. A technician is about to begin preventive maintenance on a company PC. In which situation would ESD be an issue?",
        options: [
            "when replacing a motherboard",
            "while attaching speakers to a surround sound card",
            "when using a grounded mat and working on a computer on an ungrounded workbench",
            "when installing a dual-voltage power supply"
        ],
        correct: 0,
        explanation: "When replacing a motherboard, ESD can damage sensitive electronic components."
    },
    {
        question: "4. An instructor has given a student an assignment to assemble a PC. In which situation should the student be aware that ESD is an issue?",
        options: [
            "when installing RAM",
            "when working in a corporate environment that has carpet installed under tower PCs",
            "when using a grounded mat and working on a computer on an ungrounded workbench",
            "when walking across a carpeted area and then touching a keyboard that is attached to a tower PC"
        ],
        correct: 0,
        explanation: "When installing RAM or walking across carpet, static electricity can build up and cause ESD damage."
    },
    {
        question: "5. What two motherboard components control the system boot operations? (Choose two.)",
        options: [
            "BIOS chip and UEFI chip",
            "Northbridge chip",
            "Southbridge chip",
            "CPU"
        ],
        correct: 0,
        explanation: "System boot services are provided by the motherboard BIOS and UEFI chips."
    },
    {
        question: "6. A technician is upgrading an ATX motherboard with another ATX motherboard. Which component might be affected by this and need to be upgraded and bought as an additional purchase?",
        options: [
            "BIOS",
            "chipset",
            "CMOS battery",
            "CPU"
        ],
        correct: 3,
        explanation: "The motherboard, CPU, and power supply must be compatible."
    },
    {
        question: "7. A customer has requested that a PC be built that will support eSATA. Which component should be checked to be sure that this feature is supported?",
        options: [
            "CPU",
            "chipset",
            "hard disk",
            "RAM module"
        ],
        correct: 1,
        explanation: "The chipset on a motherboard consists of integrated circuits that control how system hardware interacts with the CPU and motherboard. It also provides the capability and features needed, such as the maximum memory supported on the motherboard, multiple USB ports, eSATA connections, surround sound, and video."
    },
    {
        question: "8. Which memory module used to hold instructions for booting a PC and loading the OS, but is still used on adapters even though the memory contents cannot be changed?",
        options: [
            "RAM",
            "ROM",
            "cache",
            "main memory"
        ],
        correct: 1,
        explanation: "ROM stands for read-only memory."
    },
    {
        question: "9. What is a characteristic of DDR SDRAM?",
        options: [
            "It transfers data twice per clock cycle compared to once per clock cycle for SDRAM",
            "DDR SDRAM modules have double the number of pins of SDRAM memory modules",
            "It is dynamic memory whereas SDRAM is static memory",
            "It operates at double the voltage of SDRAM memory"
        ],
        correct: 0,
        explanation: "DDR SDRAM transfers data twice per clock cycle, whereas SDRAM transfers data once each clock cycle. Both DDR SDRAM and SDRAM are forms of dynamic memory."
    },
    {
        question: "10. What are two safety hazards when dealing with laser printers? (Choose two.)",
        options: [
            "high voltage and hot components",
            "heavy metals",
            "proprietary power bricks",
            "unwieldy card cages"
        ],
        correct: 0,
        explanation: "Laser printers require high voltage when initially powered on and to charge the drum. A laser printer also has a fuser assembly used to apply heat and pressure to the toner."
    },
    {
        question: "11. Which component requires a technician to install screws externally through the PC case?",
        options: [
            "RAM",
            "CPU",
            "motherboard",
            "power supply"
        ],
        correct: 3,
        explanation: "The power supply commonly has four screws that attach from outside the case through case holes into screw holes on the power supply."
    },
    {
        question: "12. A technician is installing an internal HDD. To which motherboard connector will the technician connect the data cable?",
        options: [
            "ATX",
            "PCI",
            "PWR_SW",
            "SATA"
        ],
        correct: 3,
        explanation: "Internal hard drives are commonly SATA drives that have a data cable that extends from the drive to a motherboard SATA connector."
    },
    {
        question: "14. When a PC is being assembled, what component is connected to the motherboard with a SATA cable?",
        options: [
            "the optical drive",
            "the network interface card",
            "the video card",
            "the power supply"
        ],
        correct: 0,
        explanation: "SATA cables, or serial ATA cables, are used to carry data from drives to the motherboard."
    },
    {
        question: "15. A technician is troubleshooting a computer that is experiencing hardware failure detected by the BIOS. What is one way this failure is indicated?",
        options: [
            "The computer automatically boots into Safe Mode",
            "The screen flashes with a red background",
            "The computer emits a pattern of beeps indicating the failing device",
            "The computer returns an error message with I/O address"
        ],
        correct: 2,
        explanation: "Beep codes are a result of POST and these vary between computer vendors based on what BIOS is installed."
    },
    {
        question: "16. Which three features can be configured in the BIOS settings to secure a computer? (Choose three.)",
        options: [
            "passwords, drive encryption, and TPM",
            "MAC filtering",
            "file encryption",
            "TKIP key"
        ],
        correct: 0,
        explanation: "Passwords, drive encryption, and TPM are BIOS configurable security features. File encryption, TKIP key, and MAC filtering are security features not configured within BIOS."
    },
    {
        question: "17. What is the purpose of RAID adapters?",
        options: [
            "to allow older PCI technology expansion slots to be used",
            "to provide enhanced audio and graphic capabilities",
            "to connect multiple storage devices for redundancy or speed",
            "to connect peripheral devices to a PC"
        ],
        correct: 2,
        explanation: "RAID 0 allows striping or writing data across two hard drives, but provides no redundancy. The other RAID versions provide redundancy."
    },
    {
        question: "18. When a new motherboard is being installed, between which two components must thermal compound be applied? (Choose two.)",
        options: [
            "CPU and heat sink",
            "RAM",
            "chassis",
            "chipset"
        ],
        correct: 0,
        explanation: "You must apply thermal compound between the new CPU and the heat sink/fan assembly to avoid overheating the CPU. The thermal paste helps to conduct heat from the CPU to the heat sink."
    },
    {
        question: "19. What is the purpose of a Safety Data Sheet?",
        options: [
            "to specify procedures for dealing with potentially hazardous materials",
            "to specify procedures in designing and building common computer systems",
            "to specify procedures for operation of sensitive components",
            "to specify procedures for humidity control"
        ],
        correct: 0,
        explanation: "A Safety Data Sheet is a fact sheet that summarizes information about material identification, including hazardous ingredients that can affect personal health, fire hazards, and first-aid requirements."
    },
    {
        question: "20. Which negative environmental factor does cleaning the inside of a computer reduce?",
        options: [
            "dust",
            "EMI",
            "rust",
            "ESD"
        ],
        correct: 0,
        explanation: "Accumulated dust inside the computer can prevent the flow of air and can hinder cooling."
    },
    {
        question: "21. What is a recommended procedure to follow when cleaning computer components?",
        options: [
            "Remove the CPU before cleaning",
            "Blow compressed air on cooling fans",
            "Use window cleaner on LCD screens",
            "Hold cans of compressed air upright while spraying"
        ],
        correct: 3,
        explanation: "When using compressed air, keep the can upright to prevent the fluid from leaking onto computer components."
    },
    {
        question: "22. On the production floor, a furniture plant has laptops for process monitoring. The environment is around 80 degrees Fahrenheit, 70 percent humidity, with wood dust prevalent. Which condition is most likely to adversely affect a laptop?",
        options: [
            "the temperature",
            "the humidity",
            "the air flow",
            "the dust"
        ],
        correct: 3,
        explanation: "Most laptops are created to be tolerant of a wide range of humidity levels and room temperatures. Dust, however, can cause overheating and failures."
    },
    {
        question: "23. After a technician tests a theory of probable causes, what two actions should the technician take if the testing did not identify an exact cause? (Choose two.)",
        options: [
            "Establish a new theory and document each test tried",
            "Randomly replace components",
            "Verify full system functionality",
            "Test all remaining possible causes starting with the most complex"
        ],
        correct: 0,
        explanation: "If the exact cause has not been determined after testing all theories, establish a new theory of probable causes and test it. Document each test tried."
    },
    {
        question: "24. What would happen if a PC that contains a power supply that does not automatically adjust for input voltage is set to 230 volts and attaches to an outlet in the United States?",
        options: [
            "The power supply would explode",
            "The PC would not turn on",
            "The PC would display an error code",
            "The PC would emit a series of beeps"
        ],
        correct: 1,
        explanation: "In the United States, the wall outlet electrical power is standardized at 120 volts AC."
    },
    {
        question: "25. Which type of network spans a single building or campus?",
        options: [
            "PAN",
            "WAN",
            "LAN",
            "MAN"
        ],
        correct: 2,
        explanation: "A LAN is smaller or more contained than a WAN, which can span several cities. A MAN is usually contained in one city. A PAN is very small, usually within range of a single person."
    },
    {
        question: "26. What are two types of wired high-speed Internet connections? (Choose two.)",
        options: [
            "cable and DSL",
            "satellite",
            "cellular",
            "dial-up"
        ],
        correct: 0,
        explanation: "Cable and DSL Internet technologies both use physical cabling to provide an Internet connection. Dial-up is wired but not high-speed. Satellite and cellular are wireless."
    },
    {
        question: "27. In what two situations would UDP be better than TCP? (Choose two.)",
        options: [
            "when applications need to guarantee packet arrival",
            "when a faster delivery mechanism is needed and delivery doesn't need to be guaranteed",
            "when delivery overhead is not an issue",
            "when destination port numbers are dynamic"
        ],
        correct: 1,
        explanation: "UDP is a simple transport layer protocol that does not guarantee delivery. UDP is used for applications that need speedy, best-effort delivery."
    },
    {
        question: "28. A company needs a simpler way for IP configuration of workstations. Which service would simplify the workstation IP configuration task?",
        options: [
            "APIPA",
            "DHCP",
            "DNS",
            "ICMP"
        ],
        correct: 1,
        explanation: "In networks with more than a few hosts, DHCP simplifies the addressing process. A DHCP server automatically assigns host IP addresses."
    },
    {
        question: "29. A company is looking for a next-generation firewall that provides VPN functionality, IDS/IPS functionality, and DoS/DDoS protection. Which device would be best?",
        options: [
            "multipurpose device",
            "router",
            "endpoint management server",
            "UTM"
        ],
        correct: 3,
        explanation: "A universal threat management (UTM) device is a security device that can provide firewall, IDS/IPS, and proxy server functionality as well as email filtering and DoS/DDoS protection."
    },
    {
        question: "30. A student discovers that a computer has been assigned the IP address 169.254.100.88. What could cause a computer to get such an IP address?",
        options: [
            "static IP addressing with incomplete information",
            "interference from surrounding devices",
            "reduced computer power supply output",
            "unreachable DHCP server"
        ],
        correct: 3,
        explanation: "When a PC does not have a static IP address or cannot pick one up from a DHCP server, Windows will automatically assign the PC an IP address using APIPA, that uses the range 169.254.0.0 to 169.254.255.255."
    },
  {
    question: "31. What three values must be added to the IPv4 properties of a NIC in order for a computer to have basic connectivity with the network? (Choose three.)",
    options: [
      "subnet mask",
      "DHCP server address",
      "domain name",
      "default gateway",
      "speed and duplex",
      "IP address"
    ],
    correct: [
      0,
      3,
      5
    ],
    explanation: "The IP address, subnet mask, and default gateway address values should be added to the NIC properties in order for the computer to have basic network connectivity. This can be done either statically or dynamically with DHCP. An additional value that should be present if the computer is to be used to connect to the Internet is the DNS server value. A computer automatically attempts to locate a DHCP server if configured to do so. A DHCP server address is not used. Finally, NAT is configured on a router, not on a computer host, and speed and duplex settings are NIC hardware settings and not IPv4 properties of the NIC."
  },
  {
    question: "32. A device has an IPv6 address of 2001:0DB8:75a3:0214:0607:1234:aa10:ba01 /64. What is the host identifier of the device?",
    options: [
      "2001:0DB8:75a3",
      "0607:1234:aa10:ba01",
      "2001:0DB8",
      "ba01"
    ],
    correct: 1,
    explanation: "An IPv6 address is made up of 128 bits that are represented as eight blocks of four hexadecimal digits that are called hextets. Because each hexadecimal digit represents four bits, each hextet represents 16 bits. The /64 network prefix indicates that the first 64 bits, or first four hextets, represent the network portion of the address. Because there are 128 bits in an IPv6 address, this leaves the last 64 bits, or last four hextets, to represent the host identifier. The value for the last four hextets is 0607:1234:aa10:ba01."
  },
  {
    question: "33. How can a user prevent specific applications from accessing a Windows computer over a network?",
    options: [
      "Enable MAC address filtering.",
      "Disable automatic IP address assignment.",
      "Block specific TCP or UDP ports in Windows Firewall.",
      "Change default usernames and passwords."
    ],
    correct: 2,
    explanation: "Network applications have specific TCP or UDP ports that can be left open or blocked in Windows Firewall. Disabling automatic IP address assignment may result in the computer not being able to connect to the network at all. Enabling MAC address filtering is not possible in Windows and would only block specific network hosts, not applications. Changing default usernames and passwords will secure the computer from unauthorized users, not from applications."
  },
  {
    question: "34. Place the six stages of the troubleshooting process in the correct order.",
    options: [
      "Verify full system functionality and implement preventive measures.",
      "Document findings, actions, and outcomes.",
      "Establish a plan of action to resolve the problem and implement the solution.",
      "Establish a theory of probable cause.",
      "Identify the problem.",
      "Test the theory to determine the cause."
    ],
    correct: [
      4,
      3,
      5,
      2,
      0,
      1
    ],
    explanation: "The six stages of the troubleshooting process are: 1. Identify the problem. 2. Establish a theory of probable cause. 3. Test the theory to determine the cause. 4. Establish a plan of action to resolve the problem and implement the solution. 5. Verify full system functionality and implement preventive measures. 6. Document findings, actions, and outcomes. "
  },
  {
    question: "35. A technician has been asked to configure Wi-Fi calling on a corporate mobile device. In which situation would this feature be most advantageous?",
    options: [
      "in an emergency situation and no minutes are left on the phone",
      "when sending WEA updates",
      "when in an area with poor cellular coverage",
      "in a store transaction making a payment using the mobile device"
    ],
    correct: 2,
    explanation: "Wi-Fi calling is not supported on all mobile devices, but when enabled, it uses a Wi-Fi network to make voice calls. It is very useful in areas with poor cellular coverage."
  },
  {
    question: "36. Which statement is true about laptops?",
    options: [
      "Most of the internal components that are designed for laptops cannot be used for desktops.",
      "Laptop motherboards have standard form factors.",
      "Laptops use fewer components than desktops use.",
      "Laptop CPUs do not use cooling devices."
    ],
    correct: 0,
    explanation: "Laptop internal components are designed with a small form factor and are proprietary. Although a laptop CPU uses less power, it needs a cooling device (heat sink and fan)."
  },
  {
    question: "37. Which standard provides a bridge between laptop hardware and the operating system and a way for technicians to configure power management schemes to get the best performance?",
    options: [
      "ACPI",
      "PCIe",
      "Bluetooth",
      "802.11"
    ],
    correct: 0,
    explanation: "The Advanced Configuration and Power Interface (ACPI) standard has specific sleep states that can be assigned to a device in order to conserve power. PCIe is a motherboard interface. Bluetooth and 802.11 are wireless standards."
  },
  {
    question: "38. Which two laptop components are considered replaceable by the customer. (Choose two.)",
    options: [
      "battery",
      "integrated card reader",
      "mini-PCIe module",
      "RAM",
      "display"
    ],
    correct: [
      0,
      3
    ],
    explanation: "Customer-replaceable units (CRUs) do not typically require a lot of technical skill to replace. RAM and a battery are two examples of a CRU. In contrast, a field-replaceable unit (FRU), such as a display, motherboard, keyboard, or touchpad, commonly requires a technician to install."
  },
  {
    question: "39. A user wants to synchronize some apps, movies, music, and ebooks between mobile devices. What are the two types of connections used to synchronize this type of data? (Choose two.)",
    options: [
      "cellular",
      "Wi-Fi",
      "USB",
      "Bluetooth",
      "NFC"
    ],
    correct: [
      1,
      2
    ],
    explanation: "Because of the amount of data transferred during video synchronization, synchronization occurs through either a Wi-Fi connection or a wired USB connection."
  },
  {
    question: "40. A technician is explaining the differences between inkjet printers and laser printers to a customer. Which two comparisons should the technician make? (Choose two.)",
    options: [
      "Inkjet printers are less expensive as an initial purchase than laser printers.",
      "A laser printer is significantly slower than an inkjet printer.",
      "Both laser and inkjet printers produce poor quality images.",
      "The laser printer output is dry after printing, but an inkjet printer may still have wet ink on the paper after printing.",
      "Inkjet printers use plain paper to make economical prints, but laser printers require more expensive thermal paper."
    ],
    correct: [
      0,
      3
    ],
    explanation: "Inkjet printers are easy to use and usually less expensive than laser printers. Some advantages of an inkjet printer are initial low cost, high resolution, and they are quick to warm up. Some disadvantages of an inkjet printer are that the nozzles are prone to clogging, ink cartridges can be expensive, and the ink is wet for a few seconds after printing.\nA laser printer is a high-quality, fast printer that uses a laser beam to create an image. Some advantages of a laser printer are low cost per page, high ppm, high capacity, and prints come out dry. Some disadvantages of a laser printer are high cost of startup, and that toner cartridges can be expensive."
  },
  {
    question: "41. A user chooses the collate option and prints two copies of a three-page document. What is the order in which the pages are printed?",
    options: [
      "pages 1, 1, 2, 2, 3, 3",
      "pages 1, 2, 3, 1, 2, 3",
      "pages 3, 3, 2, 2, 1, 1",
      "pages 3, 2, 1, 3, 2, 1"
    ],
    correct: 1,
    explanation: "The collate feature enables a printer to sort multiple copies of a document with the proper page order for each copy."
  },
  {
    question: "42. A color laser printer is used to print documents with graphics and photographs. Users are complaining that printing takes too long. Which component of the printer should be upgraded in order to improve printing performance?",
    options: [
      "CPU",
      "RAM",
      "hard drive",
      "toner cartridges"
    ],
    correct: 1,
    explanation: "Because documents with graphics and photographs generate much larger print jobs, the printing process will run more efficiently if the printer memory is adequate to store the entire job before the job starts."
  },
  {
    question: "43. What service is available for Windows to provide software print server services to MAC OS clients?",
    options: [
      "Bonjour Print Server",
      "Print to XPS",
      "Apple AirPort Extreme",
      "Apple AirPrint"
    ],
    correct: 0,
    explanation: "Bonjour Printer Server from Apple comes with MAC OS X and is a free download for Windows users to be used as a software print server. Airport Extreme, a dedicated print server, and a PC with a printer attached serving as a print server are all hardware print sharing solutions."
  },
  {
    question: "44. Which three components are typically found in laser printer maintenance kits? (Choose three.)",
    options: [
      "fuser assembly",
      "primary corona",
      "pickup rollers",
      "transfer rollers",
      "secondary corona",
      "paper trays"
    ],
    correct: [
      0,
      2,
      3
    ],
    explanation: "Laser printer maintenance kits typically contain components that wear and can be installed with minimal disassembly of the printer. Corona wires are internal components that would require a trained technician to replace. Paper trays are components that are not typically replaced during maintenance, but would be replaced any time if damaged. "
  },
  {
    question: "45. A technician is installing a new printer in a cool, damp environment. After the printer cabling is done, and the software and print driver are installed, the printer test page jams. What is the most likely cause of the print failure?",
    options: [
      "incorrect printer driver",
      "too much humidity",
      "not enough printer memory",
      "loose printer cables"
    ],
    correct: 1,
    explanation: "Paper jams are commonly caused when the paper being used is dirty, affected by humidity, or is the wrong type of paper for the printer."
  },
  {
    question: "46. A data center has recently updated a physical server to host multiple operating systems on a single CPU. The data center can now provide each customer with a separate web server without having to allocate an actual discrete server for each customer. What is the networking trend that is being implemented by the data center in this situation?",
    options: [
      "BYOD",
      "virtualization",
      "maintaining communication integrity",
      "online collaboration"
    ],
    correct: 1,
    explanation: "Virtualization technology can run several different operating systems in parallel on a single CPU."
  },
  {
    question: "47. How does virtualization help with disaster recovery within a data center?",
    options: [
      "Power is always provided.",
      "Less energy is consumed.",
      "Server provisioning is faster.",
      "Hardware does not have to be identical."
    ],
    correct: 3,
    explanation: "Disaster recovery is how a company goes about accessing applications, data, and the hardware that might be affected during a disaster. Virtualization provides hardware independence which means the disaster recovery site does not have to have the exact equipment as the equipment in production. Server provisioning is relevant when a server is built for the first time. Although data centers do have backup generators, the entire data center is designed for disaster recovery. One particular data center could never guarantee that the data center itself would never be without power."
  },
  {
    question: "48. Which two hypervisors are suitable to support virtual machines in a data center? (Choose two.)",
    options: [
      "Virtual PC",
      "VMware Fusion",
      "VMware ESX/ESXi",
      "Oracle VM VirtualBox",
      "Microsoft Hyper-V 2012"
    ],
    correct: [
      2,
      4
    ],
    explanation: "VMware ESX/ESXi and Microsoft Hyper-V 2012 are Type 1 hypervisors that have direct access to the hardware resources. Type 1 hypervisors are more efficient than hosted architectures, and enable greater scalability, performance, and robustness. They are used to support enterprise VMs in data centers. Oracle VM VirtualBox, VMware Fusion, and Microsoft Virtual PC are host based Type 2 hypervisors. "
  },
  {
    question: "49. A web designer accesses a company Windows 10 computer remotely. The designer often needs to simultaneously open multiple applications, such as a web page editor and a graphics editor. Rather than opening them in multiple windows, the designer opens them in different virtual desktops. What technology is being used by the designer?",
    options: [
      "virtual reality",
      "Windows Virtual Desktop",
      "cloud-based applications",
      "virtual desktop infrastructure"
    ],
    correct: 1,
    explanation: "Windows 10 has a feature called Windows Virtual Desktop (WVD). A user can create multiple virtual desktops and navigate among them easily. This feature reduces the clutter on a desktop of Windows caused by opening multiple applications. With WVD, a user can have each application open in a separate desktop."
  },
  {
    question: "50. Which Cloud computing service would be best for an organization that needs to collaboratively create applications and deliver them over the web?",
    options: [
      "PaaS",
      "IaaS",
      "SaaS",
      "ITaaS"
    ],
    correct: 0,
    explanation: "Platform as a service (PaaS) provides a collaborative environment where multiple developers can create software and host an application through a Cloud provider. "
  },
  {
    question: "51. Which statement describes a feature of SDRAM?",
    options: [
      "It requires constant power to function.",
      "Its connector always has 240 pins.",
      "It can process overlapping instructions in parallel.",
      "It is able to support two writes and two reads per CPU clock cycle."
    ],
    correct: 2,
    explanation: "SDRAM ( Synchronous Dynamic RAM) works in synchronization with the memory bus and has higher transfer rates because it can process overlapping instructions in parallel."
  },
  {
    question: "52. Match the memory type to the feature. (Not all options are used.)",
    options: [
      "DDR3 SDRAM",
      "DDR4 SDRAM",
      "DRAM",
      "SRAM",
      "Cache memory"
    ],
    matches: [
      {
        feature: "Uses 240-pin DIMMs and 204-pin SODIMMs; can transfer data at 6400 MB/s",
        type: 0
      },
      {
        feature: "Used by the CPU to store frequently used data and instructions",
        type: 4
      },
      {
        feature: "Known for high speed and low power consumption; uses 288-pin DIMMs and 260-pin SODIMMs",
        type: 1
      },
      {
        feature: "Used in the CPU and in cache memory",
        type: 3
      }
    ],
    explanation: "DDR3 SDRAM uses 240-pin DIMMs and 204-pin SODIMMs; can transfer data at 6400 MB/s. DDR4 SDRAM is known for high speed and low power consumption; uses 288-pin DIMMs and 260-pin SODIMMs. DRAM (Dynamic RAM) requires constant refreshing. SRAM (Static RAM) is used in the CPU and in cache memory. Cache memory is used by the CPU to store frequently used data and instructions."
  },
  {
    question: "53. A technician is troubleshooting a server that displays the error message “RAID not found” after a power outage over the weekend. What is a possible cause for this?",
    options: [
      "The BIOS firmware needs updating.",
      "The FSB settings have changed and are wrong.",
      "The external RAID controller is not receiving power.",
      "The CPU multiplier is set too high."
    ],
    correct: 2,
    explanation: "The loss of the RAID controller can be caused by the external RAID controller not receiving power, incorrect BIOS settings, failure of the RAID controller or incorrect drivers for the RAID controller."
  },
  {
    question: "54. A customer brings in a laptop with a touch screen that is not working correctly. The touch screen either does not respond at all or provides unusual or inaccurate responses. What is a possible cause for such behavior?",
    options: [
      "The battery is not seated properly.",
      "The DC jack is not grounded or is loose.",
      "The digitizer is faulty.",
      "Too many apps are open."
    ],
    correct: 2,
    explanation: "A touch screen that is unresponsive or inaccurate can be caused by dirt or grease on the screen, the screen protector, or apps consuming too many resources. The digitizer is the component that handles touch input, so a faulty digitizer is a likely hardware cause."
  },
  {
    question: "55. What are two security risks associated with sharing printers in a corporate environment? (Choose two.)",
    options: [
      "user authentication",
      "cached files",
      "document viewing in the print queue",
      "dumpster diving",
      "shoulder surfing"
    ],
    correct: [
      0,
      1
    ],
    explanation: "Three security concerns related to shared printers include (1) cached print files could contain sensitive data; (2) user authentication is needed to control access to the printer; and (3) print jobs could be read by others, intercepted, copied, or modified. Although the names of documents can be viewed in the print queue, document viewing is not possible. Dumpster diving and shoulder surfing are security concerns whether the printer is shared or not."
  },
  {
    question: "56. Which change management process component is concerned with the business processes that are affected by changes?",
    options: [
      "assessment",
      "approval",
      "implementation",
      "identification"
    ],
    correct: 0,
    explanation: "There are several change management process components that help changes, installations, and upgrades go more easily. The assessment component identifies the business processes that are affected and the costs and resources required."
  },
  {
    question: "57. Match the problem to the possible solution. (Not all options are used.)",
    options: [
      "Distribute the toner more evenly within the cartridge.",
      "Manually add the printer IP address.",
      "Clean the printer.",
      "Calibrate the printer.",
      "Move the printer to a less-humid location.",
      "The printer is connected to the wrong port. Modify the port."
    ],
    matches: [
      {
        problem: "Paper constantly jams",
        solution: 4
      },
      {
        problem: "Vertical lines and streaks on the paper",
        solution: 2
      },
      {
        problem: "Printer is not showing up on the list of available printers",
        solution: 1
      },
      {
        problem: "Printed colors are different from screen colors",
        solution: 3
      },
      {
        problem: "Print jobs are sent but never print",
        solution: 5
      }
    ],
    explanation: "The correct matches are: Paper constantly jams (Move the printer to a less-humid location, as high humidity can cause paper jams). Vertical lines and streaks on the paper (Clean the printer, as this can often be caused by debris or contamination). Printer is not showing up on the list of available printers (Manually add the printer IP address, in case of discovery issues). Printed colors are different from screen colors (Calibrate the printer). Print jobs are sent but never print (The printer is connected to the wrong port. Modify the port, a common issue when setting up shared printers)."
  },
  {
    question: "58. A computer technician is installing a RAID. If the RAID uses mirroring and striping, which RAID level is the technician using?",
    options: [
      "10",
      "5",
      "1",
      "8"
    ],
    correct: 0,
    explanation: "RAID 10 (or 0+1) uses both mirroring and striping."
  },
  {
    question: "59. A computer technician is installing a RAID. If the RAID uses mirroring, which RAID level is the technician using?",
    options: [
      "1",
      "6",
      "5",
      "3"
    ],
    correct: 0,
    explanation: "RAID 1 uses mirroring."
  },
  {
    question: "60. A computer technician is installing a RAID. If the RAID uses striping with parity, which RAID level is the technician using?",
    options: [
      "5",
      "6",
      "1",
      "4"
    ],
    correct: 0,
    explanation: "RAID 5 uses striping with parity."
  },
  {
    question: "61. A computer technician is installing a RAID. If the RAID uses striping, which RAID level is the technician using?",
    options: [
      "0",
      "6",
      "5",
      "2"
    ],
    correct: 0,
    explanation: "RAID 0 uses striping."
  },
  {
    question: "62. A computer technician is installing a RAID. If the RAID uses striping with double parity, which RAID level is the technician using?",
    options: [
      "6",
      "1",
      "5",
      "7"
    ],
    correct: 0,
    explanation: "RAID 6 uses striping with double parity. "
  },
  {
    question: "63. A technician is upgrading many PCs used within the company. How should the technician dispose of an old battery?",
    options: [
      "Throw it away.",
      "Take it to the garbage dump.",
      "Burn it.",
      "Recycle following local regulations."
    ],
    correct: 3,
    explanation: "Batteries often contain hazardous materials and should be recycled according to local, state, and federal regulations."
  },
  {
    question: "64. A technician is upgrading many PCs used within the company. How should the technician dispose of a broken monitor?",
    options: [
      "Bury it.",
      "Recycle following local regulations.",
      "Take it to the garbage dump.",
      "Burn it."
    ],
    correct: 1,
    explanation: "Broken monitors, especially older CRT monitors, contain hazardous materials and should be recycled according to local, state, and federal regulations."
  },
  {
    question: "65. A technician is upgrading many PCs used within the company. How should the technician dispose of an old power supply?",
    options: [
      "Burn it.",
      "Take it to the garbage dump.",
      "Recycle following local regulations.",
      "Bury it."
    ],
    correct: 2,
    explanation: "Power supplies contain electronic components and potentially hazardous materials, and should be recycled according to local regulations."
  },
  {
    question: "66. A technician is upgrading many PCs used within the company. How should the technician dispose of old RAM?",
    options: [
      "Destroy it with a hammer.",
      "Burn it.",
      "Bury it.",
      "Recycle following local regulations."
    ],
    correct: 3,
    explanation: "RAM is considered e-waste and should be recycled following local regulations, as it contains precious metals and other components."
  },
  {
    question: "68. A technician is upgrading many PCs used within the company. How should the technician dispose of an old hard drive?",
    options: [
      "Seal in a cardboard box.",
      "Give it to your neighbor.",
      "Destroy it with a hammer.",
      "Recycle following local regulations."
    ],
    correct: 3,
    explanation: "Hard drives contain both electronic waste and sensitive data. They should be securely erased or physically destroyed (like destroying with a hammer or degaussing) **before** being recycled, following local regulations."
  },
  {
    question: "67. A technician is upgrading many PCs used within the company. How should the technician dispose of an old motherboard?",
    options: [
      "Seal in a plastic bag before putting in the garbage.",
      "Recycle following local regulations.",
      "Give it to your neighbor.",
      "Destroy it with a hammer."
    ],
    correct: 1,
    explanation: "Motherboards are considered e-waste and contain components that need proper disposal, so they should be recycled following local regulations."
  },
  {
    question: "69. After continuous morning use, a computer suddenly reboots without the intervention of the user. What are the two most likely hardware parts that could cause this problem? (Choose two.)",
    options: [
      "CPU",
      "hard drive",
      "RAID",
      "power supply",
      "BIOS",
      "wireless NIC"
    ],
    correct: [
      0,
      3
    ],
    explanation: "Random reboots, especially after continuous use, are often related to heat issues (pointing to the CPU/cooling system) or power problems (pointing to the Power Supply)."
  },
  {
    question: "70. A technician has been called in to investigate a problem with the computer rebooting randomly throughout the day. What two pieces of hardware could cause this problem? (Choose two.)",
    options: [
      "power supply",
      "surge strip",
      "ROM",
      "wireless NIC",
      "motherboard",
      "CPU"
    ],
    correct: [
      0,
      5
    ],
    explanation: "Random reboots are often caused by overheating (related to the CPU/cooling) or power issues (related to the Power Supply)."
  },
  {
    question: "71. For two days in a row, a user has noticed that the computer reboots several times before it eventually starts. What are two suspect components? (Choose two.)",
    options: [
      "CPU",
      "power supply",
      "BIOS",
      "ROM",
      "wireless NIC",
      "motherboard"
    ],
    correct: [
      1,
      5
    ],
    explanation: "A computer rebooting multiple times before starting (sometimes called a boot loop) can indicate issues with the power delivery or core components like the motherboard or power supply. Overheating (CPU) is also a possibility, but power/motherboard issues are common in boot failures."
  },
  {
    question: "72. While a user is working on a spreadsheet, the computer reboots. What are two components that could cause this issue? (Choose two.)",
    options: [
      "power supply",
      "ROM",
      "BIOS",
      "RAID",
      "CPU",
      "wireless NIC"
    ],
    correct: [
      0,
      4
    ],
    explanation: "Random reboots are frequently caused by power supply failures or overheating, which affects the CPU."
  },
  {
    question: "73. A client packet is received by a server. The packet has a destination port number of 137. What service application is the client requesting?",
    options: [
      "NetBIOS (NetBT)",
      "SMB/CIFS",
      "HTTPS",
      "SLP"
    ],
    correct: 0,
    explanation: "Port 137 is used by NetBIOS Name Service (NetBT)."
  },
  {
    question: "74. A client packet is received by a server. The packet has a destination port number of 22. What service application is the client requesting?",
    options: [
      "SMB/CIFS",
      "HTTPS",
      "SLP",
      "SSH"
    ],
    correct: 3,
    explanation: "Port 22 is used by Secure Shell (SSH)."
  },
  {
    question: "75. A client packet is received by a server. The packet has a destination port number of 143. What service application is the client requesting?",
    options: [
      "IMAP",
      "SMB/CIFS",
      "HTTPS",
      "SLP"
    ],
    correct: 0,
    explanation: "Port 143 is used by Internet Message Access Protocol (IMAP)."
  },
  {
    question: "76. A client packet is received by a server. The packet has a destination port number of 23. What service application is the client requesting?",
    options: [
      "SMB/CIFS",
      "Telnet",
      "HTTPS",
      "SLP"
    ],
    correct: 1,
    explanation: "Port 23 is used by Telnet."
  },
  {
    question: "77. A client packet is received by a server. The packet has a destination port number of 161. What service application is the client requesting?",
    options: [
      "SNMP",
      "SMB/CIFS",
      "HTTPS",
      "SLP"
    ],
    correct: 0,
    explanation: "Port 161 is used by Simple Network Management Protocol (SNMP)."
  },
  {
    question: "78. A client packet is received by a server. The packet has a destination port number of 389. What service application is the client requesting?",
    options: [
      "SMB/CIFS",
      "HTTPS",
      "SLP",
      "LDAP"
    ],
    correct: 3,
    explanation: "Port 389 is used by Lightweight Directory Access Protocol (LDAP)."
  },
  {
    question: "79. A client packet is received by a server. The packet has a destination port number of 25. What service application is the client requesting?",
    options: [
      "SMB/CIFS",
      "HTTPS",
      "SMTP",
      "SLP"
    ],
    correct: 2,
    explanation: "Port 25 is used by Simple Mail Transfer Protocol (SMTP)."
  },
  {
    question: "80. A client packet is received by a server. The packet has a destination port number of 427. What service application is the client requesting?",
    options: [
      "SLP",
      "SMB/CIFS",
      "SMTP",
      "DNS"
    ],
    correct: 0,
    explanation: "Port 427 is used by Service Location Protocol (SLP)."
  },
  {
    question: "81. A client packet is received by a server. The packet has a destination port number of 53. What service application is the client requesting?",
    options: [
      "SMTP",
      "DHCP",
      "TFTP",
      "DNS"
    ],
    correct: 3,
    explanation: "Port 53 is used by Domain Name System (DNS)."
  },
  {
    question: "82. Which is the compressed format of the IPv6 address 2001:0db8:0000:0000:0000:a0b0:0008:0001?",
    options: [
      "2001:db80:0:1::80:1",
      "2001:db8::a0b0:8:1",
      "2001:db8::ab8:1:0:1000",
      "2001:db80:::1::80:1"
    ],
    correct: 1,
    explanation: "The compressed format is achieved by removing leading zeros in each hextet (e.g., 0db8 becomes db8) and replacing a single contiguous sequence of all-zero hextets with a double colon (::). The address 2001:0db8:0000:0000:0000:a0b0:0008:0001 compresses to 2001:db8::a0b0:8:1."
  },
  {
    question: "83. Which is the compressed format of the IPv6 address fe80:09ea:0000:2200:0000:0000:0fe0:0290?",
    options: [
      "fe80:9ea:0:2200::fe0:290",
      "fe80:9:20::b000:290",
      "fe80:9ea0::2020:0:bf:e0:9290",
      "fe80:9ea0::2020::bf:e0:9290"
    ],
    correct: 0,
    explanation: "The address fe80:09ea:0000:2200:0000:0000:0fe0:0290 compresses to fe80:9ea:0:2200::fe0:290. Leading zeros are removed (09ea becomes 9ea, 0fe0 becomes fe0, 0290 becomes 290). The sequence of three zero hextets (0000:0000:0000) is reduced to a double colon (::). Note that the first 0000 is not included in the '::' because the '::' can only be used once."
  },
  {
    question: "84. Which is the compressed format of the IPv6 address 2002:0042:0010:c400:0000:0000:0000:0909?",
    options: [
      "200:420:110:c4b::910:0:90",
      "2002:4200::25:1090:0:99",
      "2002:42::25:1090:0:99",
      "2002:42:10:c400::909"
    ],
    correct: 3,
    explanation: "The address 2002:0042:0010:c400:0000:0000:0000:0909 compresses to 2002:42:10:c400::909. Leading zeros are removed (0042 becomes 42, 0010 becomes 10, 0909 becomes 909). The sequence of three zero hextets (0000:0000:0000) is reduced to a double colon (::)."
  },
  {
    question: "85. Which is the compressed format of the IPv6 address 2002:0420:00c4:1008:0025:0190:0000:0990?",
    options: [
      "2002:4200::25:1090:0:99",
      "2002:420:c4:1008:25:190::990",
      "2002:42:10:c400::909",
      "2002:42::25:1090:0:99"
    ],
    correct: 1,
    explanation: "The address 2002:0420:00c4:1008:0025:0190:0000:0990 compresses to 2002:420:c4:1008:25:190:0:990. Leading zeros are removed (0420 becomes 420, 00c4 becomes c4, 0025 becomes 25, 0190 becomes 190, 0000 becomes 0, 0990 becomes 990). The double colon (::) is not used as there is only a single zero hextet, not a contiguous sequence of two or more."
  },
  {
    question: "86. Which is the compressed format of the IPv6 address 2001:0db8:0000:0000:0ab8:0001:0000:1000?",
    options: [
      "2001:db8::a0b0:8:1",
      "2001:db8:1::ab8:0:1",
      "2001:db8:0:1::8:1",
      "2001:db8::ab8:1:0:1000"
    ],
    correct: 3,
    explanation: "The address 2001:0db8:0000:0000:0ab8:0001:0000:1000 compresses to 2001:db8::ab8:1:0:1000. Leading zeros are removed (0db8 becomes db8, 0ab8 becomes ab8, 0001 becomes 1, 0000 becomes 0, 1000 stays 1000). The contiguous sequence of two zero hextets (0000:0000) is replaced by a double colon (::). The single zero hextet near the end is reduced to '0'."
  },
  {
    question: "87. Which is the compressed format of the IPv6 address fe80:0000:0000:0000:0220:0b3f:f0e0:0029?",
    options: [
      "fe80::220:b3f:f0e0:29",
      "fe80:9ea0::2020:0:bf:e0:9290",
      "fe80:9ea:0:2200::fe0:290",
      "fe80:9ea0::2020::bf:e0:9290"
    ],
    correct: 0,
    explanation: "The address fe80:0000:0000:0000:0220:0b3f:f0e0:0029 compresses to fe80::220:b3f:f0e0:29. Leading zeros are removed (0220 becomes 220, 0b3f becomes b3f, 0029 becomes 29). The contiguous sequence of three zero hextets (0000:0000:0000) is reduced to a double colon (::)."
  },
  {
    question: "88. Which is the compressed format of the IPv6 address fe80:9ea0:0000:2020:0000:00bf:00e0:9290?",
    options: [
      "fe80:9:20::b000:290",
      "fe80:9ea:0:2200::fe0:290",
      "fe80:9ea0::2020:0:bf:e0:9290",
      "fe80::0220:0b3f:f0e0:0029"
    ],
    correct: 2,
    explanation: "The address fe80:9ea0:0000:2020:0000:00bf:00e0:9290 compresses to fe80:9ea0::2020:0:bf:e0:9290. The longest contiguous sequence of all-zero hextets is one '0000', and there are two such strings separated by '2020'. The convention is to use '::' to replace the leftmost one, and reduce the second '0000' to '0'. fe80:9ea0::2020:0:bf:e0:9290."
  },
  {
    question: "89. What ACPI power state describes when the CPU and RAM are off and the contents of RAM have been saved to a temporary file on the hard drive?",
    options: [
      "S4",
      "S1",
      "S2",
      "S3"
    ],
    correct: 0,
    explanation: "S4 (Hibernate) is the power state where the CPU and RAM are off, and the contents of RAM are saved to the hard drive (hibernation file)."
  },
  {
    question: "90. What ACPI power state describes when the CPU and RAM are still receiving power but unused devices are powered down?",
    options: [
      "S1",
      "S2",
      "S3",
      "S4"
    ],
    correct: 0,
    explanation: "S1 (Sleep/Power on Suspend) is the power state where the CPU and RAM are still receiving power, but unused devices are powered down. It's a low latency sleep state."
  },
  {
    question: "91. What ACPI power state describes when the CPU is off, but the RAM is refreshed?",
    options: [
      "S1",
      "S2",
      "S3",
      "S4"
    ],
    correct: 2,
    explanation: "S3 (Suspend to RAM/Standby) is the power state where the CPU is off, but the RAM is kept powered and refreshed. It's a deep sleep state with quick wake-up."
  },
  {
    question: "92. What ACPI power state describes when the computer is off?",
    options: [
      "S1",
      "S2",
      "S3",
      "S5"
    ],
    correct: 3,
    explanation: "S5 (Soft Off/Shutdown) is the power state where the computer is off and consumes almost no power. The OS is shut down, and the system context is not preserved."
  },
  {
    question: "93. What ACPI power state describes when the CPU is off and the RAM is set to a slow refresh rate, often called suspend mode?",
    options: [
      "S4",
      "S2",
      "S3",
      "S5"
    ],
    correct: 2,
    explanation: "S3 (Suspend to RAM/Standby) is the power state where the CPU is off, but the RAM is kept powered and refreshed (though often described with a reduced or slow refresh rate for power saving). It is often called suspend mode."
  },
  {
    question: "94. What ACPI power state describes when the computer is on and the CPU is running?",
    options: [
      "S0",
      "S4",
      "S3",
      "S5"
    ],
    correct: 0,
    explanation: "S0 (Working) is the power state where the computer is on and fully operational, with the CPU running."
  },
  {
    question: "95. A reporter is trying to print several high resolution photographs but the color laser printer is going extremely slowly. What should the technician do to resolve the issue?",
    options: [
      "Rewind the ribbon.",
      "Connect the printer using wireless.",
      "Install a USB hub.",
      "Add more RAM to the printer.",
      "Update the BIOS."
    ],
    correct: 3,
    explanation: "High-resolution graphics and photographs result in large print jobs. Adding more RAM to the printer allows it to process the entire job more efficiently, speeding up the printing process. Rewinding the ribbon is for impact printers. Connecting wirelessly or installing a USB hub is unlikely to be the primary cause of slow printing of large files. Updating the BIOS is not printer-related."
  },
  {
    question: "96. A new printer has just been installed deep in a mine. When test pages are printed, the paper constantly jams. What should the technician do to resolve the issue?",
    options: [
      "Move the printer to a less-humid location.",
      "Clean the printer.",
      "Connect the printer using wireless.",
      "Install a USB hub.",
      "Update the BIOS."
    ],
    correct: 0,
    explanation: "Paper jams are commonly caused when the paper being used is dirty, affected by humidity, or is the wrong type of paper for the printer. A mine is likely a cool, damp (high humidity) environment, which is a common cause of paper jams."
  },
  {
    question: "97. A user complains that recently every printed document has vertical lines and streaks on the paper. What should the technician do to resolve the issue?",
    options: [
      "Distribute the toner more evenly within the cartridge.",
      "Clean the printer.",
      "Connect the printer using wireless.",
      "Install a USB hub.",
      "Update the BIOS."
    ],
    correct: 1,
    explanation: "Vertical lines and streaks are often caused by debris, dirt, or foreign matter on internal printer components, which can be fixed by cleaning the printer."
  },
  {
    question: "98. A school is installing a new shared printer but the printer is not showing up on the list of available printers. What should the technician do to resolve the issue?",
    options: [
      "Reset the page counter.",
      "Manually add the printer IP address.",
      "Connect the printer using wireless.",
      "Install a USB hub.",
      "Update the BIOS."
    ],
    correct: 1,
    explanation: "If a shared printer is not automatically discovered, manually adding its IP address is a standard troubleshooting step to establish a connection."
  },
  {
    question: "99. Employees are complaining that they send print jobs to a newly installed printer but the print jobs never print. What should the technician do to resolve the issue?",
    options: [
      "The printer is connected to the wrong port. Modify the port.",
      "Check the vibration of the crystals.",
      "Connect the printer using wireless.",
      "Install a USB hub.",
      "Update the BIOS."
    ],
    correct: 0,
    explanation: "A common cause of print jobs failing to print, even when sent, is the printer being configured to use the wrong port (e.g., trying to print to a network port when connected via USB, or vice versa)."
  },
  {
    question: "100. Users have noticed that the colors on their printed documents are different from the colors that they see on their computer screens. What should the technician do to resolve the issue?",
    options: [
      "Install a USB hub.",
      "Reset the page counter.",
      "Check the vibration of the crystals.",
      "Connect the printer using wireless.",
      "Calibrate the printer."
    ],
    correct: 4,
    explanation: "Color differences between the screen and printout indicate a need for color calibration, which adjusts the printer's color output to match industry standards or the display's profile."
  }
];
