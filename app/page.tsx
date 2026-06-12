import Header from './components/Header';
import { Calendar, Users, Monitor, Clock } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Header />

      <section className="relative h-screen bg-[#0A0F1C] flex items-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/id/1015/1920/1080')] bg-cover bg-center opacity-50" />
        
        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center">
                <span className="text-5xl">✓</span>
              </div>
              <div>
                <h1 className="text-7xl font-bold text-white tracking-tight">
                  СБР
                </h1>
                <p className="text-2xl text-emerald-400">Сервис бронирования ресурсов</p>
              </div>
            </div>

            <h2 className="text-5xl font-semibold text-white leading-tight mb-6">
              Бронируй переговорки,<br />
              оборудование и людей<br />
              <span className="text-emerald-400">быстро и удобно</span>
            </h2>

            <p className="text-xl text-gray-400 mb-10 max-w-lg">
              Современный инструмент для компаний, который экономит время и упрощает организацию встреч.
            </p>

            <div className="flex gap-4">
              <button className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-2xl text-lg transition-all">
                Начать бронирование
              </button>
              <button className="px-8 py-4 border border-gray-600 hover:bg-white/5 text-white font-medium rounded-2xl text-lg transition-all">
                Посмотреть демо
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-12 text-center">
          <div>
            <div className="text-4xl font-bold text-white">120+</div>
            <div className="text-gray-400">Переговорок</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white">450+</div>
            <div className="text-gray-400">Сотрудников</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white">98%</div>
            <div className="text-gray-400">Удовлетворённость</div>
          </div>
        </div>
      </section>

      <section className="bg-[#0F1625] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-semibold text-white text-center mb-16">
            Что можно забронировать
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#1A2338] p-8 rounded-3xl hover:bg-[#212B42] transition-all group">
              <Monitor className="w-12 h-12 text-emerald-500 mb-6" />
              <h3 className="text-2xl font-semibold text-white mb-3">Аппаратура</h3>
              <p className="text-gray-400">Проекторы, экраны, ноутбуки, микрофоны</p>
              <button className="mt-8 text-emerald-400 group-hover:text-emerald-500 flex items-center gap-2">
                Перейти →
              </button>
            </div>

            <div className="bg-[#1A2338] p-8 rounded-3xl hover:bg-[#212B42] transition-all group">
              <Users className="w-12 h-12 text-emerald-500 mb-6" />
              <h3 className="text-2xl font-semibold text-white mb-3">Люди</h3>
              <p className="text-gray-400">Специалисты, спикеры, помощники</p>
              <button className="mt-8 text-emerald-400 group-hover:text-emerald-500 flex items-center gap-2">
                Перейти →
              </button>
            </div>

            <div className="bg-[#1A2338] p-8 rounded-3xl hover:bg-[#212B42] transition-all group">
              <Clock className="w-12 h-12 text-emerald-500 mb-6" />
              <h3 className="text-2xl font-semibold text-white mb-3">Пространство</h3>
              <p className="text-gray-400">Переговорные, залы, коворкинги</p>
              <button className="mt-8 text-emerald-400 group-hover:text-emerald-500 flex items-center gap-2">
                Перейти →
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}