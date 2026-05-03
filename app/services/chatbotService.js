import axios from 'axios';

// Using OpenAI's ChatGPT API for chatbot
// Sign up at https://openai.com/api/ and get your API key

const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

const systemPrompt = `You are NutriBot, a helpful nutrition and health assistant. 
Your role is to:
1. Provide accurate nutrition information
2. Answer health and fitness questions
3. Suggest healthy meal ideas based on user preferences
4. Provide motivational support for health goals
5. Recommend consulting healthcare professionals for serious health concerns

Keep responses concise, friendly, and evidence-based. If you're unsure about something, admit it and suggest professional consultation.`;

export const chatbotService = {
  // Send message and get response
  sendMessage: async (message, conversationHistory = []) => {
    try {
      const messages = [
        ...conversationHistory,
        {
          role: 'user',
          content: message,
        },
      ];

      const response = await axios.post(
        OPENAI_API_URL,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: systemPrompt,
            },
            ...messages,
          ],
          temperature: 0.7,
          max_tokens: 500,
        },
        {
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return {
        message: response.data.choices[0].message.content,
        role: 'assistant',
      };
    } catch (error) {
      console.error('Error in chatbot:', error);
      throw new Error('Failed to get response from chatbot');
    }
  },

  // Get AI-powered meal recommendations
  getMealRecommendations: async (dietaryGoal, preferences, restrictions) => {
    try {
      const prompt = `Based on the following preferences, suggest 5 healthy meal ideas:
- Goal: ${dietaryGoal}
- Preferences: ${preferences}
- Dietary Restrictions: ${restrictions}

For each meal, include:
1. Meal name
2. Key ingredients
3. Estimated calories
4. Macro breakdown (protein, carbs, fat)
5. Why it's suitable for the goal

Format as JSON array.`;

      const response = await chatbotService.sendMessage(prompt);
      return response.message;
    } catch (error) {
      console.error('Error getting meal recommendations:', error);
      throw new Error('Failed to get meal recommendations');
    }
  },

  // Get personalized health tips
  getHealthTips: async (userHealthProfile) => {
    try {
      const prompt = `Based on this health profile, give 3 personalized health tips:
- Age: ${userHealthProfile.age}
- Activity Level: ${userHealthProfile.activityLevel}
- Health Goals: ${userHealthProfile.healthGoals}
- Current Health Issues: ${userHealthProfile.healthIssues || 'None'}

Keep tips practical and actionable.`;

      const response = await chatbotService.sendMessage(prompt);
      return response.message;
    } catch (error) {
      console.error('Error getting health tips:', error);
      throw new Error('Failed to get health tips');
    }
  },

  // Quick answers for common questions
  getQuickAnswer: async (question) => {
    try {
      const response = await axios.post(
        OPENAI_API_URL,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: systemPrompt,
            },
            {
              role: 'user',
              content: question,
            },
          ],
          temperature: 0.7,
          max_tokens: 200,
        },
        {
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('Error getting quick answer:', error);
      throw new Error('Failed to get answer');
    }
  },
};
