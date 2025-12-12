import { Candidate, Skill, Experience, Education } from '@/lib/types/candidate';
import { PIPELINE_STAGE_LABELS, PipelineStage } from '@/lib/types/outreach';

// ============================================
// CSV Export Utilities
// ============================================

interface CSVExportOptions {
  includeSkills?: boolean;
  includeExperience?: boolean;
  includeEducation?: boolean;
  includePipelineInfo?: boolean;
}

/**
 * Convert candidates to CSV format
 */
export function candidatesToCSV(
  candidates: Candidate[],
  options: CSVExportOptions = {}
): string {
  const {
    includeSkills = true,
    includeExperience = true,
    includeEducation = true,
    includePipelineInfo = true,
  } = options;

  // Build headers
  const baseHeaders = [
    'Name',
    'Title',
    'Company',
    'Location',
    'Email',
    'Phone',
    'LinkedIn',
    'GitHub',
    'Website',
    'Match Score',
    'Source',
    'Tags',
  ];

  const pipelineHeaders = includePipelineInfo
    ? ['Pipeline Stage', 'Response Status', 'Last Contacted', 'Next Follow Up', 'Assigned To']
    : [];

  const skillHeaders = includeSkills ? ['Skills'] : [];
  const experienceHeaders = includeExperience ? ['Experience Summary'] : [];
  const educationHeaders = includeEducation ? ['Education Summary'] : [];

  const headers = [
    ...baseHeaders,
    ...pipelineHeaders,
    ...skillHeaders,
    ...experienceHeaders,
    ...educationHeaders,
  ];

  // Build rows
  const rows = candidates.map((candidate) => {
    const baseData = [
      escapeCSV(candidate.name),
      escapeCSV(candidate.title),
      escapeCSV(candidate.company),
      escapeCSV(candidate.location),
      escapeCSV(candidate.email || ''),
      escapeCSV(candidate.phone || ''),
      escapeCSV(candidate.linkedin || ''),
      escapeCSV(candidate.github || ''),
      escapeCSV(candidate.website || ''),
      candidate.matchScore.toString(),
      escapeCSV(candidate.source),
      escapeCSV(candidate.tags.join('; ')),
    ];

    const pipelineData = includePipelineInfo
      ? [
          escapeCSV(candidate.pipelineStage ? PIPELINE_STAGE_LABELS[candidate.pipelineStage] : 'Not Set'),
          escapeCSV(formatResponseStatus(candidate.responseStatus)),
          candidate.lastContacted ? formatDate(candidate.lastContacted) : '',
          candidate.nextFollowUp ? formatDate(candidate.nextFollowUp) : '',
          escapeCSV(candidate.assignedTo || ''),
        ]
      : [];

    const skillData = includeSkills
      ? [escapeCSV(formatSkillsForCSV(candidate.skills))]
      : [];

    const experienceData = includeExperience
      ? [escapeCSV(formatExperienceForCSV(candidate.experience))]
      : [];

    const educationData = includeEducation
      ? [escapeCSV(formatEducationForCSV(candidate.education))]
      : [];

    return [
      ...baseData,
      ...pipelineData,
      ...skillData,
      ...experienceData,
      ...educationData,
    ];
  });

  // Combine into CSV string
  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n');

  return csvContent;
}

/**
 * Download CSV file
 */
