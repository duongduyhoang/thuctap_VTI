const stats = [
  { label: "Tổng lượt truy cập", value: "24,892", change: "+18.2%", color: "bg-indigo-500" },
  { label: "Người dùng mới", value: "8,429", change: "+12.5%", color: "bg-violet-500" },
  { label: "Tỷ lệ chuyển đổi", value: "5.28%", change: "+2.4%", color: "bg-cyan-500" },
  { label: "Doanh thu", value: "₫128.4M", change: "+8.7%", color: "bg-emerald-500" },
];

const traffic = [
  { label: "T2", value: 0 },
  { label: "T3", value: 62 },
  { label: "T4", value: 54 },
  { label: "T5", value: 78 },
  { label: "T6", value: 66 },
  { label: "T7", value: 92 },
  { label: "CN", value: 81 },
];

const activities = [
  { title: "Chiến dịch mùa hè", detail: "Đạt 10.000 lượt tiếp cận", time: "12 phút trước", color: "bg-indigo-500" },
  { title: "Báo cáo tuần", detail: "Đã được tạo thành công", time: "1 giờ trước", color: "bg-emerald-500" },
  { title: "Người dùng mới", detail: "128 tài khoản vừa đăng ký", time: "3 giờ trước", color: "bg-violet-500" },
];

export default function Dashboard() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">Tổng quan</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Dashboard phân tích</h1>
          <p className="mt-2 text-slate-500">Theo dõi hiệu suất hoạt động trong 7 ngày gần nhất.</p>
        </div>
        <button className="w-fit rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50">
          7 ngày gần nhất ▾
        </button>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className={`size-2.5 rounded-full ${stat.color}`} />
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">{stat.change}</span>
            </div>
            <p className="mt-5 text-sm font-medium text-slate-500">{stat.label}</p>
            <p className="mt-1 text-2xl font-black tracking-tight text-slate-950">{stat.value}</p>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold">Lượt truy cập</h2>
              <p className="mt-1 text-sm text-slate-500">Số lượt truy cập theo ngày</p>
            </div>
            <span className="flex items-center gap-2 text-xs font-semibold text-slate-500"><i className="size-2 rounded-full bg-indigo-500" />Tuần này</span>
          </div>

          <div className="mt-8 flex h-72 gap-3 sm:gap-5">
            <div className="flex flex-col justify-between pb-7 text-xs text-slate-400">
              <span>100K</span><span>75K</span><span>50K</span><span>25K</span><span>0</span>
            </div>
            <div className="relative flex flex-1 items-end justify-around gap-2 border-b border-slate-200 bg-[linear-gradient(to_bottom,transparent_24%,#e2e8f0_25%,transparent_25%,transparent_49%,#e2e8f0_50%,transparent_50%,transparent_74%,#e2e8f0_75%,transparent_75%)]">
              {traffic.map((item) => (
                <div key={item.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className="group relative flex h-full w-full items-end justify-center">
                    <span className="absolute z-10 hidden -translate-y-2 rounded-md bg-slate-900 px-2 py-1 text-xs text-white group-hover:block" style={{ bottom: `${item.value}%` }}>{item.value}K</span>
                    <div className="w-3/5 max-w-12 rounded-t-md bg-gradient-to-t from-indigo-600 to-violet-400 transition hover:from-indigo-700 hover:to-violet-500" style={{ height: `${item.value}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-lg font-bold">Nguồn truy cập</h2>
          <p className="mt-1 text-sm text-slate-500">Phân bổ theo kênh</p>
          <div className="mx-auto mt-8 grid size-44 place-items-center rounded-full bg-[conic-gradient(#4f46e5_0_42%,#8b5cf6_42%_69%,#06b6d4_69%_87%,#e2e8f0_87%)]">
            <div className="grid size-28 place-items-center rounded-full bg-white text-center shadow-inner">
              <div><p className="text-2xl font-black">24.8K</p><p className="text-xs text-slate-500">Tổng lượt</p></div>
            </div>
          </div>
          <div className="mt-8 space-y-3 text-sm">
            {[
              ["Tìm kiếm", "42%", "bg-indigo-600"],
              ["Mạng xã hội", "27%", "bg-violet-500"],
              ["Trực tiếp", "18%", "bg-cyan-500"],
              ["Nguồn khác", "13%", "bg-slate-200"],
            ].map(([label, value, color]) => (
              <div key={label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-600"><i className={`size-2.5 rounded-full ${color}`} />{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-center justify-between">
          <div><h2 className="text-lg font-bold">Hoạt động gần đây</h2><p className="mt-1 text-sm text-slate-500">Các cập nhật mới nhất trong hệ thống</p></div>
          <button className="text-sm font-bold text-indigo-600 hover:text-indigo-800">Xem tất cả</button>
        </div>
        <div className="mt-5 divide-y divide-slate-100">
          {activities.map((activity) => (
            <div key={activity.title} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <span className={`size-3 shrink-0 rounded-full ring-4 ring-slate-100 ${activity.color}`} />
              <div className="min-w-0 flex-1"><p className="font-semibold text-slate-800">{activity.title}</p><p className="truncate text-sm text-slate-500">{activity.detail}</p></div>
              <time className="shrink-0 text-xs text-slate-400">{activity.time}</time>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
