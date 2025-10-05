import { groq } from '@ai-sdk/groq';
import { generateText } from 'ai';

export async function generateScript(
  topic: string,
  tone: string,
  duration: number,
  platform: string
): Promise<string> {
  try {
    const result = await generateText({
      model: groq('gemma2-9b-it'),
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
    });

    return result.text || '';
  } catch (error) {
    console.error('Script generation error:', error);
    throw new Error('Failed to generate script');
  }
}

export async function improveScript(script: string, feedback: string): Promise<string> {
  const result = await generateText({
    model: groq('gemma2-9b-it'),
    messages: [{
      role: 'user',
      content: `Improve this script based on feedback:\n\nScript: ${script}\n\nFeedback: ${feedback}`
    }],
  });

  return result.text || '';
}

export async function analyzeImage(imageUrl: string, question: string = "What's in this image?"): Promise<string> {
  try {
    const result = await generateText({
      model: groq('meta-llama/llama-4-scout-17b-16e-instruct'),
      messages: [{
        role: 'user',
        content: [
          { type: 'image', image: imageUrl },
          { text: question, type: 'text' },
        ],
      }],
    });

    return result.text || '';
  } catch (error) {
    console.error('Image analysis error:', error);
    throw new Error('Failed to analyze image');
  }
}