export default function Home() {
  return (
    <main className="bg-slate-100 min-h-screen">

      {/* Navbar */}
      <nav className="sticky top-0 bg-white shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

          <h1 className="text-2xl font-bold text-black">
            MyTugas
          </h1>

          <div className="flex gap-6">
            <a href="#" className="text-black">Home</a>
            <a href="#" className="text-black">Courses</a>
          </div>

          <button className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
            Login
          </button>

        </div>
      </nav>

      {/* Hero */}
      <section className="bg-blue-100 py-20 text-center">

        <h1 className="text-5xl font-bold text-black ">
          Belajar Skill Baru
        </h1>

        <p className="mt-4 text-gray-700">
          Temukan berbagai kursus menarik untuk meningkatkan kemampuanmu.
        </p>

        <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
          Jelajahi Kursus
        </button>

      </section>

      {/* Catalog */}
      <section className="max-w-6xl mx-auto py-12 grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition">

          <span className="bg-green-500 px-3 py-1 rounded-full text-sm">
            Beginner
          </span>

          <h2 className="text-2xl font-bold mt-4 text-black">
            HTML & CSS
          </h2>

          <p className="text-black mt-2">
            Belajar membuat website dari nol menggunakan HTML dan CSS.
          </p>

          <h3 className="mt-4 font-bold text-blue-600">
            Rp99.000
          </h3>

          <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Ikuti
          </button>

        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition">

          <span className="bg-yellow-500 px-3 py-1 rounded-full text-sm text-white">
            Popular
          </span>

          <h2 className="text-2xl font-bold mt-4 text-black">
            JavaScript
          </h2>

          <p className="text-black mt-2">
            Kuasai JavaScript modern untuk membuat website interaktif.
          </p>

          <h3 className="mt-4 font-bold text-blue-600">
            Rp149.000
          </h3>

          <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Ikuti
          </button>

        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition">

          <span className="bg-red-500 px-3 py-1 rounded-full text-sm text-white">
            Advanced
          </span>

          <h2 className="text-2xl font-bold mt-4 text-black">
            Next.js
          </h2>

          <p className="text-black mt-2">
            Bangun aplikasi web modern menggunakan Next.js dan React.
          </p>

          <h3 className="mt-4 font-bold text-blue-600">
            Rp199.000
          </h3>

          <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Ikuti
          </button>

        </div>

      </section>

    </main>
  );
}