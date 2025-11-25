import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function CEO() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 md:px-6 pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            About the CEO
          </h1>
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 mb-12 md:mb-16">
            <div className="w-full md:w-1/3 flex justify-center">
              <img
                src="https://i.imgur.com/MbigV6k.png"
                alt="Portrait of Joshua, CEO of NovaOFM"
                className="w-40 h-40 md:w-52 md:h-52 rounded-2xl object-cover shadow-xl border border-amber-400/40 bg-slate-900"
              />
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-xl sm:text-2xl text-slate-300 leading-relaxed">
                The story of Joshua: From humble beginnings to building a global OnlyFans agency empire
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-10">
            <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5 text-center">
              <p className="text-3xl md:text-4xl font-bold text-amber-400 mb-1">150+</p>
              <p className="text-sm md:text-base text-slate-300">Creators supported</p>
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5 text-center">
              <p className="text-3xl md:text-4xl font-bold text-amber-400 mb-1">3</p>
              <p className="text-sm md:text-base text-slate-300">Core regions (India, Philippines, Nigeria)</p>
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5 text-center">
              <p className="text-3xl md:text-4xl font-bold text-amber-400 mb-1">7+</p>
              <p className="text-sm md:text-base text-slate-300">Years in digital marketing</p>
            </div>
          </div>

          <div className="space-y-8 md:space-y-12">
            {/* Early Life */}
            <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">Humble Beginnings</h2>
              <div className="space-y-4 text-base md:text-lg text-slate-300 leading-relaxed">
                <p>
                  Joshua was born in a small town, in a neighborhood where opportunities were scarce and dreams often felt too big for the streets he grew up on. His parents worked tirelessly, but money was always tight, and as a child, he often felt the weight of scarcity. From an early age, he learned the value of hard work and the importance of thinking creatively, lessons that would shape his path forever.
                </p>
                <p>
                  He was fascinated by the internet. Hours would pass as he explored forums, social media, and the emerging world of online communities. He noticed that people were willing to pay for exclusive content, personal interactions, and unique experiences online. But the platforms that facilitated this were limited, and most creators struggled to monetize effectively.
                </p>
              </div>
            </section>

            {/* Finding His Path */}
            <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">Finding His Path</h2>
              <div className="space-y-4 text-base md:text-lg text-slate-300 leading-relaxed">
                <p>
                  After high school, Joshua tried different jobs—delivery driver, retail, small freelance gigs—but nothing gave him the freedom he craved. He constantly thought about how to build something of his own, something that could scale. With just a few hundred dollars saved, he bought his first computer and dove headfirst into digital marketing, social media management, and the world of content platforms.
                </p>
              </div>
            </section>

            {/* The Breakthrough */}
            <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">The Breakthrough</h2>
              <div className="space-y-4 text-base md:text-lg text-slate-300 leading-relaxed">
                <p>
                  His first breakthrough came when he discovered OnlyFans. He noticed that many creators were talented but didn't know how to manage subscriptions, promote their profiles, or grow their fanbase. Joshua realized there was a huge opportunity: to run agencies that helped creators optimize their accounts, handle marketing, and scale their earnings.
                </p>
                <p>
                  Starting small, he approached creators one by one, often offering his services for a cut of their earnings. In the beginning, it was exhausting—he juggled multiple roles, from content strategist to customer service, even helping with photography and editing. But Joshua had an uncanny ability to understand human behavior and what fans wanted, and slowly, his clients started seeing exponential growth.
                </p>
              </div>
            </section>

            {/* Building the Empire */}
            <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">Building the Empire</h2>
              <div className="space-y-4 text-base md:text-lg text-slate-300 leading-relaxed">
                <p>
                  Word spread. Soon, Joshua's agency became a trusted name. He expanded, hiring a small team from India, the Philippines, and Nigeria, leveraging their expertise in social media management, editing, and marketing. By combining strategic thinking with a global team, he built an efficient operation that could handle dozens of creators at a time.
                </p>
                <p>
                  Joshua's agency wasn't just about money—it was about empowerment. He taught creators how to brand themselves, how to engage audiences authentically, and how to scale sustainably. He became known not just as a manager but as a mentor in the OnlyFans space.
                </p>
              </div>
            </section>

            {/* Success & Legacy */}
            <section className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">Success & Legacy</h2>
              <div className="space-y-4 text-base md:text-lg text-slate-300 leading-relaxed">
                <p>
                  Years of relentless effort, sleepless nights, and calculated risks transformed him from a kid who once worried about his next meal into a self-made entrepreneur running a thriving global business. His story inspired many young people in his hometown: a testament to the fact that with vision, grit, and a willingness to adapt, even the most modest beginnings could lead to extraordinary success.
                </p>
                <p>
                  Today, Joshua continues to innovate, exploring new platforms and revenue streams while mentoring the next generation of creators. Yet he never forgets where he came from—a reminder that every empire begins with small steps and a relentless belief in the impossible.
                </p>
              </div>
            </section>

            {/* Personal Note */}
            <section className="bg-slate-800/60 backdrop-blur-sm border border-amber-500/30 rounded-2xl p-8 md:p-12 mt-4">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">A Note from Joshua</h2>
              <p className="text-lg md:text-xl text-slate-200 mb-6 text-center max-w-3xl mx-auto">
                "No creator should feel like they're building alone. My mission is to give you the team, systems, and support I wished I had when I started — so you can focus on creating while we handle the rest."
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/#bundles"
                  className="inline-block bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 text-center"
                >
                  Explore Worker Bundles
                </a>
                <a
                  href="/#contact"
                  className="inline-block px-8 py-4 rounded-full font-semibold border border-slate-600 text-slate-100 hover:bg-slate-800 transition-colors duration-300 text-center"
                >
                  Talk to Our Team
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
