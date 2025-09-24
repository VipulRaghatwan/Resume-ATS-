// PDF Report Generation - CORRECTED VERSION
class PDFGenerator {
    constructor() {
        // Check if jsPDF is loaded correctly
        this.jsPDF = window.jspdf?.jsPDF || window.jsPDF;
        if (!this.jsPDF) {
            console.error('jsPDF library not loaded. Please check the CDN link.');
        }
    }

    async generateReport(analysisData) {
        console.log('Starting PDF generation...', analysisData);
        
        if (!this.jsPDF) {
            showNotification('PDF library not loaded properly. Please refresh the page.', 'error');
            return;
        }

        if (!analysisData) {
            showNotification('No analysis data available for PDF generation', 'error');
            return;
        }

        try {
            // Show loading state
            const loadingBtn = document.getElementById('downloadPDFBtn');
            if (loadingBtn) {
                const originalText = loadingBtn.innerHTML;
                loadingBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
                loadingBtn.disabled = true;

                try {
                    await this.createPDF(analysisData);
                } finally {
                    // Reset button state
                    loadingBtn.innerHTML = originalText;
                    loadingBtn.disabled = false;
                }
            } else {
                await this.createPDF(analysisData);
            }

        } catch (error) {
            console.error('PDF generation error:', error);
            showNotification('Failed to generate PDF report. Error: ' + error.message, 'error');
            
            // Reset button
            const loadingBtn = document.getElementById('downloadPDFBtn');
            if (loadingBtn) {
                loadingBtn.innerHTML = '<i class="fas fa-download"></i> Download PDF Report';
                loadingBtn.disabled = false;
            }
        }
    }

    async createPDF(analysisData) {
        // Create PDF document
        const pdf = new this.jsPDF('p', 'mm', 'a4');
        const pageWidth = pdf.internal.pageSize.getWidth();
        const margin = 20;

        console.log('Creating PDF with data:', analysisData);

        // Add header
        this.addHeader(pdf, pageWidth, margin, analysisData);

        // Add overall score section
        let currentY = 70;
        currentY = this.addOverallScore(pdf, pageWidth, margin, currentY, analysisData);

        // Add parameter breakdown
        currentY = this.addParameterBreakdown(pdf, pageWidth, margin, currentY, analysisData);

        // Add recommendations on new page
        pdf.addPage();
        this.addRecommendations(pdf, pageWidth, margin, analysisData);

        // Add footer
        this.addFooter(pdf, pageWidth, pdf.internal.pageSize.getHeight());

        // Generate filename
        const fileName = `ATS_Report_${this.sanitizeFileName(analysisData.fileName)}_${new Date().toISOString().split('T')[0]}.pdf`;

        console.log('Saving PDF as:', fileName);

        // Download PDF
        pdf.save(fileName);

        showNotification('PDF report downloaded successfully!', 'success');
    }

    sanitizeFileName(fileName) {
        // Remove file extension and sanitize for filename
        return fileName.replace(/\.[^/.]+$/, "").replace(/[^a-zA-Z0-9]/g, '_');
    }

    addHeader(pdf, pageWidth, margin, data) {
        // Company header
        pdf.setFontSize(24);
        pdf.setTextColor(99, 102, 241);
        pdf.setFont('helvetica', 'bold');
        pdf.text('ResumeATS Pro', margin, 25);

        // Report title
        pdf.setFontSize(18);
        pdf.setTextColor(31, 41, 55);
        pdf.text('Resume Analysis Report', margin, 35);

        // Meta information
        pdf.setFontSize(10);
        pdf.setTextColor(107, 114, 128);
        pdf.setFont('helvetica', 'normal');
        
        const metaY = 45;
        pdf.text(`File: ${data.fileName || 'Unknown'}`, margin, metaY);
        pdf.text(`Date: ${new Date().toLocaleDateString()}`, margin, metaY + 5);
        pdf.text(`User: ${data.userEmail || 'Guest User'}`, margin, metaY + 10);

        // Divider line
        pdf.setDrawColor(99, 102, 241);
        pdf.setLineWidth(0.5);
        pdf.line(margin, 58, pageWidth - margin, 58);

        return 65;
    }

