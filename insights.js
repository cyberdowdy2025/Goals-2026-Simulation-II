/**
 * data/insights.js
 * 
 * Contains personalized career insights and recommendations based on user responses.
 * This file provides realistic, actionable guidance for cybersecurity career paths.
 */

window.CareerInsights = {

    /**
     * Analyze all user answers and generate personalized insights
     */
    generateInsights(answers) {
        const profile = this.buildUserProfile(answers);

        return {
            mindset: this.getMindsetInsight(profile),
            learningStyle: this.getLearningStyleInsight(profile),
            careerPath: this.getCareerPathInsight(profile),
            timeline: this.getRealisticTimeline(profile),
            resources: this.getSpecificResources(profile),
            nextSteps: this.getActionableSteps(profile),
            challenges: this.getRealisticChallenges(profile)
        };
    },

    /**
     * Build user profile from answers
     */
    buildUserProfile(answers) {
        const profile = {
            emotion: '',
            awareness: '',
            interest: '',
            techInterest: '',
            problemSolving: '',
            learningStyle: '',
            securityArea: '',
            experienceLevel: '',
            barrier: '',
            nextStep: ''
        };

        answers.forEach(answer => {
            switch(answer.questionId) {
                case 'L1Q1':
                    profile.emotion = answer.answer;
                    break;
                case 'L1Q2':
                    profile.awareness = answer.answer;
                    break;
                case 'L2Q1':
                    profile.interest = answer.answer;
                    break;
                case 'L2Q2':
                    profile.techInterest = answer.answer;
                    break;
                case 'L3Q1':
                    profile.problemSolving = answer.answer;
                    break;
                case 'L3Q2':
                    profile.learningStyle = answer.answer;
                    break;
                case 'L4Q1':
                    profile.securityArea = answer.answer;
                    break;
                case 'L4Q2':
                    profile.experienceLevel = answer.answer;
                    break;
                case 'L5Q1':
                    profile.barrier = answer.answer;
                    break;
                case 'L5Q2':
                    profile.nextStep = answer.answer;
                    break;
            }
        });

        return profile;
    },

    /**
     * Get mindset insight
     */
    getMindsetInsight(profile) {
        if (profile.emotion.includes('Curious') || profile.emotion.includes('Excited')) {
            return "Your curiosity and excitement are your biggest assets. Cybersecurity rewards those who ask 'how does this work?' and 'what if I try this?' Keep that energy—it's what drives the best security professionals.";
        } else if (profile.emotion.includes('Unsure') || profile.emotion.includes('Stressed')) {
            return "Feeling uncertain is completely normal—most cybersecurity professionals started exactly where you are. The field is vast, but you don't need to know everything. Start small, be patient with yourself, and remember that confusion is just the first step toward clarity.";
        } else if (profile.emotion.includes('Neutral')) {
            return "Your balanced approach is valuable. Cybersecurity isn't just for 'hackers' or tech geniuses—it needs thoughtful, methodical people who can stay calm under pressure. Your neutral perspective will serve you well.";
        }
        return "You're at the beginning of your journey, and that's exactly where everyone starts. Give yourself permission to explore without pressure.";
    },

    /**
     * Get learning style insight
     */
    getLearningStyleInsight(profile) {
        if (profile.learningStyle.includes('Hands-on')) {
            return "You're a kinesthetic learner—you need to touch, break, and rebuild things to understand them. This is perfect for cybersecurity. Focus on virtual labs (TryHackMe, HackTheBox), set up your own home lab with VirtualBox, and get your hands dirty with real tools. Reading alone won't work for you—you need to DO.";
        } else if (profile.learningStyle.includes('Reading')) {
            return "You're a deep researcher who learns by understanding concepts thoroughly. Start with foundational books like 'The Web Application Hacker's Handbook' or 'Practical Malware Analysis.' Follow security blogs (Krebs on Security, Schneier on Security), read CVE reports, and dive into technical documentation. Your strength is understanding the 'why' behind attacks.";
        } else if (profile.learningStyle.includes('Video')) {
            return "You're a visual learner who benefits from seeing concepts demonstrated. YouTube channels like NetworkChuck, John Hammond, and LiveOverflow are perfect for you. Platforms like Cybrary and Udemy offer structured video courses. Watch walkthroughs, pause to try things yourself, and take notes with screenshots.";
        } else if (profile.learningStyle.includes('Group')) {
            return "You thrive in collaborative environments. Join Discord servers (TryHackMe, HackTheBox, Cybersecurity Club), attend local meetups or BSides conferences, and find study partners. Consider joining a Capture The Flag (CTF) team—cybersecurity is often a team sport, and your social learning style is a huge advantage.";
        } else if (profile.learningStyle.includes('Trial and error')) {
            return "You're an experimental learner who learns by breaking things and figuring out why. This is the hacker mindset. Set up isolated environments (VMs, Docker containers) where you can safely experiment. Try exploits, break intentionally vulnerable apps (DVWA, WebGoat), and don't fear failure—every error teaches you something.";
        }
        return "Experiment with different learning methods to find what clicks for you. Most people use a mix of hands-on practice, videos, and reading.";
    },

    /**
     * Get career path insight
     */
    getCareerPathInsight(profile) {
        if (profile.securityArea.includes('Ethical hacking')) {
            return {
                title: "Ethical Hacking / Penetration Testing",
                description: "You want to think like an attacker to help organizations defend better. This is one of the most exciting (and well-paid) paths in cybersecurity.",
                reality: "Reality check: Most pentesters spend years building foundational skills before landing their first role. You'll need to master networking, operating systems (especially Linux), scripting (Python, Bash), and web technologies. Entry-level roles often start in IT support or security analysis before moving into offensive security.",
                certifications: "Start with CompTIA Security+, then pursue CEH (Certified Ethical Hacker) or OSCP (Offensive Security Certified Professional). OSCP is highly respected but extremely challenging—expect 3-6 months of intense study.",
                salary: "Entry-level: $60k-$80k | Mid-level: $90k-$120k | Senior: $130k-$180k+",
                timeToEntry: "Realistic timeline: 1-2 years of focused learning and practice before landing your first security role, then 2-3 more years before specializing in pentesting."
            };
        } else if (profile.securityArea.includes('Network security')) {
            return {
                title: "Network Security / Defense",
                description: "You want to protect the infrastructure that connects everything. Network security is the backbone of cybersecurity—every organization needs it.",
                reality: "Reality check: Network security requires strong fundamentals. You'll need to deeply understand TCP/IP, routing, switching, firewalls, VPNs, and IDS/IPS systems. Many professionals start as network administrators before specializing in security.",
                certifications: "Start with CompTIA Network+, then Security+, then Cisco CCNA. For specialization, pursue CCNP Security or Palo Alto Networks certifications.",
                salary: "Entry-level: $55k-$75k | Mid-level: $80k-$110k | Senior: $120k-$160k+",
                timeToEntry: "Realistic timeline: 6-12 months to learn networking basics, then 1-2 years to land an entry-level network or security role."
            };
        } else if (profile.securityArea.includes('Digital forensics')) {
            return {
                title: "Digital Forensics / Incident Response",
                description: "You want to be a cyber detective—investigating breaches, analyzing malware, and uncovering evidence. This path combines technical skills with investigative thinking.",
                reality: "Reality check: Forensics requires patience and attention to detail. You'll spend hours analyzing logs, memory dumps, and disk images. Many forensics professionals come from IT backgrounds or law enforcement. Entry-level roles often involve SOC (Security Operations Center) work first.",
                certifications: "Start with CompTIA Security+, then pursue GCFE (GIAC Certified Forensic Examiner) or EnCE (EnCase Certified Examiner). Consider CHFI (Computer Hacking Forensic Investigator).",
                salary: "Entry-level: $60k-$80k | Mid-level: $85k-$115k | Senior: $120k-$170k+",
                timeToEntry: "Realistic timeline: 1-2 years to build foundational IT and security skills, then specialize in forensics. Many start in SOC analyst roles."
            };
        } else if (profile.securityArea.includes('Security analysis')) {
            return {
                title: "Security Analysis / SOC Analyst",
                description: "You want to monitor, detect, and respond to threats in real-time. SOC analysts are the front line of defense for organizations.",
                reality: "Reality check: This is one of the most accessible entry points into cybersecurity. You'll work shifts (including nights/weekends), monitor SIEM dashboards, investigate alerts, and escalate incidents. It can be repetitive, but it's excellent experience and opens doors to other security roles.",
                certifications: "Start with CompTIA Security+, then pursue CySA+ (Cybersecurity Analyst) or GCIA (GIAC Certified Intrusion Analyst). Learn SIEM tools like Splunk or QRadar.",
                salary: "Entry-level: $50k-$70k | Mid-level: $75k-$100k | Senior: $105k-$140k+",
                timeToEntry: "Realistic timeline: 6-12 months of focused study and labs, then apply for junior SOC analyst roles. This is the fastest path into cybersecurity."
            };
        } else {
            return {
                title: "Exploring Multiple Paths",
                description: "You're smart to explore before committing. Cybersecurity has many specializations, and trying different areas helps you find your fit.",
                reality: "Reality check: It's okay not to know exactly what you want yet. Most professionals try several roles before finding their niche. Start with foundational skills (networking, Linux, scripting) that apply to all paths, then specialize once you discover what excites you.",
                certifications: "Start with CompTIA Security+ as a foundation. It covers all major areas and is widely recognized. From there, choose based on what interests you most.",
                salary: "Varies by specialization, but cybersecurity generally pays well. Entry-level roles start around $50k-$70k, with significant growth potential.",
                timeToEntry: "Realistic timeline: 6-12 months to build foundational skills, then 1-2 years to land your first security role."
            };
        }
    },

    /**
     * Get realistic timeline
     */
    getRealisticTimeline(profile) {
        let timeline = [];

        if (profile.experienceLevel.includes('Complete beginner')) {
            timeline = [
                { phase: "Months 1-3", goal: "Build IT fundamentals", tasks: "Learn basic networking, how computers work, command line basics (Windows & Linux). Free resources: Professor Messer videos, Codecademy." },
                { phase: "Months 4-6", goal: "Introduction to security", tasks: "Study for CompTIA Security+ (even if you don't take the exam yet). Learn about common attacks, encryption, and security principles." },
                { phase: "Months 7-12", goal: "Hands-on practice", tasks: "Complete TryHackMe beginner paths, set up a home lab, practice with security tools. Build a portfolio of projects." },
                { phase: "Year 2", goal: "First security role", tasks: "Apply for junior SOC analyst, IT security, or help desk roles. Get Security+ certified. Network on LinkedIn and attend local meetups." }
            ];
        } else if (profile.experienceLevel.includes('basics')) {
            timeline = [
                { phase: "Months 1-3", goal: "Security foundations", tasks: "Study for Security+ certification. Learn about threats, vulnerabilities, and security controls." },
                { phase: "Months 4-6", goal: "Hands-on skills", tasks: "Complete TryHackMe or HackTheBox beginner challenges. Learn basic scripting (Python or Bash)." },
                { phase: "Months 7-12", goal: "Specialization & job search", tasks: "Choose a focus area, get certified, build projects, and apply for entry-level security roles." }
            ];
        } else if (profile.experienceLevel.includes('coding')) {
            timeline = [
                { phase: "Months 1-2", goal: "Security fundamentals", tasks: "Study Security+ material. Your coding skills give you a head start—focus on security concepts." },
                { phase: "Months 3-6", goal: "Offensive or defensive skills", tasks: "Choose a path: pentesting (OSCP prep) or security engineering (secure coding, AppSec)." },
                { phase: "Months 7-12", goal: "Advanced practice & job search", tasks: "Complete advanced labs, contribute to security projects on GitHub, apply for security roles." }
            ];
        } else if (profile.experienceLevel.includes('comfortable')) {
            timeline = [
                { phase: "Months 1-3", goal: "Specialize", tasks: "Choose your focus area and pursue relevant certifications (OSCP, GCIH, etc.)." },
                { phase: "Months 4-6", goal: "Advanced practice", tasks: "Complete advanced challenges, build a strong portfolio, contribute to open-source security tools." },
                { phase: "Months 6-12", goal: "Land security role", tasks: "Apply for mid-level security positions, network with professionals, showcase your skills." }
            ];
        } else {
            timeline = [
                { phase: "Months 1-3", goal: "Formalize experience", tasks: "Get certified (Security+, CEH, or OSCP depending on your path). Document your experience." },
                { phase: "Months 3-6", goal: "Build portfolio", tasks: "Create public proof of your skills: GitHub projects, blog posts, CTF writeups." },
                { phase: "Months 6-12", goal: "Advance career", tasks: "Apply for senior roles, mentor others, speak at conferences or meetups." }
            ];
        }

        return timeline;
    },

    /**
     * Get specific resources
     */
    getSpecificResources(profile) {
        const resources = {
            free: [],
            paid: [],
            communities: [],
            books: []
        };

        // Free resources
        resources.free.push("TryHackMe (beginner-friendly, guided learning paths)");
        resources.free.push("Professor Messer (free Security+ video course)");
        resources.free.push("Cybrary (free cybersecurity courses)");
        resources.free.push("OWASP WebGoat (practice web security)");

        if (profile.securityArea.includes('Ethical hacking')) {
            resources.free.push("HackTheBox (free tier for practice)");
            resources.free.push("PentesterLab (some free exercises)");
            resources.paid.push("Offensive Security (OSCP certification - $1,649)");
            resources.paid.push("HackTheBox VIP ($14/month for full access)");
            resources.books.push("'The Web Application Hacker's Handbook' by Stuttard & Pinto");
            resources.books.push("'Penetration Testing' by Georgia Weidman");
        } else if (profile.securityArea.includes('Network security')) {
            resources.free.push("Cisco Networking Academy (free courses)");
            resources.paid.push("CompTIA Network+ ($358 exam)");
            resources.paid.push("Cisco CCNA ($300 exam)");
            resources.books.push("'Network Security Essentials' by William Stallings");
            resources.books.push("'The Practice of Network Security Monitoring' by Richard Bejtlich");
        } else if (profile.securityArea.includes('Digital forensics')) {
            resources.free.push("Autopsy (free forensics tool)");
            resources.free.push("SANS Digital Forensics free resources");
            resources.paid.push("SANS GCFE certification ($8,525 with training)");
            resources.paid.push("EnCase training and certification");
            resources.books.push("'File System Forensic Analysis' by Brian Carrier");
            resources.books.push("'The Art of Memory Forensics' by Ligh et al.");
        } else {
            resources.free.push("Splunk Fundamentals (free training)");
            resources.paid.push("CompTIA CySA+ ($392 exam)");
            resources.books.push("'Blue Team Handbook' by Don Murdoch");
        }

        // Communities
        resources.communities.push("r/cybersecurity and r/netsec on Reddit");
        resources.communities.push("TryHackMe Discord server");
        resources.communities.push("Local BSides conferences (affordable, beginner-friendly)");
        resources.communities.push("OWASP local chapters");
        resources.communities.push("LinkedIn cybersecurity groups");

        return resources;
    },

    /**
     * Get actionable next steps
     */
    getActionableSteps(profile) {
        const steps = [];

        // This week
        steps.push({
            timeframe: "This Week",
            action: profile.nextStep || "Watch a beginner cybersecurity video",
            why: "Small actions build momentum. Don't wait for the 'perfect' time to start."
        });

        // This month
        if (profile.experienceLevel.includes('Complete beginner')) {
            steps.push({
                timeframe: "This Month",
                action: "Complete the 'Pre-Security' path on TryHackMe (free)",
                why: "This teaches you the fundamentals you need before diving into security."
            });
        } else {
            steps.push({
                timeframe: "This Month",
                action: "Start studying for CompTIA Security+ certification",
                why: "Security+ is the most recognized entry-level certification and covers all security domains."
            });
        }

        // Next 3 months
        steps.push({
            timeframe: "Next 3 Months",
            action: "Set up a home lab with VirtualBox and practice with security tools",
            why: "Hands-on experience is what employers actually care about. Labs prove you can do the work."
        });

        // Next 6 months
        if (profile.experienceLevel.includes('Complete beginner') || profile.experienceLevel.includes('basics')) {
            steps.push({
                timeframe: "Next 6 Months",
                action: "Get Security+ certified and complete 50+ TryHackMe rooms",
                why: "This combination of certification + practical skills makes you competitive for entry-level roles."
            });
        } else {
            steps.push({
                timeframe: "Next 6 Months",
                action: "Pursue a specialized certification (OSCP, CySA+, etc.) and build a portfolio",
                why: "Specialization + proof of skills = job offers."
            });
        }

        // Networking
        steps.push({
            timeframe: "Ongoing",
            action: "Connect with 5 cybersecurity professionals on LinkedIn each week",
            why: "Most jobs are filled through networking, not job boards. Build relationships now."
        });

        return steps;
    },

    /**
     * Get realistic challenges
     */
    getRealisticChallenges(profile) {
        const challenges = [];

        if (profile.barrier.includes("Don't know where to start")) {
            challenges.push({
                challenge: "Information Overload",
                reality: "Cybersecurity is vast, and it's easy to feel overwhelmed by all the paths, tools, and certifications.",
                solution: "Pick ONE thing to focus on for the next 3 months. Don't try to learn everything at once. Start with Security+ as your foundation, then specialize."
            });
        }

        if (profile.barrier.includes("too technical")) {
            challenges.push({
                challenge: "Imposter Syndrome",
                reality: "You'll feel like everyone else knows more than you. This feeling never fully goes away, even for experienced professionals.",
                solution: "Remember: everyone started as a beginner. Focus on progress, not perfection. Celebrate small wins. Join beginner-friendly communities where asking questions is encouraged."
            });
        }

        if (profile.barrier.includes("Not sure if it's right")) {
            challenges.push({
                challenge: "Career Uncertainty",
                reality: "You won't know if cybersecurity is right for you until you actually try it. Reading about it isn't enough.",
                solution: "Give yourself 3 months of genuine effort. Complete TryHackMe's beginner path. If you enjoy solving puzzles and don't mind technical challenges, you'll know it's a fit."
            });
        }

        if (profile.barrier.includes("time or resources")) {
            challenges.push({
                challenge: "Time & Money Constraints",
                reality: "Learning cybersecurity while working/studying is hard. Certifications and courses can be expensive.",
                solution: "Start with free resources (TryHackMe, Professor Messer, Cybrary). Study 30-60 minutes daily instead of binge sessions. Many employers will pay for certifications once you're hired."
            });
        }

        // Universal challenges
        challenges.push({
            challenge: "The Job Experience Paradox",
            reality: "Entry-level jobs require experience, but you need a job to get experience. This is frustrating and real.",
            solution: "Build experience through home labs, CTF competitions, personal projects, and open-source contributions. Document everything in a portfolio. Consider internships or help desk roles as stepping stones."
        });

        challenges.push({
            challenge: "Staying Motivated",
            reality: "Learning cybersecurity is a marathon, not a sprint. You'll hit plateaus and want to quit.",
            solution: "Join a community for accountability. Set small, achievable goals. Track your progress visually. Remember why you started. Take breaks when needed—burnout helps no one."
        });

        return challenges;
    }
};
