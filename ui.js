/**
 * js/ui.js
 * 
 * Manages the Babylon.GUI question panel.
 * Shows/hides panel, renders questions and options, handles button clicks.
 * Delegates state management to AppState.
 */

(function() {
    'use strict';

    const UI = {
        advancedTexture: null,
        panel: null,
        currentQuestion: null,
        currentComputer: null,
        onQuestionAnsweredCallback: null,
        progressText: null,

        /**
         * Initialize the UI system
         */
        init(scene, onQuestionAnswered) {
            // Create fullscreen UI
            this.advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI('UI', true, scene);
            this.onQuestionAnsweredCallback = onQuestionAnswered;

            // Create panel (initially hidden)
            this.createPanel();

            // Create progress indicator
            this.createProgressIndicator();
        },

        /**
         * Create progress indicator (centered at top of screen)
         */
        createProgressIndicator() {
            this.progressText = new BABYLON.GUI.TextBlock('progressText');
            this.progressText.text = '';
            this.progressText.color = '#ffffff';
            this.progressText.fontSize = 16;
            this.progressText.fontWeight = 'bold';
            this.progressText.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
            this.progressText.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_TOP;
            this.progressText.top = '20px';
            this.progressText.width = '100%';
            this.progressText.height = '60px';
            this.progressText.textWrapping = true;
            this.progressText.shadowColor = 'rgba(0, 0, 0, 0.9)';
            this.progressText.shadowOffsetX = 2;
            this.progressText.shadowOffsetY = 2;
            this.advancedTexture.addControl(this.progressText);

            this.updateProgressIndicator();
        },

        /**
         * Update progress indicator
         */
        updateProgressIndicator() {
            const level = window.AppState.getCurrentLevel();
            const completed = window.AppState.questionsCompletedInLevel;
            const total = window.AppState.getQuestionsInLevel(level).length;
            const levelData = window.journeyData[`level${level}`];

            if (levelData) {
                this.progressText.text = `Level ${level}: ${levelData.title} | Progress: ${completed}/${total}`;
            }
        },

        /**
         * Create the main UI panel (taller and scrollable)
         */
        createPanel() {
            // Container
            this.panel = new BABYLON.GUI.Rectangle('panel');
            this.panel.width = '600px';
            this.panel.height = '650px';
            this.panel.cornerRadius = 12;
            this.panel.color = '#ffffff';
            this.panel.thickness = 2;
            this.panel.background = 'rgba(255, 255, 255, 0.95)';
            this.panel.isVisible = false;
            this.advancedTexture.addControl(this.panel);

            // Scrollable container
            const scrollViewer = new BABYLON.GUI.ScrollViewer();
            scrollViewer.width = '100%';
            scrollViewer.height = '100%';
            scrollViewer.thickness = 0;
            scrollViewer.barColor = '#5B8DEE';
            scrollViewer.barBackground = '#e0e0e0';
            scrollViewer.barSize = 10;
            this.panel.addControl(scrollViewer);

            // Stack panel for content
            const stackPanel = new BABYLON.GUI.StackPanel();
            stackPanel.width = '90%';
            stackPanel.paddingTop = '20px';
            stackPanel.paddingBottom = '20px';
            scrollViewer.addControl(stackPanel);

            this.stackPanel = stackPanel;
        },

        /**
         * Show a question in the UI
         */
        showQuestion(question, computer) {
            this.currentQuestion = question;
            this.currentComputer = computer;
            this.panel.isVisible = true;
            this.renderQuestion(question);
        },

        /**
         * Render question content
         */
        renderQuestion(question) {
            // Clear existing content
            this.stackPanel.clearControls();

            // Level info
            const level = window.AppState.getCurrentLevel();
            const levelData = window.journeyData[`level${level}`];

            const levelInfo = new BABYLON.GUI.TextBlock();
            levelInfo.text = `Level ${level}: ${levelData.title}`;
            levelInfo.height = '40px';
            levelInfo.color = '#5B8DEE';
            levelInfo.fontSize = 14;
            levelInfo.fontWeight = 'bold';
            levelInfo.paddingBottom = '10px';
            this.stackPanel.addControl(levelInfo);

            // Question text
            const questionText = new BABYLON.GUI.TextBlock();
            questionText.text = question.question;
            questionText.height = '120px';
            questionText.color = '#1a1a2e';
            questionText.fontSize = 18;
            questionText.fontWeight = 'bold';
            questionText.textWrapping = true;
            questionText.paddingBottom = '20px';
            this.stackPanel.addControl(questionText);

            // Options (all clickable)
            question.options.forEach((option, index) => {
                const button = BABYLON.GUI.Button.CreateSimpleButton(`option_${index}`, option.text);
                button.width = '100%';
                button.height = '55px';
                button.color = '#ffffff';
                button.background = this.getOptionColor(index);
                button.cornerRadius = 8;
                button.thickness = 0;
                button.fontSize = 14;
                button.paddingBottom = '10px';
                button.textWrapping = true;

                button.onPointerEnterObservable.add(() => {
                    button.alpha = 0.8;
                });

                button.onPointerOutObservable.add(() => {
                    button.alpha = 1;
                });

                button.onPointerClickObservable.add(() => {
                    this.handleOptionClick(question, option);
                });

                this.stackPanel.addControl(button);
            });

            // Spacer
            const spacer = new BABYLON.GUI.TextBlock();
            spacer.height = '10px';
            this.stackPanel.addControl(spacer);

            // Close button
            const closeButton = BABYLON.GUI.Button.CreateSimpleButton('close', 'Close (ESC)');
            closeButton.width = '100%';
            closeButton.height = '45px';
            closeButton.color = '#ffffff';
            closeButton.background = '#666666';
            closeButton.cornerRadius = 8;
            closeButton.thickness = 0;
            closeButton.fontSize = 13;
            closeButton.paddingTop = '10px';

            closeButton.onPointerClickObservable.add(() => {
                this.hidePanel();
            });

            this.stackPanel.addControl(closeButton);

            // ESC key to close
            const escHandler = (e) => {
                if (e.key === 'Escape' && this.panel.isVisible) {
                    this.hidePanel();
                    window.removeEventListener('keydown', escHandler);
                }
            };
            window.addEventListener('keydown', escHandler);
        },

        /**
         * Get color for option button
         */
        getOptionColor(index) {
            const colors = ['#5B8DEE', '#7B68EE', '#9370DB', '#8A2BE2', '#6A5ACD'];
            return colors[index % colors.length];
        },

        /**
         * Handle option click
         */
        handleOptionClick(question, option) {
            console.log('Option selected:', option.text);

            // Record answer in state
            window.AppState.recordAnswer(question.id, option.text);

            // Remove the computer from the scene
            if (this.onQuestionAnsweredCallback && this.currentComputer) {
                this.onQuestionAnsweredCallback(this.currentComputer);
            }

            // Hide panel
            this.hidePanel();

            // Update progress
            this.updateProgressIndicator();

            // Check if level is complete
            const nextQuestion = window.AppState.getCurrentQuestion();
            if (!nextQuestion) {
                // Level complete
                this.showLevelComplete();
            }
        },

        /**
         * Show level complete message
         */
        showLevelComplete() {
            this.panel.isVisible = true;
            this.stackPanel.clearControls();

            const completedLevel = window.AppState.getCurrentLevel() - 1;
            const levelData = window.journeyData[`level${completedLevel}`];

            const message = new BABYLON.GUI.TextBlock();
            message.text = `🎉 Level ${completedLevel} Complete! 🎉\n\n"${levelData.title}"\n\nNew computers are appearing for the next level...`;
            message.height = '300px';
            message.color = '#1a1a2e';
            message.fontSize = 20;
            message.fontWeight = 'bold';
            message.textWrapping = true;
            message.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
            this.stackPanel.addControl(message);

            // Auto-hide after 2 seconds
            setTimeout(() => {
                this.hidePanel();
                this.updateProgressIndicator();
            }, 2000);
        },

        /**
         * Analyze user answers and generate personalized insights
         */
        analyzeAnswers(answers) {
            const insights = {
                emotionalState: '',
                learningStyle: '',
                direction: '',
                nextSteps: []
            };

            // Analyze emotional state (Level 1)
            const l1q1 = answers.find(a => a.questionId === 'L1Q1');
            if (l1q1) {
                if (l1q1.answer.includes('Curious') || l1q1.answer.includes('Excited')) {
                    insights.emotionalState = 'You approach 2026 with openness and enthusiasm. This curiosity is a powerful driver for growth in cybersecurity.';
                } else if (l1q1.answer.includes('Unsure') || l1q1.answer.includes('Stressed')) {
                    insights.emotionalState = 'You feel some uncertainty about 2026, which is completely normal. The cybersecurity field welcomes learners at all stages.';
                } else {
                    insights.emotionalState = 'You have a balanced perspective on 2026. Taking time to explore cybersecurity will help you find your niche.';
                }
            }

            // Analyze learning style (Level 3)
            const l3q2 = answers.find(a => a.questionId === 'L3Q2');
            if (l3q2) {
                if (l3q2.answer.includes('Hands-on')) {
                    insights.learningStyle = 'You learn best by doing. Try virtual labs, CTF challenges, and hands-on security tools.';
                } else if (l3q2.answer.includes('Reading')) {
                    insights.learningStyle = 'You prefer deep research. Security blogs, whitepapers, and documentation will be your best resources.';
                } else if (l3q2.answer.includes('Group')) {
                    insights.learningStyle = 'You thrive in collaborative environments. Join cybersecurity Discord servers, forums, or study groups.';
                } else if (l3q2.answer.includes('Video')) {
                    insights.learningStyle = 'Visual learning works best for you. YouTube channels and online courses like TryHackMe are perfect.';
                } else {
                    insights.learningStyle = 'You learn through experimentation. Set up a home lab and break things safely to understand how they work.';
                }
            }

            // Analyze cybersecurity interest (Level 4)
            const l4q1 = answers.find(a => a.questionId === 'L4Q1');
            if (l4q1) {
                if (l4q1.answer.includes('Ethical hacking')) {
                    insights.direction = 'Ethical hacking is an exciting path! You\'ll learn to think like an attacker to defend better.';
                    insights.nextSteps.push('Start with TryHackMe or HackTheBox beginner rooms');
                    insights.nextSteps.push('Learn basic networking and Linux commands');
                    insights.nextSteps.push('Watch videos on common vulnerabilities (OWASP Top 10)');
                } else if (l4q1.answer.includes('Network security')) {
                    insights.direction = 'Network security is the backbone of cybersecurity. You\'ll protect the infrastructure that connects everything.';
                    insights.nextSteps.push('Learn about TCP/IP, firewalls, and VPNs');
                    insights.nextSteps.push('Try Wireshark to analyze network traffic');
                    insights.nextSteps.push('Study for CompTIA Network+ or Security+');
                } else if (l4q1.answer.includes('Digital forensics')) {
                    insights.direction = 'Digital forensics is like being a cyber detective. You\'ll investigate incidents and uncover evidence.';
                    insights.nextSteps.push('Learn about file systems and data recovery');
                    insights.nextSteps.push('Try Autopsy or FTK Imager tools');
                    insights.nextSteps.push('Study incident response procedures');
                } else if (l4q1.answer.includes('Security analysis')) {
                    insights.direction = 'Security analysis is critical for defending organizations. You\'ll monitor, detect, and respond to threats.';
                    insights.nextSteps.push('Learn about SIEM tools and log analysis');
                    insights.nextSteps.push('Study common attack patterns and indicators');
                    insights.nextSteps.push('Practice threat hunting scenarios');
                } else {
                    insights.direction = 'Exploring all areas is smart! Cybersecurity has many specializations, and trying different paths helps you find your fit.';
                    insights.nextSteps.push('Try a little of everything: hacking, defense, forensics');
                    insights.nextSteps.push('Join cybersecurity communities to learn from others');
                    insights.nextSteps.push('Follow security news to see what interests you most');
                }
            }

            // Analyze experience level (Level 4 Q2)
            const l4q2 = answers.find(a => a.questionId === 'L4Q2');
            if (l4q2) {
                if (l4q2.answer.includes('Complete beginner')) {
                    insights.nextSteps.push('Start with "Cybersecurity Basics" free courses');
                    insights.nextSteps.push('Don\'t worry about being technical - everyone starts somewhere!');
                } else if (l4q2.answer.includes('basics')) {
                    insights.nextSteps.push('Build on your foundation with beginner security courses');
                } else if (l4q2.answer.includes('coding')) {
                    insights.nextSteps.push('Your coding experience is a huge advantage in security');
                } else if (l4q2.answer.includes('comfortable')) {
                    insights.nextSteps.push('You\'re ready for intermediate challenges and certifications');
                } else {
                    insights.nextSteps.push('Your experience puts you ahead - consider mentoring others');
                }
            }

            // Add general next steps
            insights.nextSteps.push('Set a small weekly goal (watch 1 video, try 1 challenge)');
            insights.nextSteps.push('Connect with cybersecurity professionals on LinkedIn');

            return insights;
        },

        /**
         * Show final summary (all levels complete)
         */
        showFinalSummary(answers) {
            this.panel.isVisible = true;
            this.panel.height = '700px'; // Make panel taller for summary
            this.stackPanel.clearControls();

            // Analyze answers
            const insights = this.analyzeAnswers(answers);

            // Title
            const title = new BABYLON.GUI.TextBlock();
            title.text = '🎉 Your Cybersecurity Journey Begins! 🎉';
            title.height = '60px';
            title.color = '#1a1a2e';
            title.fontSize = 24;
            title.fontWeight = 'bold';
            title.paddingBottom = '20px';
            this.stackPanel.addControl(title);

            // Completion message
            const completion = new BABYLON.GUI.TextBlock();
            completion.text = `You completed all ${answers.length} questions across 5 levels.\nHere's your personalized roadmap:`;
            completion.height = '60px';
            completion.color = '#1a1a2e';
            completion.fontSize = 14;
            completion.textWrapping = true;
            completion.paddingBottom = '20px';
            this.stackPanel.addControl(completion);

            // Emotional State
            const emotionalTitle = new BABYLON.GUI.TextBlock();
            emotionalTitle.text = '💭 Your Mindset';
            emotionalTitle.height = '40px';
            emotionalTitle.color = '#5B8DEE';
            emotionalTitle.fontSize = 16;
            emotionalTitle.fontWeight = 'bold';
            emotionalTitle.paddingBottom = '10px';
            this.stackPanel.addControl(emotionalTitle);

            const emotionalText = new BABYLON.GUI.TextBlock();
            emotionalText.text = insights.emotionalState;
            emotionalText.height = '70px';
            emotionalText.color = '#1a1a2e';
            emotionalText.fontSize = 14;
            emotionalText.textWrapping = true;
            emotionalText.paddingBottom = '20px';
            this.stackPanel.addControl(emotionalText);

            // Learning Style
            const learningTitle = new BABYLON.GUI.TextBlock();
            learningTitle.text = '📚 Your Learning Style';
            learningTitle.height = '40px';
            learningTitle.color = '#7B68EE';
            learningTitle.fontSize = 16;
            learningTitle.fontWeight = 'bold';
            learningTitle.paddingBottom = '10px';
            this.stackPanel.addControl(learningTitle);

            const learningText = new BABYLON.GUI.TextBlock();
            learningText.text = insights.learningStyle;
            learningText.height = '70px';
            learningText.color = '#1a1a2e';
            learningText.fontSize = 14;
            learningText.textWrapping = true;
            learningText.paddingBottom = '20px';
            this.stackPanel.addControl(learningText);

            // Direction
            const directionTitle = new BABYLON.GUI.TextBlock();
            directionTitle.text = '🎯 Your Path';
            directionTitle.height = '40px';
            directionTitle.color = '#9370DB';
            directionTitle.fontSize = 16;
            directionTitle.fontWeight = 'bold';
            directionTitle.paddingBottom = '10px';
            this.stackPanel.addControl(directionTitle);

            const directionText = new BABYLON.GUI.TextBlock();
            directionText.text = insights.direction;
            directionText.height = '80px';
            directionText.color = '#1a1a2e';
            directionText.fontSize = 14;
            directionText.textWrapping = true;
            directionText.paddingBottom = '20px';
            this.stackPanel.addControl(directionText);

            // Next Steps
            const stepsTitle = new BABYLON.GUI.TextBlock();
            stepsTitle.text = '✨ Your Action Plan';
            stepsTitle.height = '40px';
            stepsTitle.color = '#8A2BE2';
            stepsTitle.fontSize = 16;
            stepsTitle.fontWeight = 'bold';
            stepsTitle.paddingBottom = '10px';
            this.stackPanel.addControl(stepsTitle);

            insights.nextSteps.forEach((step, index) => {
                const stepText = new BABYLON.GUI.TextBlock();
                stepText.text = `${index + 1}. ${step}`;
                stepText.height = '60px';
                stepText.color = '#1a1a2e';
                stepText.fontSize = 13;
                stepText.textWrapping = true;
                stepText.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
                stepText.paddingLeft = '20px';
                stepText.paddingBottom = '8px';
                this.stackPanel.addControl(stepText);
            });

            // Spacer
            const spacer = new BABYLON.GUI.TextBlock();
            spacer.height = '20px';
            this.stackPanel.addControl(spacer);

            // Restart button
            const restartButton = BABYLON.GUI.Button.CreateSimpleButton('restart', 'Start Over');
            restartButton.width = '100%';
            restartButton.height = '50px';
            restartButton.color = '#ffffff';
            restartButton.background = '#5B8DEE';
            restartButton.cornerRadius = 8;
            restartButton.fontSize = 16;
            restartButton.paddingTop = '10px';

            restartButton.onPointerClickObservable.add(() => {
                this.panel.height = '650px'; // Reset panel height
                window.AppState.reset();
                this.hidePanel();
                this.updateProgressIndicator();
            });

            this.stackPanel.addControl(restartButton);

            // Hide progress indicator
            this.progressText.text = '';
        },

        /**
         * Hide the panel
         */
        hidePanel() {
            this.panel.isVisible = false;
            this.currentQuestion = null;
            this.currentComputer = null;

            // Re-enable camera controls
            window.Interaction.enableCameraControl();
        }
    };

    // Expose globally
    window.UI = UI;

})();
