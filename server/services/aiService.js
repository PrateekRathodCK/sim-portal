import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateStudyPlan = async (
  companyData,
  daysLeft,
  userBranch,
  userBatch,
) => {
  try {
    // Build context with company data
    const contextPrompt = `
Company: ${companyData.name}
Branch: ${userBranch}
Batch: ${userBatch}
Days Remaining: ${daysLeft}

Company Eligibility:
- Minimum CGPA: ${companyData.eligibility?.cgpa || "Not specified"}
- Backlogs: ${companyData.eligibility?.backlogs || "0"}
- Branches: ${companyData.eligibility?.branches?.join(", ") || "All"}

Selection Process: ${companyData.selectionProcess?.join(" → ") || "Not specified"}

Online Assessment Pattern:
- Difficulty: ${companyData.oaPattern?.difficulty || "Medium"}
- Duration: ${companyData.oaPattern?.duration || "Not specified"}
- Topics: ${companyData.oaPattern?.topics?.join(", ") || "DSA, Problem Solving"}
- Cutoff: ${companyData.oaPattern?.cutoffPercentage || "60"}%

Recent Interview Questions:
${
  companyData.interviewQuestions
    ?.slice(0, 5)
    .map((q) => `- [${q.round}] ${q.question}`)
    .join("\n") || "Not available"
}

Salary Details:
- Base: ₹${companyData.salaryDetails?.baseSalary || "Not disclosed"}
- Total CTC: ₹${companyData.salaryDetails?.totalCompensation || "Not disclosed"}

Based on the above, create a personalized, day-by-day study plan for ${daysLeft} days.
The plan should:
1. Prioritize the OA topics based on the pattern
2. Include specific LeetCode-style problems (if applicable)
3. Cover OS and DBMS fundamentals
4. Suggest company-specific preparation (based on interview questions)
5. Include time for HR preparation
6. Be realistic and achievable in ${daysLeft} days

Format the response as a structured plan with:
- Week-by-week breakdown
- Daily topics and time allocation
- Specific resources/problems to solve
- Mock interview schedule
- Key points for HR round
`;

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const result = await model.generateContent(contextPrompt);
    const response = await result.response;

    return {
      success: true,
      studyPlan: response.text(),
      generatedAt: new Date(),
    };
  } catch (error) {
    console.error("AI API Error:", error);
    throw new Error(`Failed to generate study plan: ${error.message}`);
  }
};

export const generateInterviewPrep = async (companyData, roundType) => {
  try {
    const questions =
      companyData.interviewQuestions
        ?.filter((q) => q.round === roundType)
        ?.slice(0, 10) || [];

    const prompt = `
Company: ${companyData.name}
Interview Round: ${roundType}

Previous Questions Asked:
${questions.map((q) => `Q: ${q.question}\nExpected Answer Tips: ${q.expectedAnswer}`).join("\n\n")}

Based on these ${questions.length} real questions, generate:
1. Common patterns and themes
2. Top 3 areas to focus on
3. 5 sample questions likely to be asked
4. Tips for each sample question
5. Time management strategy

Provide actionable, specific prep guidance.
`;

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return {
      success: true,
      prepGuide: response.text(),
      generatedAt: new Date(),
    };
  } catch (error) {
    console.error("AI API Error:", error);
    throw new Error(`Failed to generate interview prep: ${error.message}`);
  }
};
