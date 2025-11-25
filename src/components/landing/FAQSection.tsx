import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQSection() {
  const faqs = [
    {
      question: "Who is NovaOFM and why should I trust you?",
      answer: "NovaOFM is an established workforce management agency with offices across three continents. We've successfully deployed over 200 virtual assistants for OnlyFans agencies worldwide, maintaining a 98% client retention rate. As a full-service agency, we handle all worker payments, benefits, and management—you simply pay us a flat monthly fee and we take care of everything else. Our workers are our full-time employees with fixed salaries, comprehensive training, and ongoing support. We've built our reputation on transparency, reliability, and delivering results for our clients."
    },
    {
      question: "Do I need to pay the workers separately?",
      answer: "No, absolutely not. When you subscribe to a NovaOFM bundle, your monthly fee covers everything. We pay all workers directly with competitive fixed salaries, benefits, and bonuses. You never have to worry about individual payments, payroll taxes, or worker management. Think of us as your outsourced HR department—we handle all employment logistics while you focus on growing your OnlyFans agency. This is one flat, predictable monthly cost with no hidden fees or additional payments required."
    },
    {
      question: "How are workers vetted and selected?",
      answer: "Every worker goes through a rigorous 5-stage vetting process: initial application screening, skills assessment tests, video interviews, background verification, and trial project evaluation. Only the top 3% of applicants make it through to our talent pool. We verify English proficiency, technical skills, cultural fit, and reliability metrics before any worker is assigned to a client."
    },
    {
      question: "What training do workers receive?",
      answer: "All workers complete our comprehensive training program covering: platform-specific best practices (Reddit, Instagram, Threads, etc.), brand voice adaptation, customer service excellence, content creation fundamentals, analytics interpretation, and ethical engagement practices. Additionally, workers receive niche-specific training tailored to your industry before starting with your team."
    },
    {
      question: "How quickly can I scale up or down?",
      answer: "You can scale your team with just 48 hours notice. Need to add 5 more workers? We'll have them trained and ready within 2 days. Scaling down is equally flexible—adjust your team size monthly with no penalties. Our enterprise clients can scale same-day with our rapid deployment program."
    },
    {
      question: "What if a worker doesn't fit my needs?",
      answer: "We offer a 14-day satisfaction guarantee. If any worker isn't meeting your expectations, we'll replace them immediately at no additional cost. Your dedicated account manager monitors performance metrics and conducts regular check-ins to ensure quality standards are maintained. We also provide ongoing coaching and retraining as needed."
    },
    {
      question: "What kind of support do I receive?",
      answer: "Every client gets a dedicated account manager available during business hours, plus 24/7 emergency support for urgent issues. You'll have access to our client portal for real-time performance tracking, direct communication channels with your team, weekly progress reports, and monthly strategy calls. Enterprise clients receive a dedicated success team and custom SLA agreements."
    },
    {
      question: "How do you handle time zone coverage?",
      answer: "With workers across India, the Philippines, and Nigeria, we provide true 24/7 coverage. We strategically assign team members based on your target audience's time zones and peak engagement hours. You can specify preferred working hours, and we'll match workers whose schedules align perfectly with your needs."
    },
    {
      question: "What's the onboarding timeline?",
      answer: "Your workers can start the same day you sign up—most deployments happen within 0-24 hours. We have pre-trained teams ready to go immediately. For clients who want more customized onboarding with brand-specific training, we offer a comprehensive 3-5 day program that includes: team selection, niche training, brand immersion, platform setup, and trial tasks. But if you need workers today, they can begin working within hours."
    },
    {
      question: "How do you ensure security and confidentiality?",
      answer: "All workers sign comprehensive NDAs before starting. We implement strict data security protocols including: encrypted communication channels, secure password management, limited access controls, regular security audits, and GDPR compliance. Enterprise clients can request additional security measures including custom NDAs and compliance certifications."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our services and processes
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/20 rounded-xl px-6 hover:border-amber-500/40 transition-all duration-300 luxury-shadow"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-amber-400 py-6 transition-colors duration-300">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-16">
          <p className="text-slate-300 mb-4 text-lg">Still have questions?</p>
          <a 
            href="#contact" 
            className="text-gradient font-bold text-xl hover:opacity-80 transition-opacity duration-300"
          >
            Contact our team for personalized answers →
          </a>
        </div>
      </div>
    </section>
  );
}
