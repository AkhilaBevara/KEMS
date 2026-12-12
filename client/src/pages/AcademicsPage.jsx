import { useEffect, useState } from 'react';
import api from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';

const AcademicsPage = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/school/programs')
      .then((res) => setPrograms(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-14">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900">Academics & Curriculum</h1>
        <p className="mt-2 text-slate-600">Comprehensive K–12 programs tailored to every stage of growth</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {programs.map((p) => (
          <div key={p._id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {p.level}
              </span>
              <span className="text-sm font-semibold text-slate-700">
                Tuition: ${p.tuitionFee}/year
              </span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{p.title}</h2>
              <p className="text-xs font-medium text-slate-500">{p.ageGroup}</p>
            </div>
            <p className="text-sm text-slate-600">{p.description}</p>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase text-slate-500">Key Subjects</p>
              <div className="flex flex-wrap gap-2">
                {p.subjects.map((sub) => (
                  <span key={sub} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcademicsPage;

