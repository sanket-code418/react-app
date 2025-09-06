import React from 'react'

const technologies = [
  { id: 1, title: "Pandas", difficulty: "Medium", duration: 3, scope: ["data science"] },
  { id: 2, title: "NumPy", difficulty: "Medium", duration: 3, scope: ["data science"] },
  { id: 3, title: "Matplotlib", difficulty: "Medium", duration: 2, scope: ["data science", "visualization"] },
  { id: 4, title: "Seaborn", difficulty: "Medium", duration: 2, scope: ["data science", "visualization"] },
  { id: 5, title: "Scikit-learn", difficulty: "Hard", duration: 4, scope: ["machine learning"] },
  { id: 6, title: "PyTorch", difficulty: "Hard", duration: 5, scope: ["machine learning", "AI"] },
  { id: 7, title: "OpenCV", difficulty: "Hard", duration: 4, scope: ["computer vision", "AI"] },
  { id: 8, title: "Hugging Face", difficulty: "Hard", duration: 5, scope: ["AI", "NLP"] },
  { id: 9, title: "LangChain", difficulty: "Medium", duration: 3, scope: ["AI", "NLP"] },
  { id: 10, title: "Selenium", difficulty: "Medium", duration: 3, scope: ["testing", "automation"] },
  { id: 11, title: "Appium", difficulty: "Medium", duration: 3, scope: ["mobile testing", "automation"] },
  { id: 12, title: "Terraform", difficulty: "Hard", duration: 4, scope: ["devops", "infrastructure"] },
  { id: 13, title: "Ansible", difficulty: "Hard", duration: 4, scope: ["devops", "automation"] },
  { id: 14, title: "Vagrant", difficulty: "Medium", duration: 3, scope: ["devops", "virtualization"] },
  { id: 15, title: "Elasticsearch", difficulty: "Hard", duration: 5, scope: ["backend", "search engine"] },
  { id: 16, title: "Kibana", difficulty: "Medium", duration: 3, scope: ["visualization", "devops"] },
  { id: 17, title: "Logstash", difficulty: "Medium", duration: 3, scope: ["data ingestion", "devops"] },
  { id: 18, title: "Prometheus", difficulty: "Medium", duration: 3, scope: ["monitoring", "devops"] },
  { id: 19, title: "Grafana", difficulty: "Medium", duration: 3, scope: ["visualization", "devops"] },
  { id: 20, title: "Jenkins", difficulty: "Medium", duration: 4, scope: ["CI/CD", "devops"] },
  { id: 21, title: "CircleCI", difficulty: "Medium", duration: 3, scope: ["CI/CD", "devops"] },
  { id: 22, title: "Bitbucket", difficulty: "Easy", duration: 2, scope: ["version control"] },
  { id: 23, title: "WebAssembly", difficulty: "Hard", duration: 4, scope: ["web development", "low-level"] },
  { id: 24, title: "Figma", difficulty: "Easy", duration: 2, scope: ["design"] },
  { id: 25, title: "Adobe XD", difficulty: "Easy", duration: 2, scope: ["design"] },
  { id: 26, title: "InVision", difficulty: "Easy", duration: 2, scope: ["design", "prototyping"] },
  { id: 27, title: "Jira", difficulty: "Easy", duration: 1, scope: ["project management"] },
  { id: 28, title: "Confluence", difficulty: "Easy", duration: 1, scope: ["documentation"] },
  { id: 29, title: "Notion", difficulty: "Easy", duration: 1, scope: ["productivity", "documentation"] },
  { id: 30, title: "Trello", difficulty: "Easy", duration: 1, scope: ["project management"] },
  { id: 31, title: "Heroku", difficulty: "Medium", duration: 2, scope: ["deployment", "cloud"] },
  { id: 32, title: "Netlify", difficulty: "Easy", duration: 2, scope: ["deployment", "web development"] },
  { id: 33, title: "Vercel", difficulty: "Easy", duration: 2, scope: ["deployment", "web development"] },
  { id: 34, title: "Parcel", difficulty: "Medium", duration: 2, scope: ["frontend", "build tools"] },
  { id: 35, title: "Webpack", difficulty: "Hard", duration: 4, scope: ["frontend", "build tools"] },
  { id: 36, title: "Rollup", difficulty: "Medium", duration: 3, scope: ["frontend", "build tools"] },
  { id: 37, title: "Babel", difficulty: "Medium", duration: 3, scope: ["frontend", "transpiler"] },
  { id: 38, title: "ESLint", difficulty: "Easy", duration: 2, scope: ["frontend", "linting"] },
  { id: 39, title: "Prettier", difficulty: "Easy", duration: 1, scope: ["frontend", "code formatting"] },
  { id: 40, title: "Vitest", difficulty: "Medium", duration: 2, scope: ["testing", "frontend"] },
  { id: 41, title: "Storybook", difficulty: "Medium", duration: 3, scope: ["frontend", "UI components"] },
  { id: 42, title: "Chakra UI", difficulty: "Medium", duration: 2, scope: ["frontend", "UI"] },
  { id: 43, title: "Material UI", difficulty: "Medium", duration: 2, scope: ["frontend", "UI"] },
  { id: 44, title: "Emotion", difficulty: "Medium", duration: 2, scope: ["frontend", "CSS-in-JS"] },
  { id: 45, title: "Framer Motion", difficulty: "Medium", duration: 2, scope: ["frontend", "animation"] },
  { id: 46, title: "Expo", difficulty: "Medium", duration: 3, scope: ["mobile development"] },
  { id: 47, title: "Tauri", difficulty: "Hard", duration: 4, scope: ["desktop apps", "web"] },
  { id: 48, title: "Electron", difficulty: "Hard", duration: 4, scope: ["desktop apps", "web"] },
  { id: 49, title: "Capacitor", difficulty: "Medium", duration: 3, scope: ["mobile development", "web"] },
  { id: 50, title: "Quasar", difficulty: "Medium", duration: 3, scope: ["mobile development", "web development"] }
]

const Comp1 = () => {

    function displayRow(props){
        return(
            <tr>
                <td>{props.id}</td>
                <td>{props.title}</td>
                <td>{props.difficulty}</td>
                <td>{props.duration}</td>
                <td>{props.scope}</td>
            </tr>
        )
    }
    
    return (
        <div>
            <table border={1}>
                <tr>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Difficulty</th>
                    <th>Duration</th>
                    <th>Scope</th>
                </tr>
                {
                    technologies.map(displayRow)
                }
            </table>
        </div>
    )
}

export default Comp1