// Enhanced Resume Analysis Manager - COMPLETE CORRECTED VERSION
class EnhancedAnalysisManager {
    constructor() {
        this.uploadedFile = null;
        this.analysisResults = null;
        this.analysisSteps = [
            { name: 'Parsing document...', duration: 2000 },
            { name: 'Extracting keywords...', duration: 1500 },
            { name: 'Analyzing skills...', duration: 2000 },
            { name: 'Scoring parameters...', duration: 1800 },
            { name: 'Generating insights...', duration: 1200 }
        ];
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');
        const analyzeBtn = document.getElementById('analyzeBtn');
        const removeFileBtn = document.getElementById('removeFileBtn');
        const analyzeAnotherBtn = document.getElementById('analyzeAnotherBtn');
        const viewFullAnalysisBtn = document.getElementById('viewFullAnalysisBtn');
        const backToDashboardBtn = document.getElementById('backToDashboardBtn');
        const downloadPDFBtn = document.getElementById('downloadPDFBtn');

        if (uploadArea && fileInput) {
            uploadArea.addEventListener('click', () => fileInput.click());
            uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
            uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
            uploadArea.addEventListener('drop', this.handleDrop.bind(this));
            fileInput.addEventListener('change', this.handleFileSelect.bind(this));
        }

        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', this.analyzeResume.bind(this));
        }

        if (removeFileBtn) {
            removeFileBtn.addEventListener('click', this.removeFile.bind(this));
        }

        if (analyzeAnotherBtn) {
            analyzeAnotherBtn.addEventListener('click', this.resetAnalysis.bind(this));
        }

        if (viewFullAnalysisBtn) {
            viewFullAnalysisBtn.addEventListener('click', () => {
                window.location.href = 'analysis.html';
            });
        }

        if (backToDashboardBtn) {
            backToDashboardBtn.addEventListener('click', () => {
                window.location.href = 'dashboard.html';
            });
        }

