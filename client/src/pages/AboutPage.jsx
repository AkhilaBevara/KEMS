const AboutPage = () => {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-14">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900">About KERALA E.M SCHOOL</h1>
        <p className="mt-3 text-lg text-slate-600">
          Kerala English Medium School (KEMS), established in 2008, is a co-educational private school in Rottavalasa (Sarubujjili block), Srikakulam district, Andhra Pradesh, offering English-medium education from Grades 1 to 10.
        </p>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">Board & Grades</p>
          <p className="mt-1 text-sm font-bold text-slate-900">AP State Board (Grades 1–10)</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">UDISE+ Code</p>
          <p className="mt-1 text-sm font-bold text-slate-900">28111709105</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">School Type</p>
          <p className="mt-1 text-sm font-bold text-slate-900">Co-ed, Non-residential</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">School Hours</p>
          <p className="mt-1 text-sm font-bold text-slate-900">Mon–Sat, 9:00 AM – 5:00 PM</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-indigo-700">Our Mission</h2>
          <p className="mt-2 text-slate-600 leading-relaxed">
            To empower students with critical thinking, creativity, and ethical values so they thrive in an ever-changing global society.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-indigo-700">Our Vision</h2>
          <p className="mt-2 text-slate-600 leading-relaxed">
            To be a leading K–12 institution recognized for holistic development, inclusive culture, and world-class STEM & arts education.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">Campus Facilities</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Smart Digital Classrooms',
            'Robotics & AI Innovation Lab',
            '25,000+ Volume Library',
            'Olympic-size Swimming Pool',
            'Indoor Sports & Auditorium',
            'GPS-Enabled School Transport',
          ].map((item) => (
            <div key={item} className="rounded-xl bg-slate-50 p-4 text-sm font-semibold text-slate-800">
              ✓ {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

