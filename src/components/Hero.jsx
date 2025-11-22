import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Clock, TrendingUp } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Logistics Warehouse"
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              专注于纯碱、小苏打、尿素运输
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              专业可靠 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400">
                快速高效
              </span>
              <span className="block text-2xl md:text-3xl mt-4 font-normal text-slate-300">
                全国性大宗商品运输专家
              </span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl leading-relaxed">
              致力于为生产企业提供稳健、无忧的全程物流服务，确保您的供应链稳定运行。
              我们提供陆地运输和铁路运输双模式运力，构建了覆盖中国全境的运输网络。
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full text-lg font-medium transition-all hover:shadow-lg hover:shadow-accent/25"
              >
                立即咨询
                <ArrowRight size={20} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-medium transition-all border border-white/10"
              >
                了解服务
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            {[
              { icon: ShieldCheck, label: "全程无忧", desc: "专业防损安全规范" },
              { icon: Clock, label: "准时交付", desc: "100% 行业领先率" },
              { icon: TrendingUp, label: "运力保障", desc: "年运量 50 万吨" },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-white/5 text-accent">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{item.label}</h3>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
