import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const admin = JSON.parse(
    localStorage.getItem("admin") || "null"
  );

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  const navCards = [
    {
      id: "categories",
      title: "Categories",
      description: "Organize thread lines, create new categories and update existing ones.",
      icon: "🗂️",
      bgColor: "bg-amber-100",
      path: "/admin/categories",
      btnText: "Manage Categories",
    },
    {
      id: "products",
      title: "Products",
      description: "Upload images, edit product specifications and manage stock inventory.",
      icon: "🧵",
      bgColor: "bg-stone-100",
      path: "/admin/products",
      btnText: "Manage Products",
    },
    {
      id: "reviews",
      title: "Customer Reviews",
      description: "Moderate, approve or highlight customer testimonials for your store.",
      icon: "⭐",
      bgColor: "bg-amber-50",
      path: "/admin/reviews",
      btnText: "Manage Reviews",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-700 sm:text-xs">
              Thread Store Portal
            </span>
            <h1 className="text-lg font-extrabold tracking-tight text-stone-900 sm:text-xl">
              Admin Dashboard
            </h1>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-stone-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-stone-800 hover:shadow-md active:scale-95 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>Logout</span>
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">

        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-stone-900 p-6 text-white shadow-xl sm:p-8">
          {/* Ambient Decorative Glow */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                Welcome Back
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                {admin?.name || "Admin Manager"}
              </h2>
              <p className="mt-1 text-xs text-stone-400 sm:text-sm">
                Control your catalog, store items, and customer feedback from one central location.
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-right backdrop-blur-sm">
              <span className="block text-[11px] font-medium uppercase tracking-wider text-stone-400">
                Logged in as
              </span>
              <span className="text-xs font-bold text-amber-300 sm:text-sm">
                {admin?.email || "admin@store.com"}
              </span>
            </div>
          </div>
        </div>

        {/* Management Grid */}
        <div className="mt-8">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-stone-500">
            Quick Actions
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {navCards.map((card) => (
              <button
                key={card.id}
                onClick={() => navigate(card.path)}
                className="group relative flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                <div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.bgColor} text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110`}
                  >
                    {card.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-stone-900 group-hover:text-amber-800 transition-colors sm:text-xl">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-stone-500 sm:text-sm sm:leading-6">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4 text-xs font-bold text-amber-800 sm:text-sm">
                  <span>{card.btnText}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;