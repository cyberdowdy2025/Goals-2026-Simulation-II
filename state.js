/**
 * js/state.js
 * 
 * Manages application state: current level, question progress, and user answers.
 * NO Babylon.js or DOM/UI code here - pure state management.
 */

(function() {
    'use strict';

    const AppState = {
        currentLevel: 1,
        currentQuestionIndex: 0,
        questionsCompletedInLevel: 0,
        userAnswers: [],
        onLevelCompleteCallback: null,

        /**
         * Initialize the state
         */
        init(onLevelComplete) {
            this.currentLevel = 1;
            this.currentQuestionIndex = 0;
            this.questionsCompletedInLevel = 0;
            this.userAnswers = [];
            this.onLevelCompleteCallback = onLevelComplete;
        },

        /**
         * Get the current level number
         */
        getCurrentLevel() {
            return this.currentLevel;
        },

        /**
         * Get all questions for a specific level
         */
        getQuestionsInLevel(levelNumber) {
            const levelKey = `level${levelNumber}`;
            const levelData = window.journeyData[levelKey];

            if (!levelData || !levelData.questions) {
                return [];
            }

            return levelData.questions;
        },

        /**
         * Get the current question object
         */
        getCurrentQuestion() {
            const questions = this.getQuestionsInLevel(this.currentLevel);
            return questions[this.currentQuestionIndex] || null;
        },

        /**
         * Record a user's answer and advance to next question
         */
        recordAnswer(questionId, selectedOption) {
            this.userAnswers.push({
                level: this.currentLevel,
                questionId: questionId,
                answer: selectedOption
            });

            this.questionsCompletedInLevel++;
            this.currentQuestionIndex++;

            // Check if level is complete
            const totalQuestionsInLevel = this.getQuestionsInLevel(this.currentLevel).length;

            if (this.questionsCompletedInLevel >= totalQuestionsInLevel) {
                this.completeLevel();
            }
        },

        /**
         * Complete the current level and advance to next
         */
        completeLevel() {
            console.log(`Level ${this.currentLevel} completed!`);

            this.currentLevel++;
            this.currentQuestionIndex = 0;
            this.questionsCompletedInLevel = 0;

            // Check if there are more levels
            const nextLevelKey = `level${this.currentLevel}`;
            if (window.journeyData[nextLevelKey]) {
                // Trigger callback to spawn new computers
                if (this.onLevelCompleteCallback) {
                    this.onLevelCompleteCallback();
                }
            } else {
                console.log('All levels completed!');
                this.showFinalSummary();
            }
        },

        /**
         * Show final summary (all levels complete)
         */
        showFinalSummary() {
            // This will be handled by UI
            window.UI.showFinalSummary(this.userAnswers);
        },

        /**
         * Get all user answers
         */
        getUserAnswers() {
            return this.userAnswers;
        },

        /**
         * Reset the entire state
         */
        reset() {
            this.currentLevel = 1;
            this.currentQuestionIndex = 0;
            this.questionsCompletedInLevel = 0;
            this.userAnswers = [];

            // Trigger callback to respawn computers
            if (this.onLevelCompleteCallback) {
                this.onLevelCompleteCallback();
            }
        }
    };

    // Expose globally
    window.AppState = AppState;

})();
