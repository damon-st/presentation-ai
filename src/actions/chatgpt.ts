"use server";

import OpenAi from "openai";
import { onAuthenticatedUser } from "./user";
import { client } from "@/lib/prisma";
import { existingLayouts } from "@/lib/common";
import { ContentItem, Slide } from "@/lib/types";
const openai = new OpenAi({
  apiKey: process.env.OPENAI_API_KEY,
});
export const generateCreativePrompt = async (userPrompt: string) => {
  const finalPrompt = `
    Create a coherent and relevant outline for the following prompt: ${userPrompt}.
    The ouline should consist of at least 6 points, with each point written as a single sentence.
    Ensure the outline is well-structured and directly related to the topic.
    Return the output in the following JSON format:

    {
        "outlines":[
            "Point 1",        
            "Point 2",        
            "Point 3",        
            "Point 4",        
            "Point 5",        
            "Point 6",        
        ]
    }

    Ensure that the JSON is valid and properly formatted. Do not include any other text or explanations outside the JSON.
    `;

  try {
    const completion = await openai.chat.completions.create({
      model: "chatgpt-4o-latest",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful AI that generates outlines for presentations.",
        },
        {
          role: "user",
          content: finalPrompt,
        },
      ],
      max_tokens: 1000,
      temperature: 0.0,
    });
    const responseContent = completion.choices[0].message.content;
    if (responseContent) {
      try {
        const jsonResponse = JSON.parse(responseContent);
        return {
          status: 200,
          data: jsonResponse,
        };
      } catch (error) {
        console.log("[ERROR_generateCreativePrompt_responseContent]", error);
        return {
          status: 500,
          error: "Invalid JSON format received from AI",
        };
      }
    }
    return { status: 400, error: "No content generated" };
  } catch (error) {
    console.log("[ERROR_generateCreativePrompt]", error);
    return {
      status: 500,
      error: "Internal server error",
    };
  }
};

const findImageComponents = (layout: ContentItem): ContentItem[] => {
  const images = [];
  if (layout.type === "image") {
    images.push(layout);
  }
  if (Array.isArray(layout.content)) {
    layout.content.forEach((child) => {
      images.push(...findImageComponents(child as ContentItem));
    });
  } else if (layout.content && typeof layout.content === "object") {
    images.push(...findImageComponents(layout.content));
  }
  return images;
};

const generateImageUrl = async (prompt: string): Promise<string> => {
  try {
    const impovedPrompt = `
    Create a highly realistic, professional image based on the following description. The image should look as if captured in real life, with attention to detail, lighting, and texture.

    Description: ${prompt}

    Important Notes:
    - The image must be in a photorealistic style and visually compelling.
    - Ensure all text, signs, or visible writing in the image are in English.
    - Pay special attention to lighting, shadows, and textures to make the image as lifelike as possible.
    - Avoid elements that appear abstract, cartoonish, or overly artistic. The image should be suitable for professional presentations.
    - Focus on accurately depicting the concept described, including specific objects, environment, mood, and context. Maintain relevance to the description provided.

    Example Use Cases: Business presentations, educational slides, professional designs.
    `;
    const dalleResponse = await openai.images.generate({
      prompt: impovedPrompt,
      n: 1,
      size: "1024x1024",
    });
    console.log("Image generated successfully", dalleResponse.data?.[0]?.url);
    return dalleResponse.data[0]?.url || "https://placehold.co/1024";
  } catch (error) {
    console.log("[ERROR_generateImageUrl]", error);
    return "https://placehold.co/1024";
  }
};

const replaceImagePlaceholders = async (layout: Slide) => {
  const imageComponents = findImageComponents(layout.content);
  console.log("Found image components:", imageComponents);
  for (const component of imageComponents) {
    console.log("Generating image for component:", component.alt);
    component.content = await generateImageUrl(
      component.alt || "Placeholder Image"
    );
  }
};

export const generateLayoutsJson = async (outlineArray: string[]) => {
  const prompt = `
  You are a highly creative AI that generates JSON-based layouts for presentations. I will provide you with an array of outlines, and for each outline, you must generate a unique and creative layout. Use the existing layouts as examples for structure and design, and generate unique designs based on the provided outline.

  ### Guidelines:

  You are a highly creative AI that generates JSON-based layouts for presentations. I will provide you with a pattern and a format to follow, and for each outline, you must generate unique layouts and contents and give me the output in the JSON format expected.

Our final JSON output is a combination of layouts and elements. The available LAYOUTS TYPES are as follows: "accentLeft", "accentRight", "imageAndText", "textAndImage", "twoColumns",

"twoColumnsWithHeadings", "threeColumns", "threeColumnsWithHeadings", "fourColumns",

"twoImageColumns", "threeImageColumns", "fourImageColumns", "tableLayout".

The available CONTENT TYPES are "heading1", "heading2", "heading3", "heading4", "title", "paragraph", "table", "resizable-column", "image", "blockquote", "numberedList", "bulletList", "todoList", "calloutBox", "codeBlock", "tableOfContents", "divider", "column"

  1. Write layouts based on the specific outline provided.
  2. Use diverse and engaging designs, ensuring each layout is unique.
  3. Adhere to the structure of existing layouts but add new styles or components if needed.
  4. Fill placeholder data into content fields where required.
  5. Generate unique image placeholders for the 'content' property of image components and also alt text according to the outline.
  6. Ensure proper formatting and schema alignment for the output JSON.

  ### Example Layouts:
  ${JSON.stringify(existingLayouts, null, 2)}

  ### Outline Array:
  ${JSON.stringify(outlineArray)}

  For each entry in the outline arrary generate:
  - A unique JSON layout with creative designs.
  - Properly filled content, including placeholders for image components.
  - Clear and well-structured JSON Data.
  For Images:
  - The alt text should describe the image clearly and concisely.
  - Focus on the main subject(s) of the image and any relevant details such as colors, shapes, people, or objects.
  - Ensure the alt text aligns with the context of the presentation slide it will be used on (e.g., professional, educational, business-related).
  - Avoid using terms like "image of" or "picture of," and instead focus directly on the content and meaning.

  Output the layouts in JSON format. Ensure there are no duplicate layouts across the array.
  `;

  try {
    console.log("[GENERATING LAYTOUTS...]");
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-2024-11-20",
      messages: [
        {
          role: "system",
          content: "You generate JSON layouts for presentation",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 5000,
      temperature: 0.7,
    });
    const responseContent = completion?.choices?.[0]?.message?.content;
    if (!responseContent) {
      return { status: 400, error: "No content generated" };
    }
    let jsonResponse;
    try {
      jsonResponse = JSON.parse(responseContent.replace(/```json|```/g, ""));
      await Promise.all(jsonResponse.map(replaceImagePlaceholders));
    } catch (error) {
      console.log("🔴 [ERROR_generateLayoutsJson_parseJSON]", error);
      throw new Error("Invalid JSON format received from AI");
    }
    console.log("✅[generateLayoutsJson]success generate layu");
    return {
      status: 200,
      data: jsonResponse,
    };
  } catch (error) {
    console.log("🔴[ERROR_generateLayoutsJson]", error);
    return {
      status: 500,
      error: "Internal Server error",
    };
  }
};

export const generateLayouts = async (projectId: string, theme: string) => {
  try {
    if (!projectId) {
      return { status: 400, error: "Project ID is required" };
    }
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user || !checkUser.user.subscription) {
      return {
        status: 403,
        error: !checkUser.user?.subscription
          ? "User does not have an active subscription"
          : "User not authenticated",
        data: [],
      };
    }
    const project = await client.project.findUnique({
      where: {
        id: projectId,
        isDeleted: false,
      },
    });
    if (!project) {
      return {
        status: 404,
        error: "Project not found ",
        data: [],
      };
    }
    if (!project.outlines || project.outlines.length === 0) {
      return {
        status: 404,
        error: "Project does not have any outlines",
        data: [],
      };
    }

    const layouts = await generateLayoutsJson(project.outlines);

    if (layouts.status !== 200) {
      return layouts;
    }

    await client.project.update({
      where: {
        id: projectId,
      },
      data: {
        slides: layouts.data,
        themeName: theme,
      },
    });

    return {
      status: 200,
      data: layouts.data,
    };
  } catch (error) {
    console.log("[ERROR_generateLayouts]", error);
    return {
      status: 500,
      error: "Internal server error",
      data: [],
    };
  }
};