export function downloadCSV(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/**
 * Export candidates to CSV and trigger download
 */
export function exportCandidatesToCSV(
  candidates: Candidate[],
  filename: string = 'candidates-export.csv',
  options?: CSVExportOptions
): void {
  const csv = candidatesToCSV(candidates, options);
  downloadCSV(csv, filename);
}

// ============================================
// PDF Export Utilities
// ============================================

interface PDFExportOptions {
  title?: string;
  includeDetails?: boolean;
  includeSummary?: boolean;
}

/**
 * Generate HTML content for PDF export
 */
export function generatePDFContent(
  candidates: Candidate[],
  options: PDFExportOptions = {}
): string {
  const {
    title = 'Candidate Export',
    includeDetails = true,
    includeSummary = true,
  } = options;

  const candidateCards = candidates
    .map((candidate) => generateCandidateCard(candidate, includeDetails))
    .join('');

  const summarySection = includeSummary
    ? `
    <div class="summary-section">
      <h2>Export Summary</h2>
      <div class="summary-stats">
        <div class="stat">
          <span class="stat-value">${candidates.length}</span>
          <span class="stat-label">Total Candidates</span>
        </div>
        <div class="stat">
          <span class="stat-value">${Math.round(candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length)}%</span>
          <span class="stat-label">Avg Match Score</span>
        </div>
        <div class="stat">
          <span class="stat-value">${new Set(candidates.map(c => c.location.split(',')[0])).size}</span>
          <span class="stat-label">Unique Locations</span>
        </div>
      </div>
    </div>
  `
    : '';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1a1a1a;
      background: #fff;
      padding: 40px;
    }

    .header {
      text-align: center;
      margin-bottom: 40px;
      padding-bottom: 20px;
      border-bottom: 3px solid #8B5CF6;
    }

    .header h1 {
      font-size: 28px;
      color: #8B5CF6;
      margin-bottom: 8px;
    }

    .header .subtitle {
      color: #666;
      font-size: 14px;
    }

    .summary-section {
      background: #f8f9fa;
      padding: 24px;
      border-radius: 8px;
      margin-bottom: 32px;
    }

    .summary-section h2 {
      font-size: 18px;
      margin-bottom: 16px;
      color: #333;
    }

    .summary-stats {
      display: flex;
      gap: 32px;
    }

    .stat {
      text-align: center;
    }

    .stat-value {
      display: block;
      font-size: 32px;
      font-weight: bold;
      color: #8B5CF6;
    }

    .stat-label {
      font-size: 12px;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .candidate-card {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 24px;
      margin-bottom: 24px;
      page-break-inside: avoid;
    }

    .candidate-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;
    }

    .candidate-name {
      font-size: 20px;
      font-weight: 600;
      color: #1a1a1a;
    }

    .candidate-title {
      color: #666;
      font-size: 14px;
    }

    .match-score {
      background: #8B5CF6;
      color: white;
      padding: 6px 12px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 14px;
    }

    .candidate-details {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 16px;
    }

    .detail-item {
      font-size: 13px;
    }

    .detail-label {
      color: #666;
      font-weight: 500;
    }

    .detail-value {
      color: #333;
    }

    .section-title {
      font-size: 14px;
      font-weight: 600;
      color: #333;
      margin: 16px 0 8px;
      padding-bottom: 4px;
      border-bottom: 1px solid #e0e0e0;
    }

    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .skill-tag {
      background: #f0f0f0;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 12px;
      color: #555;
    }

    .experience-item, .education-item {
      margin-bottom: 12px;
      padding-left: 12px;
      border-left: 2px solid #8B5CF6;
    }

    .exp-title {
      font-weight: 600;
      font-size: 14px;
    }

    .exp-company {
      color: #666;
      font-size: 13px;
    }

    .exp-dates {
      color: #888;
      font-size: 12px;
    }

    .summary-text {
      font-size: 13px;
      color: #555;
      background: #f8f9fa;
      padding: 12px;
      border-radius: 6px;
    }

    .footer {
      text-align: center;
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e0e0e0;
      color: #888;
      font-size: 12px;
    }

    @media print {
      body {
        padding: 20px;
      }
      .candidate-card {
        break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${title}</h1>
    <p class="subtitle">Generated on ${new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })}</p>
  </div>

  ${summarySection}

  <div class="candidates-list">
    ${candidateCards}
  </div>

  <div class="footer">
    <p>Exported from Talist.ai - AI-Powered Talent Discovery Platform</p>
  </div>
</body>
</html>
`;
}

function generateCandidateCard(candidate: Candidate, includeDetails: boolean): string {
  const skillsHtml = candidate.skills
    .slice(0, 10)
    .map((skill) => `<span class="skill-tag">${escapeHtml(skill.name)}</span>`)
    .join('');

  const experienceHtml = includeDetails
    ? candidate.experience
        .slice(0, 3)
        .map(
          (exp) => `
        <div class="experience-item">
          <div class="exp-title">${escapeHtml(exp.title)}</div>
          <div class="exp-company">${escapeHtml(exp.company)}</div>
          <div class="exp-dates">${formatDateRange(exp.startDate, exp.endDate, exp.current)}</div>
        </div>
      `
        )
        .join('')
    : '';

  const educationHtml = includeDetails
    ? candidate.education
        .slice(0, 2)
        .map(
          (edu) => `
        <div class="education-item">
          <div class="exp-title">${escapeHtml(edu.degree)} in ${escapeHtml(edu.field)}</div>
          <div class="exp-company">${escapeHtml(edu.institution)}</div>
        </div>
      `
        )
        .join('')
    : '';

  return `
    <div class="candidate-card">
      <div class="candidate-header">
        <div>
          <div class="candidate-name">${escapeHtml(candidate.name)}</div>
          <div class="candidate-title">${escapeHtml(candidate.title)} at ${escapeHtml(candidate.company)}</div>
        </div>
        <div class="match-score">${candidate.matchScore}% Match</div>
      </div>

      <div class="candidate-details">
        <div class="detail-item">
          <span class="detail-label">Location:</span>
          <span class="detail-value">${escapeHtml(candidate.location)}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Email:</span>
          <span class="detail-value">${escapeHtml(candidate.email || 'N/A')}</span>
        </div>
        ${candidate.linkedin ? `
        <div class="detail-item">
          <span class="detail-label">LinkedIn:</span>
          <span class="detail-value">${escapeHtml(candidate.linkedin)}</span>
        </div>
        ` : ''}
        ${candidate.pipelineStage ? `
        <div class="detail-item">
          <span class="detail-label">Stage:</span>
          <span class="detail-value">${PIPELINE_STAGE_LABELS[candidate.pipelineStage]}</span>
        </div>
        ` : ''}
      </div>

      ${candidate.summary || candidate.aiSummary ? `
      <div class="section-title">Summary</div>
      <div class="summary-text">${escapeHtml(candidate.aiSummary || candidate.summary)}</div>
      ` : ''}

      <div class="section-title">Skills</div>
      <div class="skills-list">${skillsHtml}</div>

      ${includeDetails && experienceHtml ? `
      <div class="section-title">Experience</div>
      ${experienceHtml}
      ` : ''}

      ${includeDetails && educationHtml ? `
      <div class="section-title">Education</div>
      ${educationHtml}
      ` : ''}
    </div>
  `;
}

/**
 * Open PDF print dialog
 */
export function exportCandidatesToPDF(
  candidates: Candidate[],
  options?: PDFExportOptions
): void {
  const html = generatePDFContent(candidates, options);
  const printWindow = window.open('', '_blank');

  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();

    // Wait for content to load then trigger print
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 250);
    };
  }
}

// ============================================
// Helper Functions
// ============================================

function escapeCSV(value: string): string {
  if (!value) return '';
  // Escape quotes and wrap in quotes if contains comma, newline, or quotes
  const escaped = value.replace(/"/g, '""');
  if (escaped.includes(',') || escaped.includes('\n') || escaped.includes('"')) {
    return `"${escaped}"`;
  }
  return escaped;
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatDateRange(start: Date | string, end?: Date | string, current?: boolean): string {
  const startDate = new Date(start);
  const startStr = startDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  });

  if (current) {
    return `${startStr} - Present`;
  }

  if (end) {
    const endDate = new Date(end);
    const endStr = endDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
    });
    return `${startStr} - ${endStr}`;
  }

  return startStr;
}

function formatResponseStatus(status?: string): string {
  const statusMap: Record<string, string> = {
    not_contacted: 'Not Contacted',
    no_response: 'No Response',
    responded: 'Responded',
    interested: 'Interested',
    not_interested: 'Not Interested',
  };
  return status ? statusMap[status] || status : 'Not Set';
}

function formatSkillsForCSV(skills: Skill[]): string {
  return skills.map((s) => `${s.name}${s.level ? ` (${s.level})` : ''}`).join('; ');
}

function formatExperienceForCSV(experience: Experience[]): string {
  return experience
    .slice(0, 3)
    .map((exp) => `${exp.title} at ${exp.company}`)
    .join('; ');
}

function formatEducationForCSV(education: Education[]): string {
  return education
    .map((edu) => `${edu.degree} in ${edu.field} - ${edu.institution}`)
    .join('; ');
}
