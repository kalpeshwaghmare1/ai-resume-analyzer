export interface ATSResult {
  atsScore: number;
  resumeHealth: 'Excellent' | 'Good' | 'Needs Improvement';
  breakdown: {
    contactInfo: number;
    skills: number;
    experience: number;
    education: number;
    keywords: number;
    formatting: number;
  };
  statistics: {
    wordCount: number;
    skillsFound: number;
    experienceSections: number;
    educationSections: number;
    missingKeywordsCount: number;
  };
  skills: {
    frontend: string[];
    backend: string[];
    tools: string[];
    database: string[];
    cloud: string[];
  };
  missingKeywords: string[];
}

const SKILL_DB = {
  frontend: ['react', 'vue', 'angular', 'typescript', 'javascript', 'html', 'css', 'tailwind', 'next.js', 'svelte', 'redux', 'bootstrap'],
  backend: ['node.js', 'express', 'python', 'django', 'flask', 'java', 'spring', 'c#', '.net', 'ruby', 'rails', 'go', 'php', 'graphql', 'rest'],
  tools: ['git', 'github', 'gitlab', 'bitbucket', 'docker', 'kubernetes', 'jenkins', 'jira', 'webpack', 'vite', 'linux'],
  database: ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'dynamodb', 'cassandra', 'firebase'],
  cloud: ['aws', 'azure', 'gcp', 'google cloud', 'heroku', 'vercel', 'netlify', 'cloudflare']
};

const ATS_KEYWORDS = [
  'agile', 'scrum', 'leadership', 'teamwork', 'communication', 'problem solving',
  'api', 'ci/cd', 'testing', 'unit testing', 'jest', 'cypress', 'optimization',
  'performance', 'scalability', 'architecture', 'design patterns', 'microservices'
];

export function analyzeResume(text: string): ATSResult {
  const normalizedText = text.toLowerCase();
  
  // 1. Contact Information (10 pts)
  let contactScore = 0;
  const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text);
  const hasPhone = /(\+\d{1,2}\s?)?1?-?\.?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test(text);
  const hasLinkedIn = /linkedin\.com\/in\/[a-zA-Z0-9_-]+/.test(normalizedText);
  
  if (hasEmail) contactScore += 4;
  if (hasPhone) contactScore += 3;
  if (hasLinkedIn) contactScore += 3;

  // 2. Skills Detection (20 pts)
  const foundSkills = {
    frontend: [] as string[],
    backend: [] as string[],
    tools: [] as string[],
    database: [] as string[],
    cloud: [] as string[],
  };

  let totalSkillsFound = 0;
  Object.keys(SKILL_DB).forEach((category) => {
    const skills = SKILL_DB[category as keyof typeof SKILL_DB];
    skills.forEach(skill => {
      // Basic word boundary regex to avoid partial matches
      const regex = new RegExp(`\\b${skill.replace(/\./g, '\\.')}\\b`, 'i');
      if (regex.test(text)) {
        foundSkills[category as keyof typeof SKILL_DB].push(skill);
        totalSkillsFound++;
      }
    });
  });

  const skillsScore = Math.min(20, (totalSkillsFound / 10) * 20); // Max 20 points if 10+ skills found

  // 3. Experience Detection (25 pts)
  let expScore = 0;
  let experienceSections = 0;
  const expKeywords = ['experience', 'work experience', 'professional experience', 'employment'];
  const hasExpSection = expKeywords.some(kw => new RegExp(`\\b${kw}\\b`, 'i').test(text));
  if (hasExpSection) {
    expScore += 10;
    experienceSections = 1;
    // Count bullet points or dates as a heuristic for experience depth
    const dateRegex = /\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* \d{4}\b/gi;
    const dates = text.match(dateRegex);
    if (dates && dates.length > 0) {
      expScore += Math.min(10, dates.length * 2);
      experienceSections = Math.ceil(dates.length / 2);
    }
    const bullets = text.match(/•|-/g);
    if (bullets && bullets.length > 5) {
      expScore += 5;
    }
  }

  // 4. Education Detection (15 pts)
  let eduScore = 0;
  let educationSections = 0;
  const eduKeywords = ['education', 'academic background'];
  const hasEduSection = eduKeywords.some(kw => new RegExp(`\\b${kw}\\b`, 'i').test(text));
  if (hasEduSection) {
    eduScore += 8;
    educationSections = 1;
    const degrees = ['bachelor', 'bs', 'b.s', 'master', 'ms', 'm.s', 'phd', 'university', 'college'];
    const hasDegree = degrees.some(deg => new RegExp(`\\b${deg.replace(/\./g, '\\.')}\\b`, 'i').test(text));
    if (hasDegree) {
      eduScore += 7;
      educationSections = text.match(/university|college/gi)?.length || 1;
    }
  }

  // 5. Keyword Analysis (15 pts)
  let keywordScore = 0;
  const missingKeywords: string[] = [];
  ATS_KEYWORDS.forEach(kw => {
    if (new RegExp(`\\b${kw}\\b`, 'i').test(text)) {
      keywordScore += (15 / ATS_KEYWORDS.length);
    } else {
      missingKeywords.push(kw);
    }
  });
  keywordScore = Math.min(15, keywordScore);

  // 6. Formatting Analysis (15 pts)
  let formattingScore = 0;
  const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
  
  if (wordCount > 300 && wordCount < 1000) {
    formattingScore += 10; // Optimal length
  } else if (wordCount >= 1000) {
    formattingScore += 5; // Too long
  } else if (wordCount >= 100) {
    formattingScore += 5; // Too short
  }

  if (hasExpSection && hasEduSection && totalSkillsFound > 0) {
    formattingScore += 5; // Completeness
  }

  // Aggregation
  const totalScore = Math.round(contactScore + skillsScore + expScore + eduScore + keywordScore + formattingScore);
  const finalScore = Math.min(100, Math.max(0, totalScore));

  let resumeHealth: ATSResult['resumeHealth'] = 'Needs Improvement';
  if (finalScore >= 80) resumeHealth = 'Excellent';
  else if (finalScore >= 60) resumeHealth = 'Good';



  return {
    atsScore: finalScore,
    resumeHealth,
    breakdown: {
      contactInfo: Math.round(contactScore),
      skills: Math.round(skillsScore),
      experience: Math.round(expScore),
      education: Math.round(eduScore),
      keywords: Math.round(keywordScore),
      formatting: Math.round(formattingScore),
    },
    statistics: {
      wordCount,
      skillsFound: totalSkillsFound,
      experienceSections,
      educationSections,
      missingKeywordsCount: missingKeywords.length,
    },
    skills: foundSkills,
    missingKeywords
  };
}
