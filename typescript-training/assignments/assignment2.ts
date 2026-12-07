let semMarks: (string | number)[][][]=[
    [
        ["Mathematics I", "Physics", "Chemistry", "Computer Programming", "Engineering Drawing", "Basic Electrical Eng."],
        [78,85,91,74,88,79]
    ],
    [
        ["Mathematics II", "Mechanics", "EnvironmentalSci.", "Basic Electronics", "Engineering Physics", "Engineering Graphics"],
        [82,77,93,69,84,90]
    ],
    [
        ["Data Structures", "DiscreteMathematics", "DigitalElectronics", "Operating Systems", "Signals and Systems", "Object-Oriented Prog."],
        [88,81,76,92,85,78]
    ],
    [
        ["Algorithms", "Computer Networks", "Database Systems", "Microprocessors", "Communication Eng.", "Software Engineering"],
        [91, 73, 89, 80, 76, 87]
    ],
    [
        ["Probability & Stats", "Machine Learning", "Compiler Design", "Theory of Computation", "Embedded Systems", "Computer Graphics"],
        [86, 88, 84, 95, 73, 90]
    ]
]

console.log(`Semester 3 - Subject 4: ${semMarks[2][0][3]}`);
console.log(`Semester 3 - Subject 5: ${semMarks[2][0][4]}`);
console.log(`Semester 5 - Subject 3: ${semMarks[4][0][2]}`);
console.log(`Semester 5 - Subject 6: ${semMarks[4][0][5]}`);