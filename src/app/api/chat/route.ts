import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    const lowerMsg = message.toLowerCase();

    let responseText = "";

    // Simulated "AI" Logic for Demonstration
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate thinking

    // Language Detection Helpers
    const isGujarati = /(kem|cho|su|chhe|saru|attar chhe|apvu|gujarati)/i.test(lowerMsg);
    const isHindi = /(kese|kaise|kaunsa|sabse accha|dikhao|kya|hai)/i.test(lowerMsg);
    
    // Intent Detection Helpers
    const isBestSelling = /(best|selling|sabse zyada|jyada bikne|top|popular)/i.test(lowerMsg);
    const isBestAttar = /(best attar|accha attar|saru attar|sabase badhiya)/i.test(lowerMsg);
    const isGreeting = /(hi|hello|hey|namaste|kem cho|salam)/i.test(lowerMsg);

    // Formulate Response
    if (isGujarati) {
      if (isBestSelling || isBestAttar) {
        responseText = "અમારું સૌથી વધુ વેચાતું અને શ્રેષ્ઠ અત્તર 'Oud Al Khair' અને 'Baccarat Rouge' છે. તે ખૂબ જ પ્રીમિયમ અને લાંબા સમય સુધી ટકી રહે છે. શું તમે તેને જોવા માંગો છો?";
      } else if (isGreeting) {
        responseText = "નમસ્કાર! બિન મસૂદમાં આપનું સ્વાગત છે. હું તમને કેવી રીતે મદદ કરી શકું? (હું ગુજરાતી, હિન્દી અને અંગ્રેજી સમજી શકું છું.)";
      } else {
        responseText = "હું સમજી ગયો. શું તમે કોઈ ચોક્કસ સુગંધ (જેમ કે Oud, Musk, Rose) શોધી રહ્યા છો?";
      }
    } 
    else if (isHindi) {
      if (isBestSelling || isBestAttar) {
        responseText = "Hamara sabse zyada bikne wala aur sabse accha attar 'Oud Al Khair' aur 'Baccarat Rouge' hai. Inki khushboo bahut premium hai aur kapdon par dino tak rehti hai. Kya aap iski details dekhna chahenge?";
      } else if (isGreeting) {
        responseText = "Namaste! Bin Masud mein aapka swagat hai. Main aapki kya madad kar sakta hu? (Aap mujhse Hindi, Hinglish ya English mein baat kar sakte hain)";
      } else {
        responseText = "Ji samajh gaya. Kya aapko koi khaas khushboo pasand hai? Jaise ki Oud, Musk, ya Floral?";
      }
    } 
    else {
      // Default to English
      if (isBestSelling || isBestAttar) {
        responseText = "Our absolute best-sellers are 'Oud Al Khair' and 'Baccarat Rouge'. They have incredible longevity and a very premium sillage. Would you like me to guide you to them?";
      } else if (isGreeting) {
        responseText = "Hello! Welcome to Bin Masud. How can I assist you today in finding your signature scent? I can speak English, Hindi, and Gujarati!";
      } else {
        responseText = "I can definitely help with that. Are you looking for something deep and woody like Oud, or something soft like Musk?";
      }
    }

    return NextResponse.json({ reply: responseText });
  } catch (error) {
    return NextResponse.json({ reply: "I'm sorry, I'm having trouble connecting right now." }, { status: 500 });
  }
}