        if (downloadPDFBtn) {
            downloadPDFBtn.addEventListener('click', this.downloadPDF.bind(this));
        }
    }

    // ... (keep all your existing drag/drop and file handling methods)

    async analyzeResume() {
        if (!this.uploadedFile) {
            showNotification('Please select a file first', 'error');
            return;
        }

        const analysisSection = document.getElementById('analysisSection');
        const quickResults = document.getElementById('quickResults');

        if (analysisSection) analysisSection.classList.add('active');
        if (quickResults) quickResults.style.display = 'none';

        await this.runEnhancedAnalysis();
    }

    async runEnhancedAnalysis() {
        const steps = document.querySelectorAll('.progress-step');
        const progressFill = document.getElementById('analysisProgress');
        const progressPercentage = document.getElementById('progressPercentage');
        const progressStatus = document.getElementById('progressStatus');

        let totalProgress = 0;
        const stepProgress = 100 / this.analysisSteps.length;

        for (let i = 0; i < this.analysisSteps.length; i++) {
            const step = this.analysisSteps[i];
            
            // Update current step
            steps.forEach((stepEl, index) => {
                stepEl.classList.remove('active');
                if (index < i) stepEl.classList.add('completed');
            });
            
            if (steps[i]) steps[i].classList.add('active');

            // Update progress
            totalProgress = (i + 1) * stepProgress;
            if (progressFill) progressFill.style.width = totalProgress + '%';
            if (progressPercentage) progressPercentage.textContent = Math.round(totalProgress) + '%';
            if (progressStatus) progressStatus.textContent = step.name;

            // Wait for step duration
            await new Promise(resolve => setTimeout(resolve, step.duration));
        }

        // Mark final step as completed
        if (steps[steps.length - 1]) {
            steps[steps.length - 1].classList.remove('active');
            steps[steps.length - 1].classList.add('completed');
        }

        // Generate results
        this.analysisResults = this.generateDetailedResults();
        
        // Save results to localStorage
        localStorage.setItem('ats_analysis_results', JSON.stringify(this.analysisResults));

        // Show quick results
        this.showQuickResults();
    }

    generateDetailedResults() {
        const fileName = this.uploadedFile.name.toLowerCase();
        const fileType = this.uploadedFile.type;
        
        // Simulate intelligent scoring based on file characteristics
        const baseScores = this.generateBaseScores();
        const adjustedScores = this.adjustScoresBasedOnFile(baseScores, fileName, fileType);
        
        return {
            fileName: this.uploadedFile.name,
            fileSize: this.uploadedFile.size,
            fileType: this.getFileType(this.uploadedFile.type),
            analyzedDate: new Date().toISOString(),
            userEmail: App.currentUser?.email || 'guest@example.com',
            overallScore: this.calculateOverallScore(adjustedScores),
            scores: adjustedScores,
            insights: this.generateInsights(adjustedScores),
            recommendations: this.generateRecommendations(adjustedScores),
            detailedAnalysis: this.generateDetailedAnalysis(adjustedScores)
        };
    }

    generateBaseScores() {
        return {
            keywordMatch: Math.floor(Math.random() * 25) + 70, // 70-95
            hardSkills: Math.floor(Math.random() * 30) + 65,   // 65-95
            softSkills: Math.floor(Math.random() * 25) + 70,   // 70-95
            experience: Math.floor(Math.random() * 30) + 65,   // 65-95
            education: Math.floor(Math.random() * 25) + 70,    // 70-95
            formatting: Math.floor(Math.random() * 20) + 75,   // 75-95
            fileQuality: Math.floor(Math.random() * 15) + 80,  // 80-95
            achievements: Math.floor(Math.random() * 35) + 60, // 60-95
            readability: Math.floor(Math.random() * 25) + 70   // 70-95
        };
    }

    adjustScoresBasedOnFile(scores, fileName, fileType) {
        // Adjust scores based on file type
        if (fileType === 'application/pdf') {
            scores.fileQuality += 5;
            scores.formatting += 3;
        } else {
            scores.fileQuality -= 3;
            scores.formatting -= 2;
        }

        // Adjust based on filename patterns
        if (fileName.includes('resume') || fileName.includes('cv')) {
            scores.formatting += 2;
        }

        if (fileName.includes('developer') || fileName.includes('engineer')) {
            scores.hardSkills += 5;
            scores.keywordMatch += 3;
        }

        if (fileName.includes('manager') || fileName.includes('lead')) {
            scores.softSkills += 5;
            scores.experience += 3;
        }

        // Ensure scores don't exceed 100
        Object.keys(scores).forEach(key => {
            scores[key] = Math.min(scores[key], 100);
            scores[key] = Math.max(scores[key], 0);
        });

        return scores;
    }

    calculateOverallScore(scores) {
        const weights = {
            keywordMatch: 0.2,
            hardSkills: 0.15,
            softSkills: 0.1,
            experience: 0.15,
            education: 0.1,
            formatting: 0.15,
            fileQuality: 0.05,
            achievements: 0.05,
            readability: 0.05
        };

        let weightedSum = 0;
        Object.keys(weights).forEach(key => {
            weightedSum += scores[key] * weights[key];
        });

        return Math.round(weightedSum);
    }

    generateDetailedAnalysis(scores) {
        return Object.entries(scores).map(([category, score]) => ({
            category: this.getCategoryDisplayName(category),
            score,
            description: this.getCategoryDescription(category),
            suggestions: this.getCategorySuggestions(category, score),
            icon: this.getCategoryIcon(category),
            color: this.getScoreColor(score)
        }));
    }

    getCategoryDisplayName(category) {
        const names = {
            keywordMatch: 'Keyword Match',
            hardSkills: 'Hard Skills Coverage',
            softSkills: 'Soft Skills Coverage',
            experience: 'Experience Relevance',
            education: 'Education & Certifications',
            formatting: 'Formatting & Structure',
            fileQuality: 'File Type & Parsing Quality',
            achievements: 'Quantified Achievements',
            readability: 'Readability & Grammar'
        };
        return names[category] || category;
    }

    getCategoryDescription(category) {
        const descriptions = {
            keywordMatch: 'How well your resume matches industry-specific keywords and phrases',
            hardSkills: 'Coverage of technical skills, tools, and technologies relevant to your field',
            softSkills: 'Demonstration of interpersonal skills, leadership, and communication abilities',
            experience: 'Relevance and presentation of your work experience to target roles',
            education: 'Educational background, certifications, and continuous learning',
            formatting: 'Document structure, consistency, and ATS-friendly formatting',
            fileQuality: 'File format optimization and parsing compatibility',
            achievements: 'Quantified accomplishments and measurable results',
            readability: 'Language clarity, grammar, and overall document readability'
        };
        return descriptions[category] || '';
    }

    getCategorySuggestions(category, score) {
        const suggestions = {
            keywordMatch: score < 70 ? 'Add more role-specific keywords like React, AWS, Python, or other relevant technologies' : 'Include industry-specific terms and action verbs from job descriptions',
            hardSkills: score < 70 ? 'Create a dedicated "Technical Skills" section with programming languages and tools' : 'Highlight advanced proficiency levels and recent technology experience',
            softSkills: score < 70 ? 'Demonstrate leadership, communication, and teamwork through specific examples' : 'Quantify soft skills impact with metrics and team collaboration results',
            experience: score < 70 ? 'Better align work experience descriptions with target role requirements' : 'Emphasize relevant projects and responsibilities that match job criteria',
            education: score < 70 ? 'Include relevant certifications, courses, and continuing education' : 'Add graduation dates and highlight relevant coursework or projects',
            formatting: score < 70 ? 'Use standard section headings and clean, ATS-friendly formatting' : 'Improve consistency in bullet points, fonts, and spacing',
            fileQuality: score < 70 ? 'Save as PDF and avoid complex graphics or unusual layouts' : 'Ensure text is selectable and searchable in the document',
            achievements: score < 70 ? 'Add quantified accomplishments with specific numbers and results' : 'Include percentage improvements, dollar amounts, and time savings',
            readability: score < 70 ? 'Simplify language and improve grammar throughout the document' : 'Use active voice and concise bullet points for better readability'
        };
        return [suggestions[category] || `Improve ${category} section`];
    }

    getCategoryIcon(category) {
        const icons = {
            keywordMatch: 'fas fa-key',
            hardSkills: 'fas fa-tools',
            softSkills: 'fas fa-users',
            experience: 'fas fa-briefcase',
            education: 'fas fa-graduation-cap',
            formatting: 'fas fa-align-left',
            fileQuality: 'fas fa-file-alt',
            achievements: 'fas fa-trophy',
            readability: 'fas fa-eye'
        };
        return icons[category] || 'fas fa-chart-bar';
    }

    getScoreColor(score) {
        if (score >= 85) return '#10b981'; // Green
        if (score >= 70) return '#f59e0b'; // Yellow
        return '#ef4444'; // Red
    }

    generateInsights(scores) {
        const insights = [];
        
        if (scores.keywordMatch >= 85) {
            insights.push('Excellent keyword optimization detected');
        } else if (scores.keywordMatch < 70) {
            insights.push('Keywords need significant improvement');
        }

        if (scores.hardSkills >= 80) {
            insights.push('Strong technical skills presentation');
        }

        if (scores.formatting >= 85) {
            insights.push('Professional formatting that ATS systems will parse well');
        }

        return insights;
    }

    generateRecommendations(scores) {
        const recommendations = [];

        Object.entries(scores).forEach(([category, score]) => {
            if (score < 70) {
                recommendations.push({
                    category,
                    priority: 'high',
                    suggestion: this.getSpecificSuggestion(category, score)
                });
            } else if (score < 85) {
                recommendations.push({
                    category,
                    priority: 'medium',
                    suggestion: this.getSpecificSuggestion(category, score)
                });
            }
        });

        return recommendations.sort((a, b) => {
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
    }

    getSpecificSuggestion(category, score) {
        // Use the same logic as getCategorySuggestions
        return this.getCategorySuggestions(category, score)[0];
    }

    showQuickResults() {
        const analysisSection = document.getElementById('analysisSection');
        const quickResults = document.getElementById('quickResults');

        if (analysisSection) analysisSection.classList.remove('active');
        if (quickResults) {
            quickResults.style.display = 'block';
            
            // Animate scores
            this.animateQuickScores();
        }

        showNotification('Analysis completed successfully!', 'success');
    }

    animateQuickScores() {
        const overallPreview = document.getElementById('overallScorePreview');
        const keywordPreview = document.getElementById('keywordMatchPreview');
        const skillsPreview = document.getElementById('skillsCoveragePreview');

        if (this.analysisResults) {
            this.animateScore(overallPreview, this.analysisResults.overallScore);
            this.animateScore(keywordPreview, this.analysisResults.scores.keywordMatch);
            this.animateScore(skillsPreview, this.analysisResults.scores.hardSkills);
        }
    }

    animateScore(element, targetScore) {
        if (!element) return;
        
        let currentScore = 0;
        const increment = targetScore / 50;
        const interval = setInterval(() => {
            currentScore += increment;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(interval);
            }
            element.textContent = Math.round(currentScore) + '%';
        }, 20);
    }

    // Keep all your existing methods for file handling, validation, etc.
    handleDragOver(e) {
        e.preventDefault();
        const uploadArea = document.getElementById('uploadArea');
        if (uploadArea) {
            uploadArea.classList.add('dragover');
        }
    }

    handleDragLeave(e) {
        e.preventDefault();
        const uploadArea = document.getElementById('uploadArea');
        if (uploadArea) {
            uploadArea.classList.remove('dragover');
        }
    }

    handleDrop(e) {
        e.preventDefault();
        const uploadArea = document.getElementById('uploadArea');
        if (uploadArea) {
            uploadArea.classList.remove('dragover');
        }
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    handleFileSelect(e) {
        if (e.target.files.length > 0) {
            this.processFile(e.target.files[0]);
        }
    }

    processFile(file) {
        const errors = this.validateFile(file);
        
        if (errors.length > 0) {
            showNotification(errors[0], 'error');
            return;
        }

        this.uploadedFile = file;
        this.displayFileInfo(file);
        showNotification('File uploaded successfully!', 'success');
    }

    validateFile(file) {
        const errors = [];
        
        const allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];
        
        if (!allowedTypes.includes(file.type)) {
            errors.push('Only PDF and Word documents are allowed');
        }
        
        if (file.size > 10 * 1024 * 1024) {
            errors.push('File size must be less than 10MB');
        }
        
        if (file.name.length > 100) {
            errors.push('File name is too long');
        }
        
        return errors;
    }

    displayFileInfo(file) {
        const fileName = document.getElementById('fileName');
        const fileSize = document.getElementById('fileSize');
        const fileType = document.getElementById('fileType');
        const fileInfo = document.getElementById('fileInfo');

        if (fileName) fileName.textContent = file.name;
        if (fileSize) fileSize.textContent = this.formatFileSize(file.size);
        if (fileType) fileType.textContent = this.getFileType(file.type);
        if (fileInfo) fileInfo.classList.add('active');
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    getFileType(mimeType) {
        const types = {
            'application/pdf': 'PDF',
            'application/msword': 'DOC',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX'
        };
        return types[mimeType] || 'Unknown';
    }

    removeFile() {
        this.uploadedFile = null;
        const fileInput = document.getElementById('fileInput');
        const fileInfo = document.getElementById('fileInfo');
        
        if (fileInput) fileInput.value = '';
        if (fileInfo) fileInfo.classList.remove('active');
        
        this.resetAnalysis();
        showNotification('File removed successfully', 'success');
    }

    resetAnalysis() {
        const analysisSection = document.getElementById('analysisSection');
        const quickResults = document.getElementById('quickResults');
        const steps = document.querySelectorAll('.progress-step');
        const progressFill = document.getElementById('analysisProgress');
        const progressPercentage = document.getElementById('progressPercentage');
        const progressStatus = document.getElementById('progressStatus');

        if (analysisSection) analysisSection.classList.remove('active');
        if (quickResults) quickResults.style.display = 'none';
        if (progressFill) progressFill.style.width = '0%';
        if (progressPercentage) progressPercentage.textContent = '0%';
        if (progressStatus) progressStatus.textContent = 'Initializing analysis...';
        
        steps.forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index === 0) step.classList.add('active');
        });

        this.analysisResults = null;
        localStorage.removeItem('ats_analysis_results');
    }

    async downloadPDF() {
        if (!this.analysisResults && typeof pdfGenerator !== 'undefined') {
            showNotification('No analysis results available', 'error');
            return;
        }

        if (typeof pdfGenerator === 'undefined') {
            showNotification('PDF generator not available', 'error');
            return;
        }

        await pdfGenerator.generateReport(this.analysisResults);
    }
}

