import React from 'react'
import { Lightbulb, BarChart3, Settings } from 'lucide-react'

const Solutions = () => {
  return (
    <section id="solutions" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 skew-x-12 transform origin-top" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-blue-500/5 -skew-x-12 transform origin-bottom" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            定制化运力解决方案
          </h2>
          <p className="text-lg text-slate-300">
            区别于标准化服务，我们不止是承运方，更是您的物流参谋。
            根据您的运输批量、时效要求和成本考量，为您量身定制最佳方案。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Settings,
              title: "方案定制",
              desc: "根据您的具体需求，组合最佳的铁/陆联运方案，平衡成本与时效。"
            },
            {
              icon: BarChart3,
              title: "全程可视",
              desc: "提供全程可视化追踪服务，让您随时掌握货物动态，安心无忧。"
            },
            {
              icon: Lightbulb,
              title: "应急储备",
              desc: "完善的应急运力储备机制，应对突发状况，保障供应链不中断。"
            }
          ].map((item, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-6 text-white shadow-lg shadow-accent/20">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Solutions
