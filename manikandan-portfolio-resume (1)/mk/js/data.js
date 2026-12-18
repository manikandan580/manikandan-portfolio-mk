// EDIT THIS FILE to change portfolio content, then refresh the browser.
const GH = "https://github.com/manikandan580";
const GH1 ="https://github.com/manikandan580/fake-product";
const GH2 ="https://github.com/manikandan580/Spam-Email-Classifier-main";
const GH3 ="https://github.com/manikandan580/Disease-Prediction-Using-Numerical-and-Categorical-Features";
const GH4 ="https://github.com/manikandan580/College-Management-System-main";
const GH5 ="https://github.com/manikandan580/School-management-system";
const GH6 ="https://github.com/manikandan580/VideoMax";
const PORTFOLIO = {
  name: "G. Manikandan",
  words: ["Web Developer", "Android Developer", "Full Stack Learner", "UI/UX Enthusiast"],
  intro: "Computer Science graduate who builds responsive web apps, Android apps and AI/ML projects with clean, user-friendly design.",
  about: "Motivated Computer Science and Engineering graduate with an interest in Web Development and Software Development. Skilled in HTML, CSS, JavaScript, Python, Java and UI/UX fundamentals. Eager to learn new technologies and contribute to organizational growth.",
  phone: "+919600685475", phoneShow: "+91 96006 85475",
  email: "manikandan.g132003@gmail.com",
  github: GH, linkedin: "",   // add your LinkedIn URL to show the LinkedIn card
  location: "Tamil Nadu, India",
  photo: "images/profile.png",
  resume: "downloads/resume.pdf",
  interests: ["Web Application Development","Frontend Development","Backend Development","Full Stack Development","UI/UX Design","AI & Machine Learning"],
  strengths: ["Quick Learning","Problem Solving","Teamwork","Time Management","Self-Motivation","Continuous Learning"],
  skills: [
    { group: "Web Technologies", items: [["HTML","devicon-html5-plain colored"],["CSS","devicon-css3-plain colored"],["JavaScript","devicon-javascript-plain colored"],["Bootstrap","devicon-bootstrap-plain colored"]] },
    { group: "Programming & Backend", items: [["Python","devicon-python-plain colored"],["Java","devicon-java-plain colored"],["PHP","devicon-php-plain colored"],["Flask","devicon-flask-original"]] },
    { group: "Database", items: [["MySQL","devicon-mysql-plain colored"],["Room DB","bi bi-database-fill"]] },
    { group: "Android", items: [["Kotlin","devicon-kotlin-plain colored"],["Android Studio","devicon-androidstudio-plain colored"],["XML","bi bi-filetype-xml"],["Material Design","bi bi-layers-fill"]] },
    { group: "AI & ML", items: [["Machine Learning","bi bi-cpu-fill"],["NLP","bi bi-chat-square-text-fill"],["Scikit-learn","devicon-scikitlearn-plain colored"],["Pandas","devicon-pandas-plain colored"],["NumPy","devicon-numpy-plain colored"]] },
    { group: "Tools & Design", items: [["VS Code","devicon-vscode-plain colored"],["Git","devicon-git-plain colored"],["GitHub","devicon-github-original"],["XAMPP / WAMP","bi bi-hdd-network-fill"],["UI/UX Design","bi bi-palette-fill"]] }
  ],
  // Put your real photos in images/ with these file names (jpg). A gradient shows if missing.
  education: [
    { title: "B.E. Computer Science and Engineering", place: "Trichy Engineering College, Tamil Nadu", meta: "2025 · CGPA 7.0 / 10", image: "images/college.jpg", icon: "bi-mortarboard-fill" },
    { title: "Higher Secondary Certificate (12th)", place: "Government Higher Secondary School, Pulivalam", meta: "HSC", image: "images/SCHOOL.jpg", icon: "bi-building" },
    { title: "Secondary School Leaving Certificate (10th)", place: "Government High School, Poonampalayam", meta: "SSLC", image: "images/school-sslc.jpg", icon: "bi-building" }
  ],
  // Put each project screenshot in the projects/ folder with the file name shown in image:.
  // Replace each github value with that project's own repository link.
  projects: [
    { title: "Fake product Review", image: "projects/reviewshield.png", sub: "Fake Product Review Detection System", cat: "AI/ML", points: ["ML system that identifies fake and genuine product reviews.","NLP text classification, sentiment analysis and prediction.","Confidence scores with review data visualization."], tech: "Python, Flask, Pandas, NumPy, Scikit-learn, HTML, CSS, Bootstrap", github: GH1 },
    { title: "Email Spam Review ", image: "projects/spamguard.png", sub: "Intelligent Spam Review Detection System", cat: "AI/ML", points: ["Automated spam review classification app.","Duplicate review detection and suspicious keyword analysis.","Spam probability shown on an analytics dashboard."], tech: "Python, Flask, NLP", github: GH2 },
    { title: "MediPredict ", image: "projects/medipredict.png", sub: "Smart Disease Prediction System", cat: "AI/ML", points: ["Predicts disease from symptoms and health parameters.","Probability display and prediction history dashboard.","Educational tool, not a medical diagnosis."], tech: "Python, Flask, Pandas, NumPy, Scikit-learn, Matplotlib, HTML, CSS", github: GH3 },
    { title: "CampusCore", image: "projects/campuscore.png", sub: "Smart College Management System", cat: "PHP", points: ["Admin login and dashboard.","Student, faculty, department and course modules.","Attendance, exams, marks, fees, timetable and reports."], tech: "PHP 8.3, MySQL 8, HTML5, CSS3, JavaScript, Bootstrap", github: GH4 },
    { title: "School Management system ", image: "projects/edutrack.png", sub: "School Management System", cat: "PHP", points: ["Admin, teacher and student logins.","Admission, staff, class and subject management.","Attendance, results, fees, timetable and reports."], tech: "PHP 8.3, MySQL 8, HTML, CSS, JavaScript, Bootstrap", github: GH5 },
    { title: "StatusGo", image: "projects/statusgo.png", sub: "WhatsApp Status Saver", cat: "Android", points: ["Detects and saves WhatsApp and WhatsApp Business statuses.","Preview, save and share images and videos.","Favorites, saved status manager, direct chat, themes."], tech: "Kotlin, Java, Android Studio, XML, Material Design, Room Database", github: GH },
    { title: "Melodyplay", image: "projects/melodysphere.png", sub: "Offline Music Player", cat: "Android", points: ["Plays locally stored audio files.","Automatic song scanning, albums, artists and playlists."], tech: "Kotlin, Java, Android Studio, XML, Media3 / ExoPlayer", github: GH },
    { title: "videoPlay", image: "projects/cineplay.jpg", sub: "Smart Video Player", cat: "Android", points: ["Local video scanning, folders and playback speed control.","Picture-in-Picture, subtitles, history, full-screen playback.","Brightness and volume gesture controls."], tech: "Kotlin, Java, Android Studio, XML, Media3 / ExoPlayer", github: GH6 }
  ]
};
