"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

/* ---------------- QUESTIONS DATABASE ---------------- */

const QUESTIONS = {
 frontend: [
  { question: "What is HTML?", correctAnswer: "HTML structures web pages using markup." },
  { question: "What is CSS?", correctAnswer: "CSS styles web pages." },
  { question: "What is JavaScript?", correctAnswer: "JavaScript adds interactivity." },
  { question: "What is DOM?", correctAnswer: "Document object model of web page." },
  { question: "What is responsive design?", correctAnswer: "Design adapts to screen sizes." },
  { question: "What is Flexbox?", correctAnswer: "CSS layout system for alignment." },
  { question: "What is CSS Grid?", correctAnswer: "Two dimensional layout system." },
  { question: "What is viewport?", correctAnswer: "Visible area of webpage." },
  { question: "What is media query?", correctAnswer: "CSS for responsive design." },
  { question: "What is box model?", correctAnswer: "Margin padding border content." },
  { question: "Inline vs block elements?", correctAnswer: "Different display behavior." },
  { question: "What is local storage?", correctAnswer: "Browser storage for data." },
  { question: "What is session storage?", correctAnswer: "Temporary browser storage." },
  { question: "What is event bubbling?", correctAnswer: "Event propagates upward." },
  { question: "What is event delegation?", correctAnswer: "Handling events using parent." },
  { question: "What is async await?", correctAnswer: "Handle async operations." },
  { question: "What is fetch API?", correctAnswer: "Make HTTP requests." },
  { question: "What is CORS?", correctAnswer: "Cross origin resource sharing." },
  { question: "What is CDN?", correctAnswer: "Content delivery network." },
  { question: "What is SEO?", correctAnswer: "Optimize search ranking." },
  { question: "What are semantic tags?", correctAnswer: "Tags with meaning." },
  { question: "What is accessibility?", correctAnswer: "Making web usable for all." },
  { question: "What is lazy loading?", correctAnswer: "Load images when needed." },
  { question: "What is bundling?", correctAnswer: "Combining files." },
  { question: "What is minification?", correctAnswer: "Reducing file size." },
  { question: "What is SPA?", correctAnswer: "Single page application." },
  { question: "What is hydration?", correctAnswer: "Attaching JS to HTML." },
  { question: "What is SSR?", correctAnswer: "Server side rendering." },
  { question: "What is CSR?", correctAnswer: "Client side rendering." },
  { question: "What is browser rendering?", correctAnswer: "Process of displaying page." }
],

  backend: [
  { question: "What is backend?", correctAnswer: "Server side logic." },
  { question: "What is REST API?", correctAnswer: "API using HTTP methods." },
  { question: "What is Node.js?", correctAnswer: "JavaScript runtime." },
  { question: "What is Express?", correctAnswer: "Node.js framework." },
  { question: "What is middleware?", correctAnswer: "Function before response." },
  { question: "What is authentication?", correctAnswer: "Verify user identity." },
  { question: "What is authorization?", correctAnswer: "Check permissions." },
  { question: "What is JWT?", correctAnswer: "Token for authentication." },
  { question: "What is CRUD?", correctAnswer: "Create read update delete." },
  { question: "What is database?", correctAnswer: "Store data." },
  { question: "What is SQL?", correctAnswer: "Query language." },
  { question: "What is NoSQL?", correctAnswer: "Non relational database." },
  { question: "What is MongoDB?", correctAnswer: "NoSQL database." },
  { question: "What is indexing?", correctAnswer: "Improve query speed." },
  { question: "What is caching?", correctAnswer: "Store data temporarily." },
  { question: "What is Redis?", correctAnswer: "In memory cache database." },
  { question: "What is load balancing?", correctAnswer: "Distribute traffic." },
  { question: "What is API?", correctAnswer: "Interface for communication." },
  { question: "What is rate limiting?", correctAnswer: "Limit API usage." },
  { question: "What is hashing?", correctAnswer: "Secure data transformation." },
  { question: "What is encryption?", correctAnswer: "Secure data." },
  { question: "What is SQL injection?", correctAnswer: "Database attack." },
  { question: "What is server?", correctAnswer: "Handles requests." },
  { question: "What is microservices?", correctAnswer: "Small services architecture." },
  { question: "What is monolith?", correctAnswer: "Single application." },
  { question: "What is Docker?", correctAnswer: "Containerization tool." },
  { question: "What is deployment?", correctAnswer: "Publishing app." },
  { question: "What is logging?", correctAnswer: "Tracking events." },
  { question: "What is error handling?", correctAnswer: "Managing errors." },
  { question: "What is scalability?", correctAnswer: "Handle growth." }
],

 react: [
  { question: "What is React?", correctAnswer: "JavaScript library for UI." },
  { question: "What is JSX?", correctAnswer: "HTML inside JavaScript." },
  { question: "What is component?", correctAnswer: "Reusable UI block." },
  { question: "What are props?", correctAnswer: "Data passed to components." },
  { question: "What is state?", correctAnswer: "Component internal data." },
  { question: "What is useState?", correctAnswer: "Hook to manage state." },
  { question: "What is useEffect?", correctAnswer: "Handle side effects." },
  { question: "What is Virtual DOM?", correctAnswer: "Lightweight DOM copy." },
  { question: "What are hooks?", correctAnswer: "Functions using React features." },
  { question: "What is React Fragment?", correctAnswer: "Group elements without DOM node." },
  { question: "What is key in React?", correctAnswer: "Unique identifier for elements." },
  { question: "What is conditional rendering?", correctAnswer: "Render based on condition." },
  { question: "What is event handling?", correctAnswer: "Handling user actions." },
  { question: "What is lifting state up?", correctAnswer: "Sharing state between components." },
  { question: "What is context API?", correctAnswer: "Global state management." },
  { question: "What is Redux?", correctAnswer: "State management library." },
  { question: "What is useRef?", correctAnswer: "Access DOM elements." },
  { question: "What is useMemo?", correctAnswer: "Optimize performance." },
  { question: "What is useCallback?", correctAnswer: "Memoize functions." },
  { question: "What is controlled component?", correctAnswer: "Form controlled by state." },
  { question: "What is uncontrolled component?", correctAnswer: "Form using DOM." },
  { question: "What is routing?", correctAnswer: "Navigation between pages." },
  { question: "What is React Router?", correctAnswer: "Routing library." },
  { question: "What is lazy loading?", correctAnswer: "Load components when needed." },
  { question: "What is Suspense?", correctAnswer: "Handle loading fallback." },
  { question: "What is SSR?", correctAnswer: "Server side rendering." },
  { question: "What is CSR?", correctAnswer: "Client side rendering." },
  { question: "What is hydration?", correctAnswer: "Attach JS to HTML." },
  { question: "What is reconciliation?", correctAnswer: "DOM diffing process." },
  { question: "What is performance optimization?", correctAnswer: "Improve app speed." }
],

  /* -------- NEW ROLES -------- */

  "data analyst": [
  { question: "What is data analysis?", correctAnswer: "Inspecting and modeling data." },
  { question: "What is Excel?", correctAnswer: "Spreadsheet tool." },
  { question: "What is SQL?", correctAnswer: "Database query language." },
  { question: "What is data cleaning?", correctAnswer: "Removing errors." },
  { question: "What is data visualization?", correctAnswer: "Charts and graphs." },
  { question: "What is dashboard?", correctAnswer: "Visual metrics display." },
  { question: "What is correlation?", correctAnswer: "Relationship measure." },
  { question: "What is regression?", correctAnswer: "Prediction technique." },
  { question: "What is mean?", correctAnswer: "Average value." },
  { question: "What is median?", correctAnswer: "Middle value." },
  { question: "What is mode?", correctAnswer: "Most frequent value." },
  { question: "What is standard deviation?", correctAnswer: "Measure spread." },
  { question: "What is variance?", correctAnswer: "Spread squared." },
  { question: "What is outlier?", correctAnswer: "Extreme value." },
  { question: "What is ETL?", correctAnswer: "Extract transform load." },
  { question: "What is big data?", correctAnswer: "Large datasets." },
  { question: "What is Power BI?", correctAnswer: "Visualization tool." },
  { question: "What is Tableau?", correctAnswer: "Data visualization tool." },
  { question: "What is pivot table?", correctAnswer: "Summarize data." },
  { question: "What is filtering?", correctAnswer: "Selecting data." },
  { question: "What is grouping?", correctAnswer: "Organizing data." },
  { question: "What is normalization?", correctAnswer: "Database optimization." },
  { question: "What is KPI?", correctAnswer: "Performance metric." },
  { question: "What is hypothesis testing?", correctAnswer: "Statistical testing." },
  { question: "What is sampling?", correctAnswer: "Subset of data." },
  { question: "What is data mining?", correctAnswer: "Finding patterns." },
  { question: "What is clustering?", correctAnswer: "Grouping similar data." },
  { question: "What is classification?", correctAnswer: "Categorizing data." },
  { question: "What is time series?", correctAnswer: "Data over time." },
  { question: "What is data warehouse?", correctAnswer: "Central data storage." }
],

 "python developer": [
  { question: "What is Python?", correctAnswer: "High level language." },
  { question: "What is list?", correctAnswer: "Ordered mutable collection." },
  { question: "What is tuple?", correctAnswer: "Immutable collection." },
  { question: "What is dictionary?", correctAnswer: "Key value pairs." },
  { question: "What is set?", correctAnswer: "Unique collection." },
  { question: "What is function?", correctAnswer: "Reusable code block." },
  { question: "What is lambda?", correctAnswer: "Anonymous function." },
  { question: "What is OOP?", correctAnswer: "Object oriented programming." },
  { question: "What is class?", correctAnswer: "Blueprint of object." },
  { question: "What is inheritance?", correctAnswer: "Reuse class properties." },
  { question: "What is polymorphism?", correctAnswer: "Many forms behavior." },
  { question: "What is encapsulation?", correctAnswer: "Data hiding." },
  { question: "What is exception?", correctAnswer: "Runtime error." },
  { question: "What is try except?", correctAnswer: "Error handling." },
  { question: "What is file handling?", correctAnswer: "Reading writing files." },
  { question: "What is module?", correctAnswer: "Reusable code file." },
  { question: "What is pip?", correctAnswer: "Package manager." },
  { question: "What is virtualenv?", correctAnswer: "Isolated environment." },
  { question: "What is NumPy?", correctAnswer: "Numerical library." },
  { question: "What is Pandas?", correctAnswer: "Data analysis library." },
  { question: "What is Django?", correctAnswer: "Web framework." },
  { question: "What is Flask?", correctAnswer: "Lightweight framework." },
  { question: "What is recursion?", correctAnswer: "Function calling itself." },
  { question: "What is generator?", correctAnswer: "Yield values lazily." },
  { question: "What is iterator?", correctAnswer: "Traverse elements." },
  { question: "What is list comprehension?", correctAnswer: "Compact loop syntax." },
  { question: "What is slicing?", correctAnswer: "Access sequence parts." },
  { question: "What is threading?", correctAnswer: "Parallel execution." },
  { question: "What is GIL?", correctAnswer: "Global interpreter lock." },
  { question: "What is API in Python?", correctAnswer: "Interface communication." }
],



"full stack web developer": [
  { question: "What is full stack development?", correctAnswer: "Working on frontend and backend." },
  { question: "What is frontend?", correctAnswer: "User interface part of application." },
  { question: "What is backend?", correctAnswer: "Server side logic and database." },
  { question: "What is HTML?", correctAnswer: "Markup language for web pages." },
  { question: "What is CSS?", correctAnswer: "Styles web pages." },
  { question: "What is JavaScript?", correctAnswer: "Adds interactivity." },
  { question: "What is React?", correctAnswer: "Frontend JavaScript library." },
  { question: "What is Node.js?", correctAnswer: "JavaScript runtime for backend." },
  { question: "What is Express.js?", correctAnswer: "Backend framework for Node.js." },
  { question: "What is REST API?", correctAnswer: "API using HTTP methods." },
  { question: "What is database?", correctAnswer: "Stores data." },
  { question: "What is SQL?", correctAnswer: "Structured query language." },
  { question: "What is MongoDB?", correctAnswer: "NoSQL database." },
  { question: "What is CRUD?", correctAnswer: "Create read update delete operations." },
  { question: "What is authentication?", correctAnswer: "Verify user identity." },
  { question: "What is authorization?", correctAnswer: "Check user permissions." },
  { question: "What is JWT?", correctAnswer: "Token for authentication." },
  { question: "What is API?", correctAnswer: "Interface for communication." },
  { question: "What is fetch API?", correctAnswer: "Make HTTP requests." },
  { question: "What is CORS?", correctAnswer: "Cross origin resource sharing." },
  { question: "What is Git?", correctAnswer: "Version control system." },
  { question: "What is GitHub?", correctAnswer: "Code hosting platform." },
  { question: "What is deployment?", correctAnswer: "Publishing application." },
  { question: "What is hosting?", correctAnswer: "Running app on server." },
  { question: "What is environment variable?", correctAnswer: "Configuration value." },
  { question: "What is MVC?", correctAnswer: "Model view controller pattern." },
  { question: "What is middleware?", correctAnswer: "Function between request response." },
  { question: "What is scalability?", correctAnswer: "Handling increased load." },
  { question: "What is caching?", correctAnswer: "Store data temporarily." },
  { question: "What is load balancing?", correctAnswer: "Distribute traffic across servers." }
]
};

