/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Item } from '../types';

interface ParsedResult {
  title: string;
  category: Item['category'];
  summary: string;
  deadline: string | null;
  scheduled_at: string | null;
  priority: Item['priority'];
  tags: string[];
  links: string[];
}

/**
 * Fallback parser using regex and NLP heuristic checks for parsing when no API Key is set.
 */
function localRuleParser(content: string): ParsedResult {
  const text = content.trim();
  const firstLine = text.split('\n')[0].replace(/[#*`\-]/g, '').trim();
  const title = firstLine.substring(0, 50) || 'Untitled Note';
  
  // Heuristic Category
  let category: Item['category'] = 'General Note';
  const lowercase = text.toLowerCase();
  
  if (lowercase.includes('assignment') || lowercase.includes('homework') || lowercase.includes('submit') || lowercase.includes('hand in')) {
    category = 'Assignment';
  } else if (lowercase.includes('zoom') || lowercase.includes('meet.google.com') || lowercase.includes('teams.microsoft.com') || lowercase.includes('online class')) {
    category = 'Online Class';
  } else if (lowercase.includes('lecture') || lowercase.includes('class') || lowercase.includes('timetable') || lowercase.includes('professor') || lowercase.includes('syllabus')) {
    category = 'Lecture';
  } else if (lowercase.includes('meeting') || lowercase.includes('sync') || lowercase.includes('discussion') || lowercase.includes('client call')) {
    category = 'Meeting';
  } else if (lowercase.includes('design') || lowercase.includes('figma') || lowercase.includes('ui/ux') || lowercase.includes('wireframe') || lowercase.includes('logo') || lowercase.includes('moodboard')) {
    category = 'Design Task';
  }

  // Heuristic Priority
  let priority: Item['priority'] = 'Medium';
  if (lowercase.includes('urgent') || lowercase.includes('asap') || lowercase.includes('important') || lowercase.includes('critical') || lowercase.includes('high priority')) {
    priority = 'High';
  } else if (lowercase.includes('later') || lowercase.includes('low priority') || lowercase.includes('someday') || lowercase.includes('backlog')) {
    priority = 'Low';
  }

  // Heuristic Links
  const linkRegex = /(https?:\/\/[^\s]+)/g;
  const links = text.match(linkRegex) || [];

  // Heuristic Tags
  const hashtagRegex = /#(\w+)/g;
  let hashtags = (text.match(hashtagRegex) || []).map(t => t.replace('#', ''));
  if (hashtags.length === 0) {
    if (category !== 'General Note') {
      hashtags.push(category.toLowerCase().replace(' ', '-'));
    }
    hashtags.push('captured');
  }

  // Heuristic Dates
  let deadline: string | null = null;
  let scheduled_at: string | null = null;

  // Simple date parsers for dates in the text
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(12, 0, 0, 0);

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  nextWeek.setHours(23, 59, 0, 0);

  if (lowercase.includes('tomorrow')) {
    if (category === 'Assignment' || category === 'Design Task') {
      deadline = tomorrow.toISOString();
    } else {
      scheduled_at = tomorrow.toISOString();
    }
  } else if (lowercase.includes('next week') || lowercase.includes('by next monday')) {
    deadline = nextWeek.toISOString();
  } else {
    // Try to match YYYY-MM-DD
    const dateMatch = text.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (dateMatch) {
      const parsedDate = new Date(`${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}T12:00:00Z`);
      if (!isNaN(parsedDate.getTime())) {
        if (category === 'Assignment' || category === 'Design Task') {
          deadline = parsedDate.toISOString();
        } else {
          scheduled_at = parsedDate.toISOString();
        }
      }
    }
  }

  // Summary
  let summary = text.split(/[.!?]/).slice(0, 2).join('. ') + '.';
  if (summary.length < 10) {
    summary = `A quick capture classified as ${category}.`;
  }

  return {
    title,
    category,
    summary,
    deadline,
    scheduled_at,
    priority,
    tags: hashtags,
    links,
  };
}

/**
 * Parses raw text input using Gemini API if key is present, otherwise falls back to local rules.
 */
export async function parseCaptureContent(content: string, apiKey?: string): Promise<ParsedResult> {
  if (!apiKey) {
    return localRuleParser(content);
  }

  try {
    const prompt = `You are KraitiveOS, an elite personal intelligence engine. Analyze this captured text and extract structural productivity metadata. Return ONLY a valid JSON object matching the following TypeScript interface with no explanations, backticks, or markdown:
    
    interface ParsedResult {
      title: string; // concise, highly specific naming.
      category: 'Assignment' | 'Lecture' | 'Online Class' | 'Meeting' | 'Design Task' | 'General Note';
      summary: string; // 1-2 sentence maximum outlining key details.
      deadline: string | null;  // ISO 8601 string if a submission date/time is mentioned, else null.
      scheduled_at: string | null; // ISO 8601 string if a specific event/timing is mentioned, else null.
      priority: 'High' | 'Medium' | 'Low'; // high/med/low depending on urgency signals.
      tags: string[]; // 1-4 descriptive lowercase tags.
      links: string[]; // array of any URL links found.
    }

    The current date and time is ${new Date().toISOString()}.
    
    Content to parse:
    "${content}"`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json'
        }
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API returned status ${response.status}`);
    }

    const data = await response.json();
    const textOutput = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textOutput) {
      throw new Error('No content returned from Gemini');
    }

    // Clean any accidental markdown wrap
    const cleanedText = textOutput.replace(/```json/g, '').replace(/```/g, '').trim();
    const result: ParsedResult = JSON.parse(cleanedText);
    return result;
  } catch (err) {
    console.warn('Gemini parsing failed, falling back to local heuristic:', err);
    return localRuleParser(content);
  }
}

/**
 * Vision OCR parser using Gemini's multimodal capabilities the client-side REST way.
 */
export async function performVisionOCR(imageBase64: string, mimeType: string, apiKey: string): Promise<string> {
  try {
    const prompt = 'Extract all raw legible text and structural checklist/notes from this image. Return ONLY the raw content, with zero commentary.';

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: mimeType,
                  data: imageBase64,
                },
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini Vision API status ${response.status}`);
    }

    const data = await response.json();
    const textOutput = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return textOutput || 'Faded capture: no text elements resolved.';
  } catch (err) {
    console.error('Gemini Vision OCR failed:', err);
    throw new Error('OCR recognition failure. Please check your Gemini API key in settings.');
  }
}
