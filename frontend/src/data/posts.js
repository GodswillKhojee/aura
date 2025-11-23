export const posts = [
  {
    id: "post1",
    userId: "user1",
    campus: "chitkara",
    clubId: "gfg",
    type: "image",
    mediaUrl: "/assets/posts/hackathon-poster.jpg",
    caption: "Ready for HackFest 2025! 🚀 36 hours of non-stop coding. Who's joining? #Aura #GFG #Hackathon #CodingLife",
    likes: ["user2", "user3", "user4", "user6", "user7"],
    comments: [
      { id: "c1", userId: "user2", text: "All the best Aman! You're gonna crush it 🔥", timestamp: "2025-11-23T10:30:00Z" },
      { id: "c2", userId: "user3", text: "Let's team up! I'm working on an AI project 💪", timestamp: "2025-11-23T11:00:00Z" },
      { id: "c3", userId: "user4", text: "Count me in! ML + Web3 combo? 🤖", timestamp: "2025-11-23T11:15:00Z" }
    ],
    createdAt: "2025-11-23T10:00:00Z"
  },
  {
    id: "post2",
    userId: "user2",
    campus: "chitkara",
    clubId: "vibenz",
    type: "video",
    mediaUrl: "/assets/posts/dance-night-teaser.mp4",
    caption: "Vibenz Dance Night rehearsals! 💃✨ This Saturday is gonna be EPIC! #Vibenz #Dance #Aura #CampusLife",
    likes: ["user1", "user5", "user6", "user8"],
    comments: [
      { id: "c4", userId: "user6", text: "OMG this looks amazing! Can't wait 😍", timestamp: "2025-11-23T12:00:00Z" },
      { id: "c5", userId: "user8", text: "I'm definitely coming! Save me a spot 💃", timestamp: "2025-11-23T12:30:00Z" }
    ],
    createdAt: "2025-11-23T09:30:00Z"
  },
  {
    id: "post3",
    userId: "user3",
    campus: "chitkara",
    clubId: "gdg",
    type: "image",
    mediaUrl: "/assets/posts/firebase-workshop.jpg",
    caption: "Firebase workshop was mind-blowing! 🔥 Built a real-time chat app in 2 hours. Thanks @GDG! #GDG #Firebase #CloudComputing",
    likes: ["user1", "user2", "user4", "user7", "user9"],
    comments: [
      { id: "c6", userId: "user1", text: "Wish I could attend! Share the code? 🙏", timestamp: "2025-11-23T13:00:00Z" },
      { id: "c7", userId: "user4", text: "Firebase is so powerful! Great session 🚀", timestamp: "2025-11-23T13:20:00Z" }
    ],
    createdAt: "2025-11-23T08:00:00Z"
  },
  {
    id: "post4",
    userId: "user6",
    campus: "chitkara",
    clubId: "design",
    type: "image",
    mediaUrl: "/assets/posts/ui-design.jpg",
    caption: "Just finished designing a new mobile app UI! 🎨✨ What do you think? Feedback welcome! #UIUXDesign #Figma #DesignClub",
    likes: ["user2", "user8", "user10"],
    comments: [
      { id: "c8", userId: "user8", text: "This is gorgeous! Love the color palette 😍", timestamp: "2025-11-23T14:00:00Z" },
      { id: "c9", userId: "user10", text: "Can you design for my startup? DM me! 💼", timestamp: "2025-11-23T14:30:00Z" }
    ],
    createdAt: "2025-11-23T07:00:00Z"
  },
  {
    id: "post5",
    userId: "user4",
    campus: "chitkara",
    clubId: "datascience",
    type: "image",
    mediaUrl: "/assets/posts/ml-model.jpg",
    caption: "My ML model just achieved 97% accuracy! 🤖📊 Working on image classification for my research project. #MachineLearning #AI #DataScience",
    likes: ["user1", "user3", "user7", "user9"],
    comments: [
      { id: "c10", userId: "user3", text: "That's impressive! Which algorithm? 🧠", timestamp: "2025-11-23T15:00:00Z" },
      { id: "c11", userId: "user7", text: "Can you share the dataset? Interested! 📈", timestamp: "2025-11-23T15:30:00Z" }
    ],
    createdAt: "2025-11-23T06:00:00Z"
  },
  {
    id: "post6",
    userId: "user5",
    campus: "chitkara",
    clubId: "sports",
    type: "image",
    mediaUrl: "/assets/posts/basketball-match.jpg",
    caption: "Won the inter-college basketball championship! 🏀🏆 Team work makes the dream work! #Sports #Basketball #Champions",
    likes: ["user1", "user2", "user3", "user6", "user8", "user9"],
    comments: [
      { id: "c12", userId: "user1", text: "Congratulations champ! 🎉", timestamp: "2025-11-23T16:00:00Z" },
      { id: "c13", userId: "user2", text: "You guys were on fire! 🔥", timestamp: "2025-11-23T16:15:00Z" }
    ],
    createdAt: "2025-11-23T05:00:00Z"
  },
  {
    id: "post7",
    userId: "user7",
    campus: "chitkara",
    clubId: "blockchain",
    type: "image",
    mediaUrl: "/assets/posts/web3-project.jpg",
    caption: "Deployed my first smart contract on Ethereum! 🔗⛓️ Web3 is the future! #Blockchain #Web3 #Crypto #DeFi",
    likes: ["user1", "user3", "user4", "user10"],
    comments: [
      { id: "c14", userId: "user10", text: "This is so cool! Can you teach me? 🙏", timestamp: "2025-11-23T17:00:00Z" },
      { id: "c15", userId: "user3", text: "Let's collaborate on a DApp! 🚀", timestamp: "2025-11-23T17:30:00Z" }
    ],
    createdAt: "2025-11-23T04:00:00Z"
  },
  {
    id: "post8",
    userId: "user8",
    campus: "chitkara",
    clubId: "media",
    type: "video",
    mediaUrl: "/assets/posts/campus-vlog.mp4",
    caption: "New campus vlog is live! 📹✨ Check out the link in bio. Thanks for 50k subscribers! 🎉 #ContentCreator #Vlog #CampusLife",
    likes: ["user2", "user6", "user10"],
    comments: [
      { id: "c16", userId: "user6", text: "Loved the editing! So professional 🎬", timestamp: "2025-11-23T18:00:00Z" },
      { id: "c17", userId: "user2", text: "Congrats on 50k! Well deserved 🎊", timestamp: "2025-11-23T18:20:00Z" }
    ],
    createdAt: "2025-11-23T03:00:00Z"
  },
  {
    id: "post9",
    userId: "user9",
    campus: "chitkara",
    clubId: "cybersecurity",
    type: "image",
    mediaUrl: "/assets/posts/ctf-win.jpg",
    caption: "Won the national CTF competition! 🛡️🏆 Cybersecurity is not just a skill, it's a responsibility. #Cybersecurity #CTF #EthicalHacking",
    likes: ["user1", "user3", "user4", "user7"],
    comments: [
      { id: "c18", userId: "user1", text: "That's incredible! Teach us your ways 🔐", timestamp: "2025-11-23T19:00:00Z" },
      { id: "c19", userId: "user7", text: "Security + Blockchain = Perfect combo! 💪", timestamp: "2025-11-23T19:30:00Z" }
    ],
    createdAt: "2025-11-23T02:00:00Z"
  },
  {
    id: "post10",
    userId: "user10",
    campus: "chitkara",
    clubId: "entrepreneurship",
    type: "image",
    mediaUrl: "/assets/posts/startup-pitch.jpg",
    caption: "Just pitched my startup idea and secured seed funding! 💼🚀 Dreams do come true! #Startup #Entrepreneur #Innovation #Success",
    likes: ["user1", "user3", "user4", "user6", "user7", "user8", "user9"],
    comments: [
      { id: "c20", userId: "user1", text: "Congratulations! This is huge! 🎉", timestamp: "2025-11-23T20:00:00Z" },
      { id: "c21", userId: "user6", text: "So proud of you! Let me know if you need design help 🎨", timestamp: "2025-11-23T20:15:00Z" },
      { id: "c22", userId: "user7", text: "Need a blockchain developer? I'm in! 🔗", timestamp: "2025-11-23T20:30:00Z" }
    ],
    createdAt: "2025-11-23T01:00:00Z"
  }
];
