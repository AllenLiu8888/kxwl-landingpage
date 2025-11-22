import React from 'react'
import { motion } from 'framer-motion'
import { Truck, TrainFront, ArrowRight } from 'lucide-react'

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            陆铁双模运力，覆盖全境
          </h2>
          <p className="text-lg text-slate-600">
            我们提供陆地运输和铁路运输双模式运力，构建了覆盖中国全境的运输网络，
            为您提供灵活高效的物流解决方案。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Land Transport */}
          <motion.div
            whileHover={{ y: -10 }}
            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Land Transport"
              className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
              <div className="flex items-center gap-3 mb-4 text-accent-hover">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-lg">
                  <Truck size={32} className="text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-white">陆地运输</h3>
              </div>
              <p className="text-slate-300 mb-6 leading-relaxed">
                强调灵活高效和门到门直达，适用于短途接驳和紧急调运，确保最后一公里的顺畅衔接。
              </p>
              <ul className="space-y-2 mb-6 text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  门到门直达服务
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  灵活调度，快速响应
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  短途接驳首选
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Rail Transport */}
          <motion.div
            whileHover={{ y: -10 }}
            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2084&q=80"
              alt="Rail Transport"
              className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
              <div className="flex items-center gap-3 mb-4 text-accent-hover">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-lg">
                  <TrainFront size={32} className="text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-white">铁路运输</h3>
              </div>
              <p className="text-slate-300 mb-6 leading-relaxed">
                依托全国主干网络，提供大运量、低成本、高稳定的主干道运输保障，尤其适合大规模、长距离的货物调拨。
              </p>
              <ul className="space-y-2 mb-6 text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  大运量、低成本
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  全国主干网络覆盖
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  长距离调拨首选
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Services
