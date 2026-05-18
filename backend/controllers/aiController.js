const OpenAI = require('openai');
const Employee = require('../models/Employee');

// Initialize OpenAI client (supports OpenRouter as well by changing baseURL)
const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || 'dummy_key',
  baseURL: process.env.OPENROUTER_API_KEY ? 'https://openrouter.ai/api/v1' : 'https://api.openai.com/v1',
});

// @desc    Get AI Recommendation for Employee
// @route   POST /api/ai/recommend
// @access  Private
exports.getRecommendation = async (req, res, next) => {
  try {
    const { employeeId } = req.body;

    if (!employeeId) {
      return res.status(400).json({ success: false, message: 'Please provide an employeeId' });
    }

    const employee = await Employee.findById(employeeId);

    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    // Construct the prompt
    const prompt = `
      Analyze the following employee and provide a recommendation structured in JSON format.
      Include these 4 specific fields in the JSON response: 
      "promotionRecommendation" (string), 
      "employeeRanking" (string, e.g., "Top Performer", "Average", "Needs Improvement"), 
      "trainingSuggestions" (array of strings), 
      "aiFeedbackGeneration" (string).

      Employee Details:
      Name: ${employee.name}
      Department: ${employee.department}
      Skills: ${employee.skills.join(', ')}
      Performance Score: ${employee.performanceScore}/100
      Years of Experience: ${employee.experience}
    `;

    // Mock response if no valid API key is present for easier local testing
    if (!process.env.OPENROUTER_API_KEY && !process.env.OPENAI_API_KEY) {
      console.log('No AI API key provided. Returning mock data.');
      return res.status(200).json({
        success: true,
        data: {
          promotionRecommendation: employee.performanceScore > 80 ? 'Highly recommended for promotion.' : 'Not ready for promotion yet.',
          employeeRanking: employee.performanceScore > 85 ? 'Top Performer' : (employee.performanceScore > 60 ? 'Average' : 'Needs Improvement'),
          trainingSuggestions: employee.skills.length < 3 ? ['Advanced skill workshop', 'Communication training'] : ['Leadership seminar'],
          aiFeedbackGeneration: `Based on a score of ${employee.performanceScore}, ${employee.name} is performing ${employee.performanceScore > 80 ? 'excellently' : 'satisfactorily'}.`
        }
      });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Or any OpenRouter compatible model e.g., "meta-llama/llama-3-8b-instruct:free"
      messages: [
        { role: "system", content: "You are an expert HR AI assistant. Always respond with valid JSON." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" }
    });

    const aiRecommendation = JSON.parse(response.choices[0].message.content);

    res.status(200).json({
      success: true,
      data: aiRecommendation
    });
  } catch (err) {
    console.error('AI API Error:', err);
    // Fallback in case of API failure
    res.status(500).json({
      success: false,
      message: 'Failed to generate AI recommendation. Check API key or try again.',
      error: err.message
    });
  }
};