// Load analysis results from localStorage for analysis page
function loadAnalysisResults() {
    const savedResults = localStorage.getItem('ats_analysis_results');
    if (!savedResults) {
        showNotification('No analysis results found. Please run analysis first.', 'error');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);
        return;
    }

    const results = JSON.parse(savedResults);
    displayAnalysisResults(results);
}

function displayAnalysisResults(results) {
    // Update meta information
    const analyzedFileName = document.getElementById('analyzedFileName');
    const analysisDate = document.getElementById('analysisDate');
    
    if (analyzedFileName) analyzedFileName.textContent = results.fileName;
    if (analysisDate) analysisDate.textContent = new Date(results.analyzedDate).toLocaleDateString();

    // Update overall score
    updateOverallScore(results);

    // Create charts
    createAnalysisCharts(results);

    // Generate detailed analysis cards
    generateAnalysisCards(results);

    // Generate recommendations
    generateRecommendationsList(results);
}

function updateOverallScore(results) {
    const overallScore = document.getElementById('overallScore');
    const scoreInterpretation = document.getElementById('scoreInterpretation');
    const keywordMatchScore = document.getElementById('keywordMatchScore');
    const skillsCoverageScore = document.getElementById('skillsCoverageScore');
    const experienceScore = document.getElementById('experienceScore');
    const overallScoreCircle = document.getElementById('overallScoreCircle');

    if (overallScore) {
        // Animate overall score
        let currentScore = 0;
        const targetScore = results.overallScore;
        const interval = setInterval(() => {
            currentScore += targetScore / 50;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(interval);
            }
            overallScore.textContent = Math.round(currentScore);
        }, 30);
    }

    if (overallScoreCircle) {
        overallScoreCircle.style.setProperty('--score-percentage', results.overallScore);
    }

    if (scoreInterpretation) {
        scoreInterpretation.textContent = getScoreInterpretation(results.overallScore);
    }

    if (keywordMatchScore) keywordMatchScore.textContent = results.scores.keywordMatch + '%';
    if (skillsCoverageScore) skillsCoverageScore.textContent = results.scores.hardSkills + '%';
    if (experienceScore) experienceScore.textContent = results.scores.experience + '%';
}

