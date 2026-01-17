import { GoogleGenAI, Type } from "@google/genai";
import { Video, Comment } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchAiVideos = async (query: string): Promise<Video[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a list of 8 realistic YouTube-style video metadata objects based on the search query: "${query}". 
      Make the titles catchy and relevant. 
      Generate realistic view counts (e.g. "1.2M views", "450K views") and relative timestamps (e.g. "2 days ago").
      Provide a diverse set of channel names.
      The output must strictly follow the JSON schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              channelName: { type: Type.STRING },
              views: { type: Type.STRING },
              postedAt: { type: Type.STRING },
              duration: { type: Type.STRING },
            },
            required: ["id", "title", "channelName", "views", "postedAt", "duration"]
          }
        }
      }
    });

    const json = JSON.parse(response.text || "[]");

    return json.map((item: any, index: number) => ({
      ...item,
      id: `ai-${Date.now()}-${index}`,
      thumbnail: `https://picsum.photos/seed/${encodeURIComponent(item.title)}/640/360`,
      channelAvatar: `https://picsum.photos/seed/${encodeURIComponent(item.channelName)}/40/40`,
      isAiGenerated: true
    }));

  } catch (error) {
    console.error("Error generating videos:", error);
    return [];
  }
};

export const getVideoDetails = async (videoTitle: string): Promise<{ comments: Comment[], relatedVideos: Video[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user is watching a video titled "${videoTitle}". 
      1. Generate 5 realistic, engaging YouTube comments for this video.
      2. Generate 6 "Up Next" recommended video metadata objects that would likely appear in the sidebar for this video.
      The output must strictly follow the JSON schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            comments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                   id: { type: Type.STRING },
                   user: { type: Type.STRING },
                   text: { type: Type.STRING },
                   likes: { type: Type.STRING },
                   time: { type: Type.STRING },
                },
                required: ["id", "user", "text", "likes", "time"]
              }
            },
            relatedVideos: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  channelName: { type: Type.STRING },
                  views: { type: Type.STRING },
                  postedAt: { type: Type.STRING },
                  duration: { type: Type.STRING },
                },
                required: ["id", "title", "channelName", "views", "postedAt", "duration"]
              }
            }
          }
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    
    // Enrich with placeholder images
    const comments = (data.comments || []).map((c: any) => ({
      ...c,
      avatar: `https://picsum.photos/seed/${encodeURIComponent(c.user)}/40/40`
    }));

    const relatedVideos = (data.relatedVideos || []).map((v: any, idx: number) => ({
      ...v,
      id: `rel-${Date.now()}-${idx}`,
      thumbnail: `https://picsum.photos/seed/${encodeURIComponent(v.title + 'rel')}/320/180`,
      channelAvatar: `https://picsum.photos/seed/${encodeURIComponent(v.channelName)}/40/40`,
      isAiGenerated: true
    }));

    return { comments, relatedVideos };
  } catch (e) {
    console.error(e);
    return { comments: [], relatedVideos: [] };
  }
}
