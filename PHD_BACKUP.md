# PhD References Backup
## This file contains all PhD references that were removed from the site
## Can be restored by reversing these changes

### 1. Homepage Hero Section (src/app/(public)/page.jsx)
**Line 25-26:**
- REMOVED: `<h2 className="hero-subtitle">PhD Researcher in AI & Deep Learning</h2>`
- REPLACED WITH: `<h2 className="hero-subtitle">AI Researcher & Deep Learning Expert</h2>`

### 2. Homepage About Me Section (src/app/(public)/page.jsx)
**Line 135:**
- REMOVED: `PhD Researcher in Artificial Intelligence and Deep Learning, working on computer vision, multimodal learning and models that generalize to new environments. I hold a First-Class Honours degree in Computer Science (CGPA 3.73/4) and have published in machine learning and AI. My work focuses on building practical AI systems that perform reliably in the real world.`
- REPLACED WITH: `AI Researcher and Deep Learning Expert, working on computer vision, multimodal learning and models that generalize to new environments. I hold a First-Class Honours degree in Computer Science (CGPA 3.73/4) and have published in machine learning and AI. My work focuses on building practical AI systems that perform reliably in the real world.`

### 3. Layout Metadata (src/app/layout.js)
**Line 20 - Description:**
- REMOVED: `Dr. Marwah Al-Helali - PhD Researcher in Artificial Intelligence and Deep Learning. Specializing in machine learning, predictive modeling, and intelligent systems. Published researcher in AI and medical imaging.`
- REPLACED WITH: `Dr. Marwah Al-Helali - AI Researcher and Deep Learning Expert. Specializing in machine learning, predictive modeling, and intelligent systems. Published researcher in AI and medical imaging.`

**Line 27 - Keywords:**
- REMOVED: `"PhD Researcher",` from keywords array

**Line 55 - OpenGraph Description:**
- REMOVED: `description: 'PhD Researcher in Artificial Intelligence and Deep Learning, specializing in machine learning and intelligent systems.',`
- REPLACED WITH: `description: 'AI Researcher and Deep Learning Expert, specializing in machine learning and intelligent systems.',`

**Line 68 - Twitter Description:**
- REMOVED: `description: 'PhD Researcher in AI and Deep Learning',`
- REPLACED WITH: `description: 'AI Researcher & Deep Learning Expert',`

**Line 81-82 - Schema.org jobTitle and description:**
- REMOVED: `"jobTitle": "PhD Researcher",`
- REPLACED WITH: `"jobTitle": "AI Researcher",`
- REMOVED: `"description": "PhD Researcher in Artificial Intelligence and Deep Learning",`
- REPLACED WITH: `"description": "AI Researcher and Deep Learning Expert in Artificial Intelligence and Deep Learning",`

### 4. Database - Education Record
**PhD Education Entry:**
- Keep the education record but hide it from display
- Current record: `Doctor of Philosophy (PhD) in Computing` at Multimedia University, Malaysia (2025-Present)
- Status: HIDDEN (not deleted, can be shown again)

### 5. Photo Logic (src/app/(public)/page.jsx)
**Line 155-157:**
- Keep the logic but it won't match anything if PhD education is hidden
- Code remains: `else if (ed.degree.toLowerCase().includes("phd") || ed.degree.toLowerCase().includes("philosophy"))`

## Restoration Instructions:
1. Reverse all text changes above
2. Show PhD education record in database (currently hidden)
3. Run `git revert <commit-hash>` to restore all changes at once