function getScoreInterpretation(score) {
    if (score >= 90) return 'Excellent ATS compatibility';
    if (score >= 80) return 'Good ATS compatibility';
    if (score >= 70) return 'Fair ATS compatibility';
    if (score >= 60) return 'Needs improvement';
    return 'Requires significant changes';
}

function createAnalysisCharts(results) {
    const scoresArray = Object.values(results.scores);
    
    // Create radar chart
    if (typeof chartManager !== 'undefined') {
        chartManager.createRadarChart('radarChart', scoresArray);
        chartManager.createBarChart('barChart', scoresArray);
    }
}

function generateAnalysisCards(results) {
    const analysisGrid = document.getElementById('analysisGrid');
    if (!analysisGrid || !results.detailedAnalysis) return;

    analysisGrid.innerHTML = '';
    
    results.detailedAnalysis.forEach((analysis, index) => {
        const card = createAnalysisCard(analysis, index);
        analysisGrid.appendChild(card);
    });
}

function createAnalysisCard(analysis, index) {
    const card = document.createElement('div');
    card.className = 'analysis-card';
    card.style.animationDelay = `${index * 0.1}s`;

    card.innerHTML = `
        <div class="analysis-card-header">
            <div class="analysis-card-icon" style="background: ${analysis.color}">
                <i class="${analysis.icon}"></i>
            </div>
            <h3 class="analysis-card-title">${analysis.category}</h3>
        </div>
        
        <div class="analysis-card-score">
            <div class="score-bar">
                <div class="score-bar-fill" style="background: ${analysis.color}; width: 0%;" data-width="${analysis.score}%"></div>
            </div>
            <span class="score-number" style="color: ${analysis.color}">${analysis.score}%</span>
        </div>
        
        <p class="analysis-card-description">${analysis.description}</p>
        
        <div class="analysis-card-suggestions">
            <div class="suggestions-title">
                <i class="fas fa-lightbulb"></i>
                Suggestions
            </div>
            <ul class="suggestions-list">
                ${analysis.suggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
            </ul>
        </div>
    `;

    // Animate score bar after a delay
    setTimeout(() => {
        const scoreFill = card.querySelector('.score-bar-fill');
        if (scoreFill) {
            scoreFill.style.width = scoreFill.dataset.width;
        }
    }, (index * 100) + 500);

    return card;
}

function generateRecommendationsList(results) {
    const recommendationsList = document.getElementById('recommendationsList');
    if (!recommendationsList || !results.recommendations) return;

    recommendationsList.innerHTML = '';
    
    results.recommendations.forEach((recommendation, index) => {
        const card = createRecommendationCard(recommendation, index);
        recommendationsList.appendChild(card);
    });
}

function createRecommendationCard(recommendation, index) {
    const card = document.createElement('div');
    card.className = 'recommendation-card';
    card.style.animationDelay = `${index * 0.1}s`;

    const priorityClass = `priority-${recommendation.priority}`;
    const priorityText = recommendation.priority.charAt(0).toUpperCase() + recommendation.priority.slice(1);

    card.innerHTML = `
        <div class="recommendation-priority ${priorityClass}">
            ${priorityText} Priority
        </div>
        <p class="recommendation-text">${recommendation.suggestion}</p>
    `;

    return card;
}

// Initialize enhanced analysis manager
const enhancedAnalysisManager = new EnhancedAnalysisManager();

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('uploadArea')) {
        enhancedAnalysisManager.init();
    }
});

// Export for external use
window.EnhancedAnalysisManager = EnhancedAnalysisManager;
window.enhancedAnalysisManager = enhancedAnalysisManager;