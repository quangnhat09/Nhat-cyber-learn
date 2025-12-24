export const courses = [
  /* ================ */
  /*  PHISHING EMAIL  */
  /* ================ */
  {
    id: "phishing-awareness",
    title: "Phishing Awareness",
    description: "Learn how phishing emails work and how to detect them.",
    details: {
      level: "Beginner",
      duration: 600
    },
    learnersCount: 1240,

    learningObjectives: [
      "Understand phishing emails",
      "Identify red flags",
      "Avoid common phishing attacks"
    ],

    videos: [
      {
        id: "phishing-intro",
        title: "Phishing Email",
        youtubeId: "XBkzBrXlle0",
        durationSec: 408
      },
      {
        id: "spot-phishing",
        title: "How to Spot a Phishing Email",
        youtubeId: "iHetr8xTWIU",
        durationSec: 300
      },
      {
        id: "avoid-phishing",
        title: "Recognize and Avoid Phishing Email",
        youtubeId: "Yz0PnAkeRiI",
        durationSec: 300
      }
    ],

    quizzes: [
      {
        id: "phishing-quiz",
        title: "Phishing Basics Quiz",
        questions: [
          {
            id: "q1",
            text: "What is phishing?",
            choices: [
              "A fishing technique",
              "A cyber attack using fake emails",
              "A virus",
              "A firewall"
            ],
            answer: 1
          }
        ]
      }
    ],

    finalTest: {
      title: "Final Assessment"
    }
  },

  /* =================== */
  /*  MALWARE AWARENESS  */
  /* =================== */

  {
    id: "malware-awareness",
    title: "Malware Awareness",
    description: "Understand malware types, how infections happen, and prevention.",
    details: {
      level: "Beginner",
      duration: 900
    },
    learnersCount: 980,

    learningObjectives: [
      "Understand what malware is",
      "Recognize common malware types",
      "Learn how to avoid malware infections"
    ],

    videos: [
      {
        id: "malware-intro",
        title: "What Is Malware?",
        youtubeId: "NMYbkzjI5EY",
        durationSec: 360
      },
      {
        id: "malware-types",
        title: "Common Types of Malware",
        youtubeId: "YNaeCKcA8Pc",
        durationSec: 420
      }
    ],

    quizzes: [
      {
        id: "malware-quiz",
        title: "Malware Basics Quiz",
        questions: [
          {
            id: "q1",
            text: "Which of the following is malware?",
            choices: [
              "Antivirus",
              "Trojan Horse",
              "Firewall",
              "VPN"
            ],
            answer: 1
          }
        ]
      }
    ],

    finalTest: {
      title: "Final Malware Assessment"
    }
  },

  /* ================== */
  /*  NETWORK SECURITY  */
  /* ================== */

  {
    id: "network-security",
    title: "Network Security",
    description: "Learn the fundamentals of cryptography, network security concepts, and common attacks.",
    details: {
      level: "Beginner",
      duration: 1200
    },
    learnersCount: 760,

    learningObjectives: [
      "Understand cryptography and network security basics",
      "Learn the CIA Triad",
      "Understand OSI Security Architecture",
      "Recognize common security attacks"
    ],

    videos: [
      {
        id: "network-intro",
        title: "Introduction to Cryptography and Network Security",
        youtubeId: "JoeiLuFNBc4",
        durationSec: 600
      },
      {
        id: "cia-triad",
        title: "CIA Triad",
        youtubeId: "gx0vlRpdFnc",
        durationSec: 300
      },
      {
        id: "osi-security",
        title: "The OSI Security Architecture",
        youtubeId: "UG26SS9pjwE",
        durationSec: 420
      },
      {
        id: "security-attacks",
        title: "Security Attacks",
        youtubeId: "yIm0Ol9Dg4Y",
        durationSec: 360
      }
    ],

    quizzes: [
      {
        id: "network-security-quiz",
        title: "Network Security Basics Quiz",
        questions: [
          {
            id: "q1",
            text: "What does CIA stand for in network security?",
            choices: [
              "Central Intelligence Agency",
              "Confidentiality, Integrity, Availability",
              "Cybersecurity, Information, Access",
              "Control, Inspection, Authorization"
            ],
            answer: 1
          }
        ]
      }
    ],

    finalTest: {
      title: "Final Network Security Assessment"
    }
  }
];
