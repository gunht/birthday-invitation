'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Sparkles, MapPin, Calendar, Clock, Disc3, Heart, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { submitRsvp } from './actions/submit-rsvp'
import { toast } from "sonner"
import { FallingDecorations } from '@/components/FallingDecorations'
import confetti from 'canvas-confetti'

export default function BirthdayInvitation() {
  const [status, setStatus] = useState<'closed' | 'opening' | 'opened'>('closed')
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio('/audio/happy_birthday_piano.mp3')
    audioRef.current.loop = true
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const handleOpenInvitation = () => {
    setStatus('opening')
    if (audioRef.current && !isPlaying) {
      audioRef.current.play().catch(() => {
        // Handle autoplay policy
        console.log('Autoplay prevented')
      })
      setIsPlaying(true)
    }

    // Trigger confetti animation
    const duration = 500
    const end = Date.now() + duration

      ; (function frame() {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.8 },
          colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff']
        })
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.8 },
          colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff']
        })

        if (Date.now() < end) {
          requestAnimationFrame(frame)
        }
      }())

    // Allow animation to play before showing main content
    setTimeout(() => {
      setStatus('opened')
    }, 2000)
  }

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <div className="min-h-screen bg-pink-50 relative font-sans overflow-x-hidden">
      <AnimatePresence mode="wait">
        {status !== 'opened' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-pink-100 overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,182,193,0.4) 0%, transparent 10%), 
                                radial-gradient(circle at 80% 70%, rgba(255,105,180,0.4) 0%, transparent 10%)`,
              backgroundSize: '40px 40px'
            }} />

            <div className="relative w-full max-w-lg px-4 flex flex-col items-center">
              <motion.div
                className="relative w-[300px] h-[200px] md:w-[350px] md:h-[240px] bg-[#fdfbf7] shadow-2xl rounded-lg cursor-pointer perspective-1000 z-20"
                onClick={status === 'closed' ? handleOpenInvitation : undefined}
                initial={{ y: 0, rotate: 0 }}
                animate={status === 'opening' ? { y: 150 } : { y: 0 }}
                transition={{ duration: 1 }}
              >
                {/* Envelope Front */}
                <div className="absolute inset-0 bg-pink-300 rounded-lg shadow-inner border-2 border-pink-200 z-10 overflow-hidden flex items-end justify-center">
                  <div className="text-pink-100/50 mb-4 font-serif text-6xl select-none">✉️</div>
                </div>

                {/* Flap */}
                <motion.div
                  className="absolute top-0 left-0 w-full h-1/2 bg-pink-400 origin-top rounded-t-lg z-30"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    backfaceVisibility: 'hidden'
                  }}
                  animate={status === 'opening' ? { rotateX: 180 } : { rotateX: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                />

                {/* Card Inside */}
                <motion.div
                  className="absolute left-2 right-2 top-2 bottom-2 bg-white rounded shadow-sm z-0 flex flex-col items-center justify-center p-4 text-center border border-pink-100"
                  initial={{ y: 0 }}
                  animate={status === 'opening' ? { y: -180, scale: 1.1 } : { y: 0 }}
                  transition={{ delay: 0.4, duration: 1, type: "spring" }}
                >
                  <Sparkles className="text-pink-500 w-8 h-8 mb-2 animate-spin-slow" />
                  <h3 className="font-sans text-xl text-pink-700">Thiệp Mời</h3>
                  <p className="font-sans text-xs text-gray-500 mt-2">Gửi bạn thân yêu</p>
                </motion.div>

                {/* Seal */}
                <motion.div
                  className="absolute top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40 bg-red-600 w-12 h-12 rounded-full shadow-lg border-2 border-red-400 flex items-center justify-center cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  animate={status === 'opening' ? { opacity: 0 } : { opacity: 1 }}
                >
                  <Heart className="w-6 h-6 text-white fill-current" />
                </motion.div>
              </motion.div>

              {status === 'closed' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-12 text-center"
                >
                  <p className="text-pink-600 text-lg font-sans mb-4">Bạn có một lời mời đặc biệt</p>
                  <Button
                    onClick={handleOpenInvitation}
                    className="bg-pink-600 hover:bg-pink-700 text-white rounded-full px-8 py-6 shadow-xl hover:shadow-2xl transition-all"
                  >
                    Mở thiệp ngay
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {status === 'opened' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Main Content Start */}
          <FallingDecorations />
          <button
            onClick={toggleMusic}
            className="fixed top-6 right-6 z-50 p-1 rounded-full bg-black/80 backdrop-blur text-white shadow-lg hover:scale-110 transition-transform"
            aria-label="Toggle music"
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              <Disc3 className={`w-full h-full ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-white rotate-45" />
                </div>
              )}
            </div>
          </button>

          {/* Hero Section */}
          <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-12 px-4 bg-gradient-to-br from-pink-50 to-white">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,105,180,0.1) 35px, rgba(255,105,180,0.1) 70px)`
            }} />

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-pink-300/20 blur-3xl animate-pulse" />
              <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-purple-300/20 blur-3xl animate-pulse delay-500" />
            </div>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 max-w-6xl mx-auto w-full"
            >
              <div className="flex flex-col items-center gap-8 md:gap-12">
                <div className="text-center space-y-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.5 }}
                    className="flex justify-center mb-4"
                  >
                    <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-pink-500 animate-pulse" />
                  </motion.div>

                  <p className="text-sm md:text-base text-pink-600 tracking-[0.2em] uppercase font-medium">
                    You Are Cordially Invited
                  </p>

                  <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-pink-900 leading-tight drop-shadow-sm">
                    Birthday Party <br /><span className="italic text-pink-600">2nd</span>
                  </h1>

                  <div className="h-1 w-24 md:w-32 bg-gradient-to-r from-transparent via-pink-400 to-transparent mx-auto rounded-full" />
                </div>

                {/* Photo Frame */}
                <motion.div
                  initial={{ rotate: -5, scale: 0.9, opacity: 0 }}
                  animate={{ rotate: -2, scale: 1, opacity: 1 }}
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="relative group cursor-pointer"
                >
                  <div className="bg-white p-4 md:p-6 shadow-2xl rounded-sm">
                    <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] overflow-hidden grayscale-[10%] group-hover:grayscale-0 transition-all duration-500">
                      <Image
                        src="/images/image_y9xwbxy9xwbxy9xw.png"
                        alt="Birthday celebration"
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 768px) 100vw, 500px"
                      />
                    </div>
                  </div>
                  <div className="absolute -top-6 -right-6 text-4xl animate-bounce delay-700">✨</div>
                  <div className="absolute -bottom-6 -left-6 text-4xl animate-bounce">🎈</div>
                </motion.div>

                <div className="text-center space-y-4 max-w-2xl">
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-sans">
                    Trân trọng mời mọi người đến tham dự tiệc sinh nhật lần thứ 2 của mình
                  </p>

                  <div className="space-y-2 pt-6">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-pink-800">
                      Hà Trịnh My An
                    </h2>
                    <p className="text-lg md:text-xl text-gray-700 font-medium tracking-wide">
                      07 . 02 . 2026
                    </p>
                    <p className="text-base md:text-lg text-gray-500">
                      Tại nhà riêng
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Invitation Text Section (Original Content Preserved & Enhanced) */}
          <section className="py-20 px-4">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.8,
                      staggerChildren: 0.2
                    }
                  }
                }}
              >
                <Card className="p-10 md:p-14 bg-white/80 backdrop-blur-md shadow-xl border-pink-100 relative overflow-hidden">
                  <motion.div
                    className="absolute top-0 left-0 w-20 h-20 bg-pink-100 rounded-br-full opacity-50"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute bottom-0 right-0 w-20 h-20 bg-pink-100 rounded-tl-full opacity-50"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  />

                  <div className="space-y-6 text-lg md:text-xl leading-loose text-center text-gray-700 font-serif relative z-10">
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                      }}
                    >
                      <p className="font-dancing text-2xl md:text-3xl lg:text-3xl text-pink-700">
                        "Hai năm hạnh phúc đong đầy <br />
                        Con xinh như đóa hoa gầy ban mai <br />
                        Vòng tay mẹ bế tháng ngày <br />
                        Lời ru của bố đắp xây tâm hồn.
                      </p>
                    </motion.div>

                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                      }}
                    >
                      <p className="font-dancing text-2xl md:text-3xl lg:text-3xl text-pink-700">
                        Hôm nay nắng nhẹ môi hôn <br />
                        Bé tròn hai tuổi, rộn ràng niềm vui <br />
                        Bao nhiêu vất vả đẩy lùi <br />
                        Chỉ còn tiếng hát, nụ cười thơ ngây.
                      </p>
                    </motion.div>

                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                      }}
                    >
                      <p className="font-dancing text-2xl md:text-3xl lg:text-3xl text-pink-700">
                        Kính mời cô bác tới đây <br />
                        Góp thêm lời chúc, đắp xây ân tình <br />
                        Cùng con thổi nến lung linh <br />
                        Mừng ngày sinh nhật, xinh tươi rạng ngời!"
                      </p>
                    </motion.div>

                    <motion.div
                      variants={{
                        hidden: { scaleX: 0 },
                        visible: { scaleX: 1, transition: { duration: 0.8, delay: 0.5 } }
                      }}
                      className="w-16 h-[1px] bg-pink-300 mx-auto my-8"
                    />

                    <motion.p
                      variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { duration: 0.8 } }
                      }}
                      className="text-base text-gray-600 font-sans"
                    >
                      Kính mời bạn đến tham dự bữa tiệc sinh nhật của con gái chúng tôi. Sự hiện diện của bạn sẽ làm cho ngày này trở nên trọn vẹn và ý nghĩa hơn!
                    </motion.p>
                  </div>
                </Card>
              </motion.div>
            </div>
          </section>

          {/* Photo Gallery (Redesigned) */}
          <section className="py-24 px-4 bg-gradient-to-b from-pink-50 to-white relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-pink-200/20 rounded-full blur-3xl" />
              <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="font-serif text-4xl md:text-6xl text-pink-900 mb-4">
                  Album Kỷ Niệm
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent mx-auto rounded-full" />
                <p className="text-gray-500 mt-4 text-md font-sans italic">
                  Những khoảnh khắc đáng yêu của con
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                {/* Image 1 - Large Vertical */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="row-span-2 relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer will-change-transform"
                >
                  <Image
                    src="/images/albulm_gallery_1.png"
                    alt="Gallery 1"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <Heart className="text-white fill-current w-6 h-6 animate-bounce" />
                  </div>
                </motion.div>

                {/* Image 2 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer will-change-transform"
                >
                  <Image
                    src="/images/albulm_gallery_2.png"
                    alt="Gallery 2"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>

                {/* Image 3 - Large Square */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="md:col-span-1 md:row-span-2 relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer will-change-transform"
                >
                  <Image
                    src="/images/albulm_gallery_3.png"
                    alt="Gallery 3"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white font-serif text-lg">Nụ cười thiên thần</span>
                  </div>
                </motion.div>

                {/* Image 4 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer will-change-transform"
                >
                  <Image
                    src="/images/albulm_gallery_4_1.jpg"
                    alt="Gallery 4"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>

                {/* Image 5 - Wide */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="md:col-span-2 relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer will-change-transform"
                >
                  <Image
                    src="/images/albulm_gallery_5_1.jpg"
                    alt="Gallery 5"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 66vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                    <Sparkles className="text-yellow-300 w-8 h-8 animate-pulse" />
                  </div>
                </motion.div>

                {/* Image 6 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer will-change-transform"
                >
                  <Image
                    src="/images/albulm_gallery_6_1.jpg"
                    alt="Gallery 6"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Details Section (Redesigned) */}
          <section className="py-20 px-4">
            <div className="max-w-5xl mx-auto">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-3xl md:text-5xl mb-16 text-center text-pink-900"
              >
                Thông Tin Sự Kiện
              </motion.h2>

              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                {/* Program Card */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-white/80 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(236,72,153,0.1)] transition-shadow duration-300"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100 rounded-bl-full opacity-50 -mr-16 -mt-16 transition-transform group-hover:scale-110" />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-500 shadow-sm rotate-3 group-hover:rotate-6 transition-transform">
                        <Clock className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-bold text-2xl text-gray-800">Chương Trình</h3>
                        <p className="text-pink-500 font-medium">Thứ Bảy, 07/02/2026</p>
                      </div>
                    </div>

                    <div className="relative border-l-2 border-pink-100 pl-8 space-y-10 ml-3">
                      {/* Timeline Item 1 */}
                      <div className="relative">
                        <span className="absolute -left-[42px] top-1 h-5 w-5 rounded-full border-4 border-white bg-pink-400 shadow-sm" />
                        <div className="bg-pink-50/50 p-4 rounded-xl -mt-2 hover:bg-pink-50 transition-colors">
                          <span className="inline-block px-3 py-1 bg-pink-200 text-pink-700 text-sm font-bold rounded-full mb-2">16:00</span>
                          <h4 className="text-lg font-bold text-gray-800">Khai tiệc</h4>
                          <p className="text-gray-500 text-sm">Thưởng thức tiệc ngọt, thổi nến và cắt bánh</p>
                        </div>
                      </div>

                      {/* Timeline Item 2 */}
                      <div className="relative">
                        <span className="absolute -left-[42px] top-1 h-5 w-5 rounded-full border-4 border-white bg-pink-500 shadow-sm" />
                        <div className="bg-pink-50/50 p-4 rounded-xl -mt-2 hover:bg-pink-50 transition-colors">
                          <span className="inline-block px-3 py-1 bg-pink-200 text-pink-700 text-sm font-bold rounded-full mb-2">16:30</span>
                          <h4 className="text-lg font-bold text-gray-800">Hoạt động</h4>
                          <p className="text-gray-500 text-sm">Xem biểu diễn ảo thuật đặc sắc</p>
                        </div>
                      </div>

                      {/* Timeline Item 3 */}
                      <div className="relative">
                        <span className="absolute -left-[42px] top-1 h-5 w-5 rounded-full border-4 border-white bg-pink-300 shadow-sm" />
                        <div className="bg-pink-50/50 p-4 rounded-xl -mt-2 hover:bg-pink-50 transition-colors">
                          <span className="inline-block px-3 py-1 bg-pink-200 text-pink-700 text-sm font-bold rounded-full mb-2">17:00</span>
                          <h4 className="text-lg font-bold text-gray-800">Tan tiệc</h4>
                          <p className="text-gray-500 text-sm">Kết thúc sự kiện</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Location Card */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white/80 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(236,72,153,0.1)] transition-shadow duration-300"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-bl-full opacity-50 -mr-16 -mt-16 transition-transform group-hover:scale-110" />

                  <div className="relative z-10 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-500 shadow-sm -rotate-3 group-hover:-rotate-6 transition-transform">
                        <MapPin className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-bold text-2xl text-gray-800">Địa Điểm</h3>
                        <p className="text-purple-500 font-medium">Tư Gia</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl mb-6">
                      <p className="text-gray-700 font-medium leading-relaxed">
                        31 Ngõ 13 Cao Xanh, Phường Cao Xanh,<br /> TP. Hạ Long, Quảng Ninh
                      </p>
                    </div>

                    <div className="w-full h-64 rounded-2xl overflow-hidden border-2 border-white shadow-inner mb-6 relative group/map">
                      <iframe
                        src="https://www.google.com/maps?q=31+Ng%C3%B5+13+Cao+Xanh,+Cao+Xanh,+H%E1%BA%A1+Long,+Qu%E1%BA%A3ng+Ninh&t=&z=16&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="filter grayscale-[20%] group-hover/map:grayscale-0 transition-all duration-500"
                      ></iframe>
                    </div>

                    <Button
                      asChild
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-pink-200 rounded-xl py-6 text-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <a href="https://www.google.com/maps/place/31+Ng%C3%B5+13+Cao+Xanh,+Cao+Xanh,+H%E1%BA%A1+Long,+Qu%E1%BA%A3ng+Ninh,+Vi%E1%BB%87t+Nam/@20.9661444,107.0836769,1133m/data=!3m2!1e3!4b1!4m6!3m5!1s0x314a5811d50ad0b9:0xf3b51941555d4b4d!8m2!3d20.9661394!4d107.0862518!16s%2Fg%2F11t2q3hybn?entry=ttu&g_ep=EgoyMDI2MDExMy4wIKXMDSoKLDEwMDc5MjA3MUgBUAM%3D" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                        <MapPin className="w-5 h-5" />
                        Mở Google Maps
                      </a>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* RSVP Form (Preserved) */}
          <section className="py-20 px-4 bg-gradient-to-t from-pink-100 to-white">
            <div className="max-w-2xl mx-auto">
              <Card className="p-8 md:p-12 bg-white/90 backdrop-blur-sm shadow-xl border-t-4 border-pink-400">
                <h2 className="font-serif text-3xl md:text-4xl mb-4 text-center text-pink-900">
                  Xác Nhận Tham Dự
                </h2>
                <p className="text-center text-gray-500 mb-8">
                  Vui lòng điền thông tin để chúng mình chuẩn bị chu đáo nhất nhé!
                </p>

                <form className="space-y-6" onSubmit={async (e) => {
                  e.preventDefault()
                  setIsSubmitting(true)
                  const formData = new FormData(e.currentTarget)
                  try {
                    const result = await submitRsvp(formData)
                    if (result.success) {
                      toast.success(result.message)
                        // Optional: Reset form or other UI updates
                        ; (e.target as HTMLFormElement).reset()
                    } else {
                      toast.error(result.message)
                    }
                  } catch (error) {
                    toast.error('Có lỗi xảy ra, vui lòng thử lại sau.')
                  } finally {
                    setIsSubmitting(false)
                  }
                }}>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-base text-gray-700">Họ và Tên</Label>
                      <Input name="name" className="mt-1 bg-pink-50/50 border-pink-200 focus:border-pink-500" placeholder="Nguyễn Văn A" required />
                    </div>
                    <div>
                      <Label className="text-base text-gray-700">Số Điện Thoại</Label>
                      <Input name="phone" className="mt-1 bg-pink-50/50 border-pink-200 focus:border-pink-500" type="tel" placeholder="0901234567" required />
                    </div>
                    <div>
                      <Label className="text-base text-gray-700">Số lượng khách</Label>
                      <Input name="guests" className="mt-1 bg-pink-50/50 border-pink-200" type="number" min="1" max="5" defaultValue="1" required />
                    </div>
                    <div>
                      <Label className="text-base text-gray-700">Lời Nhắn</Label>
                      <Textarea name="message" className="mt-1 bg-pink-50/50 border-pink-200" placeholder="Gửi lời chúc..." rows={3} />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-pink-600 cursor-pointer hover:bg-pink-700 text-lg py-6 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Đang gửi...
                      </>
                    ) : (
                      'Gửi Xác Nhận'
                    )}
                  </Button>
                </form>
              </Card>
            </div>
          </section>

          <footer className="py-12 px-4 text-center bg-white">
            <p className="text-pink-300 font-serif text-2xl">Thank You!</p>
          </footer>
          {/* End Main Content */}
        </motion.div>
      )}
    </div>
  )
}