    addOverallScore(pdf, pageWidth, margin, startY, data) {
        pdf.setFontSize(16);
        pdf.setTextColor(31, 41, 55);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Overall ATS Score', margin, startY);

        // Large score display
        const scoreY = startY + 20;
        pdf.setFontSize(48);
        pdf.setTextColor(16, 185, 129);
        pdf.text(`${data.overallScore || 0}%`, margin, scoreY);

        // Score interpretation
        pdf.setFontSize(14);
        pdf.setTextColor(107, 114, 128);
        pdf.setFont('helvetica', 'normal');
        pdf.text(this.getScoreInterpretation(data.overallScore || 0), margin + 40, scoreY);

        // Key metrics
        pdf.setFontSize(12);
        pdf.setTextColor(31, 41, 55);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Key Metrics:', margin, scoreY + 15);

        const metricsY = scoreY + 25;
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        
        if (data.scores) {
            pdf.text(`• Keyword Match: ${data.scores.keywordMatch || 0}%`, margin, metricsY);
            pdf.text(`• Hard Skills: ${data.scores.hardSkills || 0}%`, margin, metricsY + 5);
            pdf.text(`• Experience: ${data.scores.experience || 0}%`, margin, metricsY + 10);
        }

        return scoreY + 40;
    }

    addParameterBreakdown(pdf, pageWidth, margin, startY, data) {
        pdf.setFontSize(14);
        pdf.setTextColor(31, 41, 55);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Detailed Parameter Scores', margin, startY);

        if (!data.scores) {
            pdf.setFontSize(10);
            pdf.setTextColor(107, 114, 128);
            pdf.text('No detailed scores available', margin, startY + 10);
            return startY + 20;
        }

        const parameters = [
            { name: 'Keyword Match', score: data.scores.keywordMatch || 0 },
            { name: 'Hard Skills Coverage', score: data.scores.hardSkills || 0 },
            { name: 'Soft Skills Coverage', score: data.scores.softSkills || 0 },
            { name: 'Experience Relevance', score: data.scores.experience || 0 },
            { name: 'Education & Certifications', score: data.scores.education || 0 },
            { name: 'Formatting & Structure', score: data.scores.formatting || 0 },
            { name: 'File Type & Quality', score: data.scores.fileQuality || 0 },
            { name: 'Quantified Achievements', score: data.scores.achievements || 0 },
            { name: 'Readability & Grammar', score: data.scores.readability || 0 }
        ];

        let currentY = startY + 15;
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');

        parameters.forEach((param) => {
            if (currentY > 250) {
                pdf.addPage();
                currentY = 20;
            }

            // Parameter name
            pdf.setTextColor(31, 41, 55);
            pdf.text(param.name, margin, currentY);

            // Score with color coding
            const color = this.getScoreColorRGB(param.score);
            pdf.setTextColor(color[0], color[1], color[2]);
            pdf.text(`${param.score}%`, pageWidth - margin - 20, currentY);

            // Simple progress bar representation
            const barWidth = 60;
            const barY = currentY + 2;
            const barX = pageWidth - margin - barWidth - 25;
            
            // Background bar
            pdf.setDrawColor(243, 244, 246);
            pdf.setLineWidth(2);
            pdf.line(barX, barY, barX + barWidth, barY);

            // Progress bar
            const progressWidth = (barWidth * param.score) / 100;
            pdf.setDrawColor(color[0], color[1], color[2]);
            pdf.line(barX, barY, barX + progressWidth, barY);

            currentY += 8;
        });

        return currentY + 10;
    }

