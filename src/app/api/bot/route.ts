import { NextResponse } from 'next/server';

// Simple Free Rule-Based AI Engine
export async function POST(request: Request) {
  try {
    const { messages } = await request.json();
    const lastMessage = messages[messages.length - 1]?.text?.toLowerCase() || '';

    let responseText = "I'm here to help! Could you provide a bit more detail about what you're looking for, or click 'Click Here to Enquire' below?";

    // Keyword matching logic
    if (lastMessage.includes('hello') || lastMessage.includes('hi') || lastMessage.includes('hey')) {
      responseText = "Hello! Welcome to Inspireit IT Solutions. Are you looking for computer repairs, IT infrastructure, or DevOps services today?";
    } 
    else if (lastMessage.includes('service') || lastMessage.includes('offer')) {
      responseText = "We offer a range of services including: Computer Repair, Laptop Repair, IT Enabled Services, IT Infrastructure Solutions, and DevOps Services. Which one are you interested in?";
    }
    else if (lastMessage.includes('repair') || lastMessage.includes('computer') || lastMessage.includes('laptop')) {
      responseText = "We provide expert computer and laptop repair services. Please click 'Click Here to Enquire' below so our technicians can get in touch with you!";
    }
    else if (lastMessage.includes('devops') || lastMessage.includes('infrastructure') || lastMessage.includes('cloud')) {
      responseText = "Our advanced IT Infrastructure and DevOps services are tailored for enterprise needs. Click the 'Enquire' button below to schedule a consultation.";
    }
    else if (lastMessage.includes('address') || lastMessage.includes('location') || lastMessage.includes('where')) {
      responseText = "Our office is located at: Building No 103, 3rd Floor, Above ICICI Bank, AECS Layout, Sanjay Nagar, Bangalore-560094, Karnataka.";
    }
    else if (lastMessage.includes('phone') || lastMessage.includes('contact') || lastMessage.includes('call')) {
      responseText = "You can reach us directly at +91 98804 71863 or +91 96208 90999. Alternatively, fill out the enquiry form below and we'll call you!";
    }
    else if (lastMessage.includes('price') || lastMessage.includes('cost') || lastMessage.includes('quote')) {
      responseText = "Pricing depends on the specific service and scope of work. Please submit an enquiry below so we can provide you with an accurate quote.";
    }
    else if (lastMessage.includes('thank')) {
      responseText = "You're very welcome! Let me know if you need anything else.";
    }
    else {
      responseText = "Thanks for your message! To get you the best help, please click 'Click Here to Enquire' below and fill out your details. Our team will reach out to you shortly.";
    }

    // Simulate network delay to make it feel natural
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({
      text: responseText
    });
    
  } catch (error) {
    console.error('Bot API Error:', error);
    return NextResponse.json(
      { text: "Please click 'Click Here to Enquire' or call us directly." },
      { status: 500 }
    );
  }
}
