require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Program = require('./models/Program');
const Faculty = require('./models/Faculty');
const Notice = require('./models/Notice');
const SchoolEvent = require('./models/SchoolEvent');

const seedData = async () => {
  try {
    await connectDB();

    await Promise.all([
      User.deleteMany({}),
      Program.deleteMany({}),
      Faculty.deleteMany({}),
      Notice.deleteMany({}),
      SchoolEvent.deleteMany({}),
    ]);

    const admin = await User.create({
      name: 'Akhila Bevara (Admin)',
      username: 'AkhilaBevara',
      email: 'KeralaEnglishSchool2012@gmail.com',
      password: 'Y24CS031',
      role: 'admin',
      phone: '+91 91772 99735',
    });

    await User.create({
      name: 'Student Demo',
      email: 'student@oakridge.edu',
      password: 'Password123!',
      role: 'student',
      grade: 'Grade 10',
      phone: '+91 90000 00001',
    });

    await Program.create([
      {
        title: 'Primary School',
        level: 'Primary',
        ageGroup: '6 - 10 Years (Grades 1–5)',
        description: 'Strong foundation in English, Telugu/Hindi, Mathematics, Environmental Science, and Computer Basics.',
        subjects: ['English', 'Mathematics', 'EVS', 'Telugu / Hindi', 'Drawing & Moral Science'],
        tuitionFee: 12000,
      },
      {
        title: 'Middle School',
        level: 'Middle',
        ageGroup: '11 - 13 Years (Grades 6–8)',
        description: 'Andhra Pradesh State Board curriculum building analytical thinking in Sciences, Maths, and Social Studies.',
        subjects: ['English', 'Mathematics', 'General Science', 'Social Studies', 'Computer Science'],
        tuitionFee: 15000,
      },
      {
        title: 'High School (SSC)',
        level: 'High School',
        ageGroup: '14 - 16 Years (Grades 9–10)',
        description: 'Focused preparation for AP State Board SSC examinations with regular tests and lab sessions.',
        subjects: ['English', 'Mathematics', 'Physical Science', 'Biological Science', 'Social Studies'],
        tuitionFee: 18000,
      },
    ]);

    await Faculty.create([
      {
        name: 'Mr. Srinivas Rao',
        designation: 'Senior Mathematics Teacher',
        department: 'Mathematics',
        qualification: 'M.Sc., B.Ed.',
        experienceYears: 12,
        email: 'KeralaEnglishSchool2012@gmail.com',
        bio: 'Dedicated to building strong problem-solving skills for High School SSC students.',
      },
      {
        name: 'Mrs. Lakshmi Devi',
        designation: 'Head of Sciences',
        department: 'Science',
        qualification: 'M.Sc. Physics, B.Ed.',
        experienceYears: 10,
        email: 'KeralaEnglishSchool2012@gmail.com',
        bio: 'Guides students in hands-on science experiments and annual science exhibitions.',
      },
      {
        name: 'Mr. Rajesh Kumar',
        designation: 'English & Humanities',
        department: 'Humanities',
        qualification: 'M.A. English, B.Ed.',
        experienceYears: 9,
        email: 'KeralaEnglishSchool2012@gmail.com',
        bio: 'Focuses on English communication, grammar, and debate.',
      },
      {
        name: 'Mr. Venkat Reddy',
        designation: 'Physical Education Director',
        department: 'Sports',
        qualification: 'B.P.Ed.',
        experienceYears: 8,
        email: 'KeralaEnglishSchool2012@gmail.com',
        bio: 'Coaches athletics, kabaddi, kho-kho, and annual sports day events.',
      },
    ]);

    await Notice.create([
      {
        title: 'Admissions Open for 2026–2027 (Grades 1–10)',
        content: 'Admissions are now open at KERALA E.M SCHOOL, Rottavalasa. Visit the Admissions page or school office (Mon–Sat, 9 AM – 5 PM).',
        category: 'General',
        isPinned: true,
        publishedBy: admin._id,
      },
      {
        title: 'SSC Practice Examination Schedule',
        content: 'Pre-final practice exams for Grade 10 will begin next Monday. Timetables have been distributed to students.',
        category: 'Exam',
        isPinned: false,
        publishedBy: admin._id,
      },
    ]);

    const now = new Date();
    const day = 24 * 60 * 60 * 1000;
    await SchoolEvent.create([
      {
        title: 'Annual Science & Arts Exhibition',
        description: 'Students from Grades 1–10 present working science models and art projects.',
        category: 'Science',
        date: new Date(now.getTime() + 10 * day),
        location: 'KERALA E.M SCHOOL Campus, Rottavalasa',
      },
      {
        title: 'Annual Sports Day',
        description: 'Track & field events, team games, and prize distribution.',
        category: 'Sports',
        date: new Date(now.getTime() + 18 * day),
        location: 'School Playground, Rottavalasa',
      },
    ]);

    console.log('KERALA E.M SCHOOL database seeded successfully!');
    console.log('Admin: admin@oakridge.edu / Password123!');
    console.log('Student: student@oakridge.edu / Password123!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seedData();