    addRecommendations(pdf, pageWidth, margin, data) {
        pdf.setFontSize(16);
        pdf.setTextColor(31, 41, 55);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Key Recommendations', margin, 25);

        let currentY = 40;
        const maxWidth = pageWidth - (2 * margin);

        // Generate recommendations based on scores
        const recommendations = this.generateRecommendations(data.scores || {});
        
        if (recommendations.length === 0) {
            pdf.setFontSize(12);
            pdf.setTextColor(107, 114, 128);
            pdf.setFont('helvetica', 'normal');
            pdf.text('Great job! Your resume shows excellent ATS compatibility.', margin, currentY);
            pdf.text('Continue to tailor keywords for specific job applications.', margin, currentY + 8);
            return;
        }

        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(31, 41, 55);

        recommendations.forEach((recommendation, index) => {
            if (currentY > 250) {
                pdf.addPage();
                currentY = 20;
            }

            // Bullet point
            pdf.text(`${index + 1}.`, margin, currentY);
            
            // Recommendation text (wrapped)
            const lines = pdf.splitTextToSize(recommendation, maxWidth - 10);
            pdf.text(lines, margin + 8, currentY);
            
            currentY += (lines.length * 5) + 3;
        });
    }

    addFooter(pdf, pageWidth, pageHeight) {
        const footerY = pageHeight - 15;
        
        pdf.setFontSize(8);
        pdf.setTextColor(107, 114, 128);
        pdf.setFont('helvetica', 'normal');
        
        pdf.text('Generated by ResumeATS Pro', margin, footerY);
        pdf.text(`© ${new Date().getFullYear()} All rights reserved`, pageWidth - 60, footerY);
        
        // Page numbers
        const pageCount = pdf.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            pdf.setPage(i);
            pdf.text(`Page ${i} of ${pageCount}`, pageWidth / 2 - 10, footerY);
        }
    }

    getScoreInterpretation(score) {
        if (score >= 90) return 'Excellent ATS Compatibility';
        if (score >= 80) return 'Good ATS Compatibility';
        if (score >= 70) return 'Fair ATS Compatibility';
        if (score >= 60) return 'Needs Improvement';
        return 'Requires Significant Changes';
    }

    getScoreColorRGB(score) {
        if (score >= 80) return [16, 185, 129]; // Green
        if (score >= 60) return [245, 158, 11];  // Yellow
        return [239, 68, 68]; // Red
    }

    generateRecommendations(scores) {
        const recommendations = [];
        
        if (scores.keywordMatch < 75) {
            recommendations.push('Include more relevant keywords from target job descriptions to improve ATS matching');
        }
        if (scores.hardSkills < 70) {
            recommendations.push('Highlight technical skills more prominently in a dedicated skills section');
        }
        if (scores.softSkills < 70) {
            recommendations.push('Demonstrate soft skills through specific examples and quantified achievements');
        }
        if (scores.experience < 75) {
            recommendations.push('Better align work experience descriptions with target role requirements');
        }
        if (scores.education < 70) {
            recommendations.push('Include relevant certifications, courses, and continuing education');
        }
        if (scores.formatting < 80) {
            recommendations.push('Use a cleaner, more ATS-friendly format with consistent section headings');
        }
        if (scores.fileQuality < 85) {
            recommendations.push('Save resume as PDF to preserve formatting across different systems');
        }
        if (scores.achievements < 70) {
            recommendations.push('Add more quantified achievements with specific numbers, percentages, and results');
        }
        if (scores.readability < 75) {
            recommendations.push('Improve readability with better sentence structure and concise language');
        }

        if (recommendations.length === 0) {
            recommendations.push('Your resume shows excellent ATS compatibility across all parameters');
            recommendations.push('Continue to customize keywords for specific job applications');
        }

        return recommendations;
    }
}

// Initialize PDF generator
const pdfGenerator = new PDFGenerator();
window.pdfGenerator = pdfGenerator;