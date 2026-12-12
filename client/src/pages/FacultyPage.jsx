import { useEffect, useState } from 'react';
import api from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';

const FacultyPage = () => {
  const [faculty, setFaculty] = useState([]);
  const [department, setDepartment] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get('/school/faculty', { params: { department } })
      .then((res) => setFaculty(res.data.data))
      .finally(() => setLoading(false));
  }, [department]);

  const departments = ['All', 'Science', 'Mathematics', 'Humanities', 'Sports'];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-14">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900">Our Faculty</h1>
        <p className="mt-2 text-slate-600">Dedicated educators inspiring excellence every day</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {departments.map((d) => (
          <button
            key={d}
            onClick={() => setDepartment(d)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              department === d
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {faculty.map((f) => (
            <div key={f._id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                {f.department}
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{f.name}</h3>
              <p className="text-sm font-medium text-indigo-600">{f.designation}</p>
              <p className="mt-1 text-xs text-slate-500">
                {f.qualification} • {f.experienceYears} yrs exp.
              </p>
              {f.bio && <p className="mt-3 text-sm text-slate-600">{f.bio}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FacultyPage;

