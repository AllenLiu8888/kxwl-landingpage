import React from 'react'
import { motion } from 'framer-motion'
import { PackageCheck, Shield, Award, Users } from 'lucide-react'

const Expertise = () => {
  const stats = [
    { label: "年度总运量", value: "50万吨", icon: PackageCheck },
    { label: "准时交付率", value: "100%", icon: Shield },
    { label: "长期合作企业", value: "12家", icon: Users },
  ]

  return (
    <section id="expertise" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              <Award size={16} />
              <span>专业把控</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              深知大宗商品特殊性 <br />
              <span className="text-accent">提供专业化运输服务</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              我们的服务深入到对纯碱、小苏打、尿素等货物的装卸标准、防潮防损及安全规范的专业把控。
              我们的服务已覆盖全国多个省份和城市，赢得了众多长期合作企业的信赖。
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {['装卸标准严格', '防潮防损措施', '安全规范把控', '全程可视化追踪'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-between group hover:border-accent/30 transition-colors"
              >
                <div>
                  <p className="text-slate-500 font-medium mb-1">{stat.label}</p>
                  <h3 className="text-4xl font-bold text-slate-900 group-hover:text-accent transition-colors">
                    {stat.value}
                  </h3>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-accent group-hover:text-white transition-colors">
                  <stat.icon size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Expertise