/* ---------------- GENERATE INTERVIEW ---------------- */

export const generateInterview = async (role) => {

  try {

    const roleKey = role?.toLowerCase() || "frontend";

    const selectedQuestions =
      QUESTIONS[roleKey] || QUESTIONS.frontend;

    const shuffled = [...selectedQuestions].sort(
      () => 0.5 - Math.random()
    );

    return shuffled.slice(0, 10);

  } catch (error) {

    console.error("Generate interview error:", error);
    return [];

  }

};

/* ---------------- SAVE INTERVIEW ---------------- */

export const saveInterview = async (role, questions, answers) => {

  try {

    const { userId } = await auth();

    if (!userId) {
      throw new Error("Unauthorized user");
    }

    /* ---------- FIND OR CREATE USER ---------- */

    let user = await db.user.findUnique({
      where: { clerkUserId: userId }
    });

    if (!user) {

      user = await db.user.create({
        data: {
          clerkUserId: userId,
          name: "Interview Candidate"
        }
      });

    }

    /* ---------- EVALUATE ANSWERS ---------- */

    const results = questions.map((q, index) => {

      const userAnswer = (answers[index] || "").toLowerCase();
      const correctAnswer = q.correctAnswer.toLowerCase();

      const keywords = correctAnswer.split(" ");

      let matchCount = 0;

      keywords.forEach(word => {
        if (userAnswer.includes(word)) {
          matchCount++;
        }
      });

      const marks = matchCount >= 2 ? 10 : 0;

      return {
        question: q.question,
        correctAnswer: q.correctAnswer,
        userAnswer,
        marks
      };

    });

    /* ---------- CALCULATE SCORE ---------- */

    const totalScore = results.reduce(
      (sum, r) => sum + r.marks,
      0
    );

    /* ---------- SAVE INTERVIEW ---------- */

    const interview = await db.interview.create({

      data: {

        userId: user.id,

        role: role,

        questions: questions,

        answers: answers,

        score: totalScore,

        feedback:
          totalScore >= 70
            ? "Excellent performance"
            : "Needs improvement",

        confidence: 80,

        communication: 80

      }

    });

    /* ---------- RETURN RESULT ---------- */

    return {
      interview,
      results,
      score: totalScore
    };

  } catch (error) {

    console.error("Save interview error:", error);

    throw new Error("Failed to save interview");

  }

};