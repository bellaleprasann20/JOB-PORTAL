// Simple resume parser (can be enhanced with actual PDF parsing libraries)
class ResumeParser {
  // Extract skills from resume text
  extractSkills(resumeText) {
    const commonSkills = [
      'javascript', 'python', 'java', 'react', 'node', 'angular', 'vue',
      'mongodb', 'sql', 'aws', 'docker', 'kubernetes', 'git', 'agile',
      'html', 'css', 'typescript', 'express', 'django', 'flask', 'spring',
      'postgresql', 'mysql', 'redis', 'graphql', 'rest api', 'microservices',
    ];

    const foundSkills = [];
    const lowerCaseText = resumeText.toLowerCase();

    commonSkills.forEach((skill) => {
      if (lowerCaseText.includes(skill)) {
        foundSkills.push(skill);
      }
    });

    return foundSkills;
  }

  // Extract email from resume text
  extractEmail(resumeText) {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
    const match = resumeText.match(emailRegex);
    return match ? match[0] : null;
  }

  // Extract phone number from resume text
  extractPhone(resumeText) {
    const phoneRegex = /(\+?\d{1,3}[-.]?)?\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}/;
    const match = resumeText.match(phoneRegex);
    return match ? match[0] : null;
  }

  // Parse resume and extract information
  async parseResume(filePath) {
    try {
      // This is a placeholder. In production, you would use libraries like:
      // - pdf-parse for PDFs
      // - mammoth for DOCX
      // - textract for various formats

      return {
        skills: [],
        email: null,
        phone: null,
        experience: null,
      };
    } catch (error) {
      console.error('Error parsing resume:', error);
      return null;
    }
  }

  // Calculate match score between resume and job requirements
  calculateMatchScore(resumeSkills, jobSkills) {
    if (!resumeSkills || !jobSkills || jobSkills.length === 0) {
      return 0;
    }

    const matchedSkills = resumeSkills.filter((skill) =>
      jobSkills.some((jobSkill) =>
        jobSkill.toLowerCase().includes(skill.toLowerCase())
      )
    );

    return Math.round((matchedSkills.length / jobSkills.length) * 100);
  }
}

export default new ResumeParser();