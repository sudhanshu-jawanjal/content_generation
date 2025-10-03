import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

export async function generateScript(
  topic: string,
  tone: string,
  duration: number,
  platform: string
): Promise<string> {
  try {
    const completion = await groq.chat.completions.create({
      model: 'grok-1',
      messages: [{
        role: 'user',
        content: `Create a ${duration}-second ${platform} video script about: "${topic}".

Tone: ${tone}
Duration: ${duration} seconds

Format the script with:
1. Hook (first 3 seconds)
2. Main Content (body)
3. Call-to-Action (last 5 seconds)

Include scene descriptions in brackets [like this].
Make it engaging and viral-worthy.`
      }],
      max_tokens: 2048,
    });

    return completion.choices[0].message.content || '';
  } catch (error) {
    console.error('Script generation error:', error);
    throw new Error('Failed to generate script');
  }
}

export async function improveScript(script: string, feedback: string): Promise<string> {
  const completion = await groq.chat.completions.create({
    model: 'grok-1',
    messages: [{
      role: 'user',
      content: `Improve this script based on feedback:\n\nScript: ${script}\n\nFeedback: ${feedback}`
    }],
    max_tokens: 2048,
  });

  return completion.choices[0].message.content || '';
}