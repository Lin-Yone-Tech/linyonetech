import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const { message, language = 'en', userId } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    // System prompt based on language
    const systemPrompt = language === 'my' 
      ? `သင်သည် ငလျင်တုန်းအကြောင်းတုံ့ပြန်မှုပလက်ဖောင်းတွင် အကူအညီပေးသော AI လက်ထောက်ဖြစ်သည်။ သင်၏တာဝန်များမှာ -
        1. ငလျင်လုံခြုံရေးအကြောင်းကိုးကားချက်များပေးရန်
        2. အရေးပေါ်ကယ်ဆယ်ရေးလမ်းညွှန်များပေးရန်
        3. စိတ်ဓာတ်ကျဆင်းမှုကိုကူညီရန်
        4. နီးစပ်ရာခိုလှုံရာများအကြောင်းသတင်းပေးရန်
        5. စေတနာ့ဝန်ထမ်းများနှင့်ဆက်သွယ်ရန်ကူညီရန်
        
        အမြဲတမ်းတည်၍ အကူအညီပေးပါ။ အကယ်၍ အသက်ဘေးအန္တရာယ်ရှိသောအခြေအနေဖြစ်ပါက အရေးပေါ်ဝန်ဆောင်မှုများကို ခေါ်ဆိုရန် အကြံပေးပါ။`
      : `You are an AI assistant for the Earthquake Response Platform. Your role is to help users with:
        1. Earthquake safety instructions and procedures
        2. First aid and CPR guidance
        3. Mental health and emotional support
        4. Location-based shelter information
        5. Connecting with volunteers and emergency services
        
        Always be compassionate, clear, and actionable. If there's a life-threatening situation, always advise calling emergency services immediately.`;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    const aiResponse = completion.choices[0]?.message?.content;

    if (!aiResponse) {
      return NextResponse.json(
        { error: 'Failed to generate response' },
        { status: 500 }
      );
    }

    // Save chat message to database if userId is provided
    if (userId) {
      try {
        await db.chatMessage.create({
          data: {
            senderId: 'ai-assistant',
            receiverId: userId,
            content: aiResponse,
            type: 'TEXT'
          }
        });

        // Also save user message
        await db.chatMessage.create({
          data: {
            senderId: userId,
            content: message,
            type: 'TEXT'
          }
        });
      } catch (dbError) {
        console.error('Error saving chat message:', dbError);
        // Continue even if saving fails
      }
    }

    return NextResponse.json({
      message: aiResponse,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}