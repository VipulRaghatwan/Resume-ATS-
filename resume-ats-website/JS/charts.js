// Chart Management for Analysis Results
class ChartManager {
    constructor() {
        this.charts = {};
        this.colors = {
            primary: '#6366f1',
            secondary: '#f43f5e',
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444',
            info: '#06b6d4',
            purple: '#8b5cf6',
            pink: '#ec4899',
            indigo: '#4f46e5'
        };
    }

    // Create radar chart for skills overview
    createRadarChart(containerId, data) {
        const ctx = document.getElementById(containerId);
        if (!ctx) return null;

        const labels = [
            'Keyword Match',
            'Hard Skills',
            'Soft Skills', 
            'Experience',
            'Education',
            'Formatting',
            'File Quality',
            'Achievements',
            'Readability'
        ];

        const chartData = {
            labels: labels,
            datasets: [{
                label: 'Your Resume',
                data: data,
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: this.colors.primary,
                borderWidth: 3,
                pointBackgroundColor: this.colors.primary,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8,
                tension: 0.1
            }]
        };

        const config = {
            type: 'radar',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        ticks: {
                            stepSize: 20,
                            color: 'rgba(107, 114, 128, 0.8)',
                            font: {
                                size: 12
                            }
                        },
                        grid: {
                            color: 'rgba(107, 114, 128, 0.2)'
                        },
                        angleLines: {
                            color: 'rgba(107, 114, 128, 0.2)'
                        },
                        pointLabels: {
                            color: 'var(--text-primary)',
                            font: {
                                size: 13,
                                weight: '500'
                            },
                            padding: 20
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(17, 24, 39, 0.95)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: this.colors.primary,
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.r}/100`;
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeOutQuart'
                }
            }
        };

        this.charts[containerId] = new Chart(ctx, config);
        return this.charts[containerId];
    }

    // Create bar chart for parameter breakdown
    createBarChart(containerId, data) {
        const ctx = document.getElementById(containerId);
        if (!ctx) return null;

        const labels = [
            'Keywords',
            'Hard Skills',
            'Soft Skills',
            'Experience',
            'Education',
            'Format',
            'File Quality',
            'Achievements',
            'Readability'
        ];

        const backgroundColors = [
            this.colors.primary,
            this.colors.success,
            this.colors.info,
            this.colors.warning,
            this.colors.purple,
            this.colors.pink,
            this.colors.indigo,
            this.colors.secondary,
            this.colors.error
        ];

        const chartData = {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: backgroundColors.map(color => color + '20'),
                borderColor: backgroundColors,
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
            }]
        };

        const config = {
            type: 'bar',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20,
                            color: 'var(--text-secondary)',
                            callback: function(value) {
                                return value + '%';
                            }
                        },
                        grid: {
                            color: 'var(--border-color)',
                            borderDash: [2, 2]
                        }
                    },
                    x: {
                        ticks: {
                            color: 'var(--text-primary)',
                            font: {
                                size: 12,
                                weight: '500'
                            }
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(17, 24, 39, 0.95)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: this.colors.primary,
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return `Score: ${context.parsed.y}/100`;
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    delay: (context) => context.dataIndex * 100,
                    easing: 'easeOutQuart'
                }
            }
        };

        this.charts[containerId] = new Chart(ctx, config);
        return this.charts[containerId];
    }

    // Destroy all charts
    destroyAll() {
        Object.values(this.charts).forEach(chart => {
            if (chart) {
                chart.destroy();
            }
        });
        this.charts = {};
    }
}

// Initialize chart manager
const chartManager = new ChartManager();
window.chartManager = chartManager;