// Sample student records (classroom demonstration only, never store real passwords like this).
// marks: [code, subject, credits, internal, external]
const csMarks = (m) => [
    ['BCS301', 'Data Structures and Algorithms', 4],
    ['BCS302', 'Computer Organization', 4],
    ['BCS303', 'Operating Systems', 4],
    ['BCS304', 'Database Management Systems', 4],
    ['BCS305', 'Web Technology', 3],
    ['BCS306', 'Mathematics-III', 4]
].map((course, i) => [...course, ...m[i]]);

const students = [
    {
        roll: '22CSE101', password: '12345', name: 'Rahul Sharma',
        branch: 'Computer Science & Engineering', semester: '3rd',
        email: 'rahul22cse101@gcetjammu.ac.in', phone: '+91 9876543210',
        dob: '14 March 2004', address: 'Akhnoor, Jammu, J&K', admission: '2022', blood: 'B+',
        attendance: 92, sgpa: 8.2,
        previous: [{ sem: '2nd', sgpa: 7.9, percent: 76.3 }, { sem: '1st', sgpa: 7.6, percent: 74.1 }],
        marks: csMarks([[18, 62], [16, 58], [17, 65], [19, 60], [18, 67], [15, 55]])
    },
    {
        roll: '22CSE102', password: '23456', name: 'Ananya Gupta',
        branch: 'Computer Science & Engineering', semester: '3rd',
        email: 'ananya22cse102@gcetjammu.ac.in', phone: '+91 9000000002',
        dob: '02 July 2004', address: 'Jammu, J&K', admission: '2022', blood: 'O+',
        attendance: 88, sgpa: 8.7,
        previous: [{ sem: '2nd', sgpa: 8.5, percent: 82.4 }, { sem: '1st', sgpa: 8.3, percent: 80.6 }],
        marks: csMarks([[19, 68], [18, 64], [17, 66], [19, 69], [20, 72], [18, 63]])
    },
    {
        roll: '22ECE103', password: '34567', name: 'Arjun Singh',
        branch: 'Electronics & Communication', semester: '3rd',
        email: 'arjun22ece103@gcetjammu.ac.in', phone: '+91 9000000003',
        dob: '21 November 2003', address: 'Kathua, J&K', admission: '2022', blood: 'A+',
        attendance: 81, sgpa: 7.4,
        previous: [{ sem: '2nd', sgpa: 7.2, percent: 70.5 }, { sem: '1st', sgpa: 7.0, percent: 68.9 }],
        marks: [
            ['BEC301', 'Electronic Devices', 4, 15, 52],
            ['BEC302', 'Digital Electronics', 4, 17, 57],
            ['BEC303', 'Signals and Systems', 4, 14, 50],
            ['BEC304', 'Network Analysis', 4, 16, 55],
            ['BEC305', 'Electronics Lab', 3, 18, 64],
            ['BEC306', 'Mathematics-III', 4, 13, 49]
        ]
    }
];
