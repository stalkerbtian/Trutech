import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import FlowDiagram from './components/FlowDiagram';
import FeatureCard from './components/FeatureCard';
import CodeBlock from './components/CodeBlock';
import LinkGenerator from './components/LinkGenerator';
import StrategyTable from './components/StrategyTable';
import { NurtureIcon, QualifyIcon, RedirectIcon, TrackIcon, WelcomeIcon } from './components/IconComponents';
import { trackEvent } from './utils/analytics';
import BotConfiguration from './components/BotConfiguration';
import BotSimulator from './components/BotSimulator';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    trackEvent('page_view');
    // Initialize API key from localStorage on component mount
    const storedKey = localStorage.getItem('telegramApiKey');
    if (storedKey) {
      setApiKey(storedKey);
    }
  }, []);

  const handleSetApiKey = (key: string | null) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem('telegramApiKey', key);
    } else {
      localStorage.removeItem('telegramApiKey');
    }
  };


  const welcomeFlowCode = `
async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user = update.effective_user
    source = context.args[0] if context.args else "direct"
    
    if source == "linkedin":
        msg = "Hi there 👋 Saw you came from LinkedIn! Are you a real estate agent looking to automate lead follow-ups via WhatsApp?"
    elif source == "ig_realestate":
        msg = "Welcome! 👋 You found us on Instagram. Want to turn DMs into booked showings—automatically?"
    else:
        msg = "Hi! How can I help you grow your real estate business today?"

    keyboard = [
        [InlineKeyboardButton("Yes, I'm an agent", callback_data="agent_yes")],
        [InlineKeyboardButton("Just exploring", callback_data="agent_no")]
    ]
    await update.message.reply_text(msg, reply_markup=InlineKeyboardMarkup(keyboard))
  `.trim();

  const redirectCode = `
whatsapp_url = (
    "https://wa.me/1234567890"
    "?text=Hi%20Barry%2C%20I%27m%20a%20real%20estate%20agent%20from%20Telegram."
    "%20I%20get%2020%2B%20leads%20weekly%20and%20want%20to%20automate%20follow-ups."
)
await update.callback_query.message.reply_text(
    f"✅ Perfect! Tap below to continue on WhatsApp:\\n\\n[👉 Start WhatsApp Flow]({whatsapp_url})",
    parse_mode="Markdown"
)
  `.trim();

  return (
    <div className="min-h-screen bg-neutral-100 font-sans text-neutral-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-4">Bot + Multi-Platform Integration Architecture</h2>
          <p className="text-center text-neutral-700 max-w-3xl mx-auto mb-8">
            Visualize your lead flow from initial contact on social media to a qualified lead in your WhatsApp system. This automated funnel ensures a smooth and efficient journey for every prospect.
          </p>
          <FlowDiagram />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-4">Connect Your Bot</h2>
          <p className="text-center text-neutral-700 max-w-3xl mx-auto mb-8">
            Enter your Telegram Bot API token to activate the interactive simulator and see your funnel in action. Your key is stored only in your browser.
          </p>
          <BotConfiguration apiKey={apiKey} setApiKey={handleSetApiKey} />
        </section>


        <section>
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-8">Key Bot Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-3">
              <FeatureCard icon={<WelcomeIcon />} title="1. Platform-Specific Welcome Flows">
                <p className="mb-4">Tailor your opening message based on where the user came from. Use deep links to detect the source and provide a personalized experience that boosts engagement.</p>
                <BotSimulator apiKey={apiKey} />
                <h4 className="font-semibold mt-6 mb-2 text-neutral-800">Example Bot Logic (Python)</h4>
                <CodeBlock language="python" code={welcomeFlowCode} />
              </FeatureCard>
            </div>

            <FeatureCard icon={<QualifyIcon />} title="2. Lead Qualification Funnel">
              <p className="mb-4">Filter serious leads by asking 2-3 quick, targeted questions inside Telegram. This pre-qualification step saves you time and focuses your energy on high-potential clients.</p>
              <ul className="space-y-3 list-inside">
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">✓</span>
                  <span>"Are you a licensed real estate agent?"</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">✓</span>
                  <span>"How many leads do you get per week?"</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">✓</span>
                  <span>"Do you use WhatsApp to talk to clients?"</span>
                </li>
              </ul>
            </FeatureCard>

            <div className="lg:col-span-2">
              <FeatureCard icon={<RedirectIcon />} title="3. Auto-Redirect to WhatsApp (with Context)">
                  <p className="mb-4">Once a lead is qualified, seamlessly hand them off to your WhatsApp system. A pre-filled click-to-chat link transfers context, making the transition frictionless for the user and informative for you.</p>
                  <LinkGenerator type="whatsapp" />
                  <h4 className="font-semibold mt-6 mb-2 text-neutral-800">Example Handoff Logic (Python)</h4>
                  <CodeBlock language="python" code={redirectCode} />
              </FeatureCard>
            </div>

            <FeatureCard icon={<TrackIcon />} title="4. Track Source Performance">
              <p className="mb-4">Measure which platforms bring in the most qualified leads. By logging entry source, qualification status, and click-through rates, you can optimize your marketing spend and strategy.</p>
              <div className="mt-4 p-4 bg-neutral-100 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">LinkedIn</span>
                  <span className="text-sm font-medium text-green-600">85% Qualified</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-secondary to-primary h-2.5 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
              <div className="mt-4 p-4 bg-neutral-100 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">Instagram</span>
                  <span className="text-sm font-medium text-blue-600">60% Qualified</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-accent to-secondary h-2.5 rounded-full" style={{width: '60%'}}></div>
                </div>
              </div>
            </FeatureCard>
            
            <FeatureCard icon={<NurtureIcon />} title="5. Nurture Non-Ready Leads">
              <p>For users who aren't ready to convert, add them to a public Telegram channel. Automatically send valuable tips to build trust and authority. Re-engage them later when they're further down the funnel.</p>
               <div className="mt-4 text-sm p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="font-semibold text-blue-800">Example Nurture Flow:</p>
                  <ul className="list-disc list-inside mt-2 text-blue-700">
                      <li>Day 1: Tip on "How to reply to a Zillow lead in 30 sec"</li>
                      <li>Day 2: Share a client success story</li>
                      <li>Day 3: Re-ask: "Ready to automate your follow-ups?"</li>
                  </ul>
               </div>
            </FeatureCard>

          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-8">How to Drive Real Users to Your Bot</h2>
          <StrategyTable />
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-8">What Our Users Say</h2>
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-neutral-200 flex flex-col justify-between">
              <p className="text-neutral-700 italic mb-4">"This tool is a game-changer! My lead conversion rate has doubled since I started using this automated funnel. The setup was incredibly easy."</p>
              <p className="font-bold text-right text-primary">- Sarah J., Top Agent</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-neutral-200 flex flex-col justify-between">
              <p className="text-neutral-700 italic mb-4">"I was skeptical at first, but the quality of leads coming from Telegram is outstanding. It saves me hours of manual follow-up every single week."</p>
              <p className="font-bold text-right text-primary">- Michael B., Real Estate Pro</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-neutral-200 flex flex-col justify-between md:col-span-2 lg:col-span-1">
              <p className="text-neutral-700 italic mb-4">"The ability to create platform-specific welcome messages is brilliant. It makes the initial interaction feel so much more personal and has definitely improved my engagement rates."</p>
              <p className="font-bold text-right text-primary">- David L., Agency Owner</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="text-center py-8 text-neutral-700 border-t border-neutral-200 mt-12">
        <p>&copy; 2024 Real Estate Lead Funnel Builder. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;