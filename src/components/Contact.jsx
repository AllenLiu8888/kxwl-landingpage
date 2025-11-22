import React, { useRef, useState } from 'react'
import { Phone, Mail, MapPin, Send, Loader2 } from 'lucide-react'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const form = useRef()
  const [loading, setLoading] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setLoading(true)

    // Replace these with your actual EmailJS Template ID and Public Key
    // Service ID: service_dn9p19m (Provided)
    // Template ID: You need to create an email template in EmailJS dashboard
    // Public Key: Found in Account > General
    emailjs
      .sendForm('service_dn9p19m', 'template_4qcfdtb', form.current, {
        publicKey: '_TLSWcDCTVOFi5Zyi',
      })
      .then(
        () => {
          setLoading(false)
          alert('咨询已提交，我们会尽快联系您！')
          form.current.reset()
        },
        (error) => {
          setLoading(false)
          console.error('FAILED...', error.text)
          alert('发送失败，请稍后再试或直接拨打客服热线。')
        }
      )
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              立即联系我们 <br />
              <span className="text-accent">开启高效物流服务</span>
            </h2>
            <p className="text-lg text-slate-600 mb-12">
              无论您有任何疑问或需求，我们的专业团队随时为您提供支持。
              请通过以下方式联系我们，或填写右侧表单，我们将尽快回复。
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">客服热线</h3>
                  <p className="text-slate-600 text-lg">13317111222</p>
                  <p className="text-slate-400 text-sm mt-1">周一至周日 9:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">业务邮箱</h3>
                  <p className="text-slate-600 text-lg">18547172459@163.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">公司地址</h3>
                  <p className="text-slate-600 text-lg">内蒙古呼和浩特市</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <form ref={form} className="space-y-6" onSubmit={sendEmail}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">姓名</label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    placeholder="您的姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">电话</label>
                  <input
                    type="tel"
                    name="user_phone"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    placeholder="您的联系电话"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">公司名称</label>
                <input
                  type="text"
                  name="user_company"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  placeholder="您的公司名称"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">咨询内容</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none"
                  placeholder="请简要描述您的运输需求..."
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-accent hover:bg-accent-hover text-white font-medium py-4 rounded-lg transition-all hover:shadow-lg hover:shadow-accent/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                {loading ? '发送中...' : '发送咨询'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
