import { Link } from "react-router-dom";

const features = [
  {
    title: "Theo dõi tức thời",
    description: "Quan sát các chỉ số quan trọng trong một giao diện rõ ràng và tập trung.",
    icon: "↗",
  },
  {
    title: "Báo cáo trực quan",
    description: "Biến dữ liệu thành biểu đồ dễ đọc để đưa ra quyết định nhanh hơn.",
    icon: "▥",
  },
  {
    title: "Hoạt động ổn định",
    description: "Nắm bắt trạng thái hệ thống và phát hiện thay đổi ngay khi xảy ra.",
    icon: "✓",
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-indigo-100 via-violet-50 to-transparent" />
        <div className="absolute left-1/2 top-16 -z-10 size-72 -translate-x-1/2 rounded-full bg-violet-300/30 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="inline-flex rounded-full border border-indigo-200 bg-white/70 px-3 py-1 text-sm font-semibold text-indigo-700 shadow-sm">
              Dữ liệu rõ ràng, quyết định tốt hơn
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Quản lý mọi chỉ số trong
              <span className="text-indigo-600"> một nơi duy nhất.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              DeepCode giúp bạn theo dõi hiệu suất, phân tích xu hướng và tập trung vào những điều thực sự quan trọng.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/dashboard"
                className="rounded-xl bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
              >
                Xem Dashboard →
              </Link>
              <a
                href="#features"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Khám phá tính năng
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-gradient-to-tr from-indigo-300/40 to-violet-200/40 blur-2xl" />
            <div className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-2xl shadow-indigo-200/60 backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm text-slate-500">Tổng lượt truy cập</p>
                  <p className="mt-1 text-3xl font-black">24.8K</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">+18.2%</span>
              </div>
              <div className="mt-7 flex h-52 items-end gap-3" aria-label="Biểu đồ lượt truy cập minh họa">
                {[38, 52, 44, 70, 62, 86, 76, 96].map((height, index) => (
                  <div key={index} className="flex h-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 to-violet-400"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between text-xs font-medium text-slate-400">
                <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="grid size-11 place-items-center rounded-xl bg-indigo-100 text-xl font-black text-indigo-700">{feature.icon}</span>
              <h2 className="mt-5 text-xl font-bold">{feature.title}</h2>
              <p className="mt-2 leading-7 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
