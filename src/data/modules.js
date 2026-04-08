export const modules = [
  {
    slug: 'macbook',
    title: 'MacBook',
    accent: 'Aurora Silver',
    summary:
      'Performance, macOS workflow, unified memory, and practical buying guidance.',
    fact:
      'Apple Silicon improves efficiency by combining CPU, GPU, and memory into one platform.',
    learnPoints: [
      {
        title: 'Hardware Basics',
        items: [
          'Chip families like M1, M2, and M3 affect editing and multitasking speed.',
          'Unified memory supports smoother workflows across apps.',
          'Battery life and display quality matter for students and creators.',
        ],
      },
      {
        title: 'macOS Workflow',
        items: [
          'Finder, Spotlight, and Mission Control improve daily productivity.',
          'Time Machine helps with backups and recovery.',
          'iCloud sync helps keep files available across devices.',
        ],
      },
      {
        title: 'Buying Guide',
        items: [
          '8GB or 16GB memory choices depend on your workload.',
          'MacBook Air suits portability while Pro suits sustained heavy tasks.',
          'Warranty and student pricing should be compared before purchase.',
        ],
      },
    ],
    videos: [
      { title: 'MacBook Buying Guide', src: 'https://www.youtube.com/embed/H71IxqmCfxQ' },
      { title: 'macOS Tips', src: 'https://www.youtube.com/embed/0VUL10yBNCI' },
    ],
    gallery: [
      {
        src: '/media/teardown.jpg',
        alt: 'MacBook internal hardware',
        caption: 'MacBook internal component layout',
      },
      {
        src: '/media/pic.jpg',
        alt: 'Laptop productivity setup',
        caption: 'Connected productivity ecosystem',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'Current operating system used on MacBook models?',
        options: ['iOS', 'macOS', 'watchOS', 'AppleOS'],
        answer: 'macOS',
      },
      {
        id: 'q2',
        prompt: 'Which chip series replaced Intel in MacBooks?',
        options: ['A-Series', 'M-Series', 'Z-Series', 'T-Series'],
        answer: 'M-Series',
      },
      {
        id: 'q3',
        prompt: 'Automatic backup utility in macOS?',
        options: ['Disk Utility', 'Finder Sync', 'Time Machine', 'Keychain'],
        answer: 'Time Machine',
      },
      {
        id: 'q4',
        prompt: 'Feature that uses iPad as a second display?',
        options: ['Handoff', 'AirDrop', 'Sidecar', 'Continuity Cam'],
        answer: 'Sidecar',
      },
    ],
  },
  {
    slug: 'smartphone',
    title: 'Smartphone',
    accent: 'Electric Coral',
    summary:
      'Displays, performance, cameras, batteries, and practical buying advice.',
    fact:
      'Smartphone performance depends on chipset optimization, thermal control, and battery management.',
    learnPoints: [
      {
        title: 'Display and Performance',
        items: [
          'AMOLED panels and high refresh rates improve visual quality.',
          'Processor and RAM affect gaming and multitasking speed.',
          'Thermal control keeps performance stable over time.',
        ],
      },
      {
        title: 'Camera and Battery',
        items: [
          'Sensor size and stabilization affect image quality.',
          'Battery endurance depends on screen, apps, and network usage.',
          'Charging speed depends on both device and charger support.',
        ],
      },
      {
        title: 'Buying Checklist',
        items: [
          'Choose the correct budget segment first.',
          'Check software update policy and service support.',
          'Compare storage options and 5G band support.',
        ],
      },
    ],
    videos: [
      {
        title: 'Smartphone Buying Basics',
        src: 'https://www.youtube.com/embed/Y9JF_yYTNlw?si=36B0aR3EfNg0fF2M',
      },
      {
        title: 'Performance and Camera Guide',
        src: 'https://www.youtube.com/embed/NXleWjZQTEc?si=s3q4QMruNTS69Gsa',
      },
    ],
    gallery: [
      {
        src: '/media/iphone.png',
        alt: 'Smartphone ecosystem',
        caption: 'Modern smartphone ecosystem',
      },
      {
        src: '/media/s24.jpg',
        alt: 'Flagship smartphone',
        caption: 'Flagship smartphone example',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'Which display type generally gives deeper blacks?',
        options: ['LCD TN', 'IPS LCD', 'AMOLED', 'CRT'],
        answer: 'AMOLED',
      },
      {
        id: 'q2',
        prompt: 'What primarily affects multitasking speed?',
        options: ['Phone color', 'Processor and RAM', 'Wallpaper', 'Ringtone'],
        answer: 'Processor and RAM',
      },
      {
        id: 'q3',
        prompt: 'OIS in cameras means:',
        options: [
          'Optical Internet Sync',
          'Online Image Sharing',
          'Optical Image Stabilization',
          'Output Image Sensor',
        ],
        answer: 'Optical Image Stabilization',
      },
      {
        id: 'q4',
        prompt: 'Which factor most affects battery endurance?',
        options: [
          'Screen + apps + network usage',
          'Font style',
          'SIM card color',
          'Icon shape',
        ],
        answer: 'Screen + apps + network usage',
      },
    ],
  },
  {
    slug: 'printers',
    title: 'Printers',
    accent: 'Citrus Gold',
    summary:
      'Printer types, running cost, office usage, and home buying decisions.',
    fact:
      'Printer cost should include the machine price plus long-term ink or toner expenses.',
    learnPoints: [
      {
        title: 'Printer Types',
        items: [
          'Inkjet is useful for color-heavy home printing.',
          'Laser printers are better for fast office text printing.',
          'All-in-one printers can print, scan, and copy.',
        ],
      },
      {
        title: 'Cost and Performance',
        items: [
          'Pages per minute helps compare speed.',
          'Toner or cartridge yield affects running cost.',
          'Duty cycle helps estimate safe monthly volume.',
        ],
      },
      {
        title: 'Setup and Buying',
        items: [
          'Check Wi-Fi, mobile print, and USB support.',
          'Choose color or monochrome based on need.',
          'Verify cartridge availability and service support.',
        ],
      },
    ],
    videos: [
      {
        title: 'Printer Buying Guide',
        src: 'https://www.youtube.com/embed/r4GI6JXXcVg?si=e7yxzl7MmLSp9lDa',
      },
      {
        title: 'Printer Setup Basics',
        src: 'https://www.youtube.com/embed/JEVurb1uVFA?si=vhHNN9IiQRqGxABU',
      },
    ],
    gallery: [
      {
        src: '/media/epson.jpg',
        alt: 'Printer with connected devices',
        caption: 'Home and office printer setup',
      },
      {
        src: '/media/printer.jpg',
        alt: 'Printer workspace',
        caption: 'Printer workspace overview',
      },
    ],
    quiz: [
      {
        id: 'q1',
        prompt: 'Which printer type is usually faster for office text printing?',
        options: ['Dot-matrix', 'Laser', 'Thermal receipt', 'Plotter'],
        answer: 'Laser',
      },
      {
        id: 'q2',
        prompt: 'PPM stands for:',
        options: ['Print Pixel Mode', 'Paper Print Metric', 'Page Power Measure', 'Pages Per Minute'],
        answer: 'Pages Per Minute',
      },
      {
        id: 'q3',
        prompt: 'An all-in-one printer can usually:',
        options: ['Print only', 'Print, scan, and copy', 'Game streaming', '3D print'],
        answer: 'Print, scan, and copy',
      },
      {
        id: 'q4',
        prompt: 'Which feature is useful for cable-free placement?',
        options: ['VGA', 'PS/2', 'FireWire', 'Wi-Fi connectivity'],
        answer: 'Wi-Fi connectivity',
      },
    ],
  },
]

export function findModuleByPath(path) {
  return modules.find(
    (item) => path === `/learn/${item.slug}` || path === `/quiz/${item.slug}`,
  )
}
