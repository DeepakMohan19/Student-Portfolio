"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-amber-50/30">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-200/30 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-3xl -z-10 translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold font-display mb-6 text-slate-900 tracking-tight">
            Education & <span className="text-amber-600">Experience.</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            A journey of continuous learning and professional growth in the world of technology.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 text-2xl shadow-sm">
                💼
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Professional Experience</h3>
            </div>

            <div className="space-y-10 relative before:absolute before:inset-0 before:ml-6 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-amber-200 before:via-yellow-400 before:to-amber-200">
              
              {/* Exp 1 */}
              <div className="relative pl-14">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-amber-500 border-4 border-white shadow-lg ring-4 ring-amber-100" />
                </div>
                <div className="glass-card p-8 rounded-3xl border border-amber-200 hover:border-amber-400 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-200/50 group bg-white/90">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">Web Developer</h4>
                      <div className="text-amber-600 font-semibold mt-1">Skillmate.ai</div>
                    </div>
                    <span className="px-4 py-1 rounded-full bg-amber-50 text-amber-700 text-sm font-medium border border-amber-100">
                      Ongoing
                    </span>
                  </div>
                  <ul className="space-y-3 text-slate-600 text-[15px] leading-relaxed">
                    <li className="flex gap-2">
                      <span className="text-amber-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                      Developed secure meeting scheduling platform with authentication middlewares.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                      Implemented private room creation with unique join links and access control.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                      Integrated reminder email notifications and designed user-friendly scheduling UI.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Exp 2 */}
              <div className="relative pl-14">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-yellow-500 border-4 border-white shadow-lg ring-4 ring-yellow-100" />
                </div>
                <div className="glass-card p-8 rounded-3xl border border-yellow-200 hover:border-yellow-400 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-200/50 group bg-white/90">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 group-hover:text-yellow-600 transition-colors">Full Stack Developer Intern</h4>
                      <div className="text-yellow-600 font-semibold mt-1">Glow Logics</div>
                    </div>
                    <span className="px-4 py-1 rounded-full bg-yellow-50 text-yellow-700 text-sm font-medium border border-yellow-100">
                      June 2023 - Aug 2023
                    </span>
                  </div>
                  <ul className="space-y-3 text-slate-600 text-[15px] leading-relaxed">
                    <li className="flex gap-2">
                      <span className="text-yellow-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0" />
                      Contributing to real-time web applications development with scalable and clean architecture.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-yellow-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0" />
                      Implementing authentication, API integration, and responsive UI/UX improvements.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-yellow-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0" />
                      Collaborating in an agile environment to deliver product internally features efficiently.
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 text-2xl shadow-sm">
                🎓
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Education & Certificates</h3>
            </div>
            
            <div className="space-y-6">
              <div className="glass-card p-8 rounded-3xl border border-amber-200 bg-white/90 hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-bold text-slate-900 mb-2">Dhanalakshmi Srinivasan Engineering College</h4>
                <div className="text-amber-600 font-semibold mb-3">BE in Computer Science Engineering</div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 text-sm">2021 - 2025</span>
                  <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-lg text-sm font-bold border border-amber-100">CGPA: 7.5</span>
                </div>
              </div>

              <div className="glass-card p-8 rounded-3xl border border-amber-200 bg-white/90 hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-bold text-slate-900 mb-4">Bala Gurukulam Matriculation School</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Higher Secondary (12th)</span>
                    <span className="text-amber-700 font-bold">77.9%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Secondary School (10th)</span>
                    <span className="text-amber-700 font-bold">83.6%</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-3xl border border-amber-200 bg-white/90 mt-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-amber-500/10 transition-colors" />
                <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <span>Certifications</span>
                  <div className="h-px flex-grow bg-amber-100" />
                </h4>
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 flex justify-between items-center group-hover:bg-white transition-colors">
                    <div>
                      <div className="text-slate-900 font-bold text-sm">Web Technology Online Course</div>
                      <div className="text-slate-500 text-xs">Infosys</div>
                    </div>
                    <span className="text-amber-600 text-xs font-bold bg-white px-2 py-1 rounded-md shadow-sm">Dec 2024</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-yellow-50/50 border border-yellow-100 flex justify-between items-center group-hover:bg-white transition-colors">
                    <div>
                      <div className="text-slate-900 font-bold text-sm">Full Stack Development</div>
                      <div className="text-slate-500 text-xs">Glow Logics</div>
                    </div>
                    <span className="text-yellow-600 text-xs font-bold bg-white px-2 py-1 rounded-md shadow-sm">Aug 2023</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
