// Cybersecurity journey questions
window.journeyData = {
    level1: {
        title: "Awareness & Emotion",
        questions: [
            {
                id: "L1Q1",
                question: "How do you feel about your future right now?",
                options: [
                    { text: "Curious and excited" },
                    { text: "Unsure or stressed" },
                    { text: "Neutral, just exploring" }
                ]
            },
            {
                id: "L1Q2",
                question: "Have you heard of cybersecurity before today?",
                options: [
                    { text: "Yes, I know a bit about it" },
                    { text: "I've heard the term but don't know much" },
                    { text: "No, this is new to me" }
                ]
            }
        ]
    },
    level2: {
        title: "Interest & Curiosity",
        questions: [
            {
                id: "L2Q1",
                question: "What sounds most interesting to you?",
                options: [
                    { text: "Protecting people and systems from hackers" },
                    { text: "Understanding how technology works" },
                    { text: "Solving puzzles and mysteries" },
                    { text: "I'm not sure yet" }
                ]
            },
            {
                id: "L2Q2",
                question: "Do you enjoy working with technology?",
                options: [
                    { text: "Yes, I love it" },
                    { text: "Sometimes, depends on the task" },
                    { text: "Not really, but I'm open to learning" }
                ]
            }
        ]
    },
    level3: {
        title: "Skills & Learning Style",
        questions: [
            {
                id: "L3Q1",
                question: "How do you prefer to solve problems?",
                options: [
                    { text: "Hands-on, trial and error" },
                    { text: "Reading and researching first" },
                    { text: "Watching tutorials or videos" },
                    { text: "Working with others in a group" }
                ]
            },
            {
                id: "L3Q2",
                question: "What's your learning style?",
                options: [
                    { text: "Hands-on practice" },
                    { text: "Reading documentation" },
                    { text: "Video tutorials" },
                    { text: "Group discussions" },
                    { text: "Trial and error" }
                ]
            }
        ]
    },
    level4: {
        title: "Career Exploration",
        questions: [
            {
                id: "L4Q1",
                question: "Which area of cybersecurity sounds most appealing?",
                options: [
                    { text: "Ethical hacking (finding vulnerabilities)" },
                    { text: "Network security (protecting infrastructure)" },
                    { text: "Digital forensics (investigating cybercrimes)" },
                    { text: "Security analysis (monitoring threats)" },
                    { text: "I want to explore all of them" }
                ]
            },
            {
                id: "L4Q2",
                question: "What's your current experience level?",
                options: [
                    { text: "Complete beginner (no tech background)" },
                    { text: "I know the basics of computers" },
                    { text: "I have some coding experience" },
                    { text: "I'm comfortable with technology" },
                    { text: "I have IT or security experience" }
                ]
            }
        ]
    },
    level5: {
        title: "Action & Next Steps",
        questions: [
            {
                id: "L5Q1",
                question: "What's your biggest barrier to starting?",
                options: [
                    { text: "Don't know where to start" },
                    { text: "Feels too technical or hard" },
                    { text: "Not sure if it's right for me" },
                    { text: "Lack of time or resources" },
                    { text: "No barriers, I'm ready!" }
                ]
            },
            {
                id: "L5Q2",
                question: "What's one thing you can do this week?",
                options: [
                    { text: "Watch a beginner cybersecurity video" },
                    { text: "Read an article about cybersecurity careers" },
                    { text: "Try a free online security challenge" },
                    { text: "Talk to someone in the field" },
                    { text: "Research cybersecurity certifications" }
                ]
            }
        ]
    }
};
console.log('✅ questions.js loaded');