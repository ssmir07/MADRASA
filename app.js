/* ==========================================================================
   SMART MADRASA ERP - CORE CONTROLLER & VIRTUAL CLASSROOM SOLVER
   Tailored for Iraqi K-12 schools, completely localized in Arabic & English.
   Features:
   1. Onboarding landing gate with smooth dashboard fades.
   2. Distinct textbooks shelf (with math2 PDF resolved) vs reading bookshelf.
   3. Timed test solver with Detailed explanation scorecards.
   4. Teacher branch bookshelf (Math Grades 1-6), Quiz Creator, Homework Grader.
   5. Principal emergency 100% online mode switch, auto timetable generator bot
      (distributing separate student & teacher schedules), clickable cell override.
   6. Live virtual classroom space: HTML5 whiteboard drawing mirror, Q&A chat, polls.
   7. Glassmorphic mobile layout tab switcher and side drawer.
   ========================================================================== */

let currentLang = 'ar';
let currentRole = 'student';
let isOnlineEmergencyMode = false;
let isTimetableManualMode = false;

// Upgraded E-Book Reader State Engine Variables
let readerState = 'docked'; // 'docked', 'floating', 'minimized'
let previousReaderState = 'docked';
let activeReaderTab = 'content'; // 'content', 'chapters', 'notes'
let isDraggingReader = false;
let readerDragStart = { x: 0, y: 0 };
let readerCardOffset = { x: 80, y: 80 };
let readerCardSize = { width: 720, height: 560 };

// 1. DICTIONARY & LOCALIZATION ENGINE (Arabic & English Only)
const translations = {
    ar: {
        presentation_title: "بوابة عرض المنصة (Smart Madrasa)",
        language_label: "اللغة:",
        role_label: "عرض دور المستخدم:",
        role_student: "طالب / ولي أمر",
        role_teacher: "معلم",
        role_principal: "مدير المدرسة",
        logo_subtitle: "نظام الإدارة الذكي للطوارئ",
        class_label: "الصف:",
        id_label: "الرقم الدراسي:",
        menu_dashboard_simple: "لوحة التحكم والرئيسية",
        menu_grades: "سجل الدرجات والشهادات",
        menu_attendance: "تقويم الحضور والسلوك",
        menu_library: "المكتبة الرقمية والكتب",
        menu_homework: "الواجبات والاختبارات",
        menu_teacher_dashboard_simple: "قائمة الطلاب والمنهج",
        menu_grades_input: "رصد الدرجات الأكاديمية",
        menu_attendance_input: "تسجيل الحضور والغياب اليومي",
        menu_principal_dashboard_simple: "لوحة المعلومات المدرسية",
        menu_timetable_maker_simple: "الجدولة التلقائية للحصص (Bot)",
        menu_announce_manager_simple: "إدارة الإعلانات والتعاميم",
        menu_messages: "صندوق المحادثات",
        footer_text: "جمهورية العراق",
        footer_sub: "وزارة التربية والتعليم",
        page_title_student_dashboard: "لوحة المعلومات المدرسية الرئيسية",
        page_title_student_grades: "سجل الدرجات المفصل والشهادات",
        page_title_student_attendance: "سجل الغياب والحضور المدرسي",
        page_title_student_library: "المكتبة المدرسية والكتب المنهجية",
        page_title_student_homework: "بوابة الأنشطة والواجبات المنزلية",
        page_title_teacher_dashboard: "بوابة المعلم - دليل الطلاب الأكاديمي",
        page_title_teacher_grades_input: "رصد درجات الطلاب الأكاديمية (10/10)",
        page_title_teacher_attendance_input: "تسجيل الغياب والحضور اليومي",
        page_title_principal_dashboard: "لوحة تحكم إحصائيات الإدارة المدرسية",
        page_title_principal_timetable: "مولد جدولة الحصص المدرسية التلقائي",
        page_title_principal_announcements: "إدارة ونشر التعاميم والإعلانات المدرسية",
        page_title_shared_chat: "مركز التواصل المدرسي وصندوق الرسائل",
        page_title_teacher_homework_assigner: "إعداد ونشر الواجبات البيتية الجديدة",
        page_title_teacher_quiz_center: "مركز صياغة الاختبارات ورصد النتائج",
        page_title_teacher_leave_request: "تقديم طلب إجازة رسمي طارئ للمدير",
        page_title_principal_classroom_directory: "الدليل المدرسي الموحد وإدارة صفوف الطلاب",
        page_title_principal_student_transfers: "بوابة إجراءات ومعاملات نقل الطلاب والتحويل",
        page_title_principal_leaves_directory: "سجل إجازات المعلمين وتعيين الكوادر البديلة",
        health_quick: "البطاقة الصحية",
        stat_attendance_rate: "نسبة الحضور",
        stat_grade_avg: "المعدل العام (10/10)",
        stat_grade_rank: "الأول على الصف",
        stat_books_read: "الكتب المقروءة",
        stat_books_goal: "الهدف السنوي: 10",
        stat_behavior: "سلوك الطالب",
        behavior_excellent: "ممتاز",
        behavior_no_warnings: "لا توجد إنذارات",
        timetable_title: "جدول الحصص اليومي",
        exams_schedule: "جدول الامتحانات القادمة",
        announcements_title: "لوحة الإعلانات والأنشطة",
        certificates_title: "شهادات التقدير الشرفية",
        grades_title: "سجل الدرجات المفصل (نظام 10/10)",
        semester_1: "الفصل الدراسي الأول",
        semester_2: "الفصل الدراسي الثاني",
        th_subject: "المادة الدراسية",
        th_exam_1: "الامتحان الأول",
        th_exam_2: "الامتحان الثاني",
        th_activity: "النشاط اليومي",
        th_homework: "الواجبات",
        th_final: "الدرجة النهائية",
        th_status: "التقييم",
        attendance_tracking: "تقويم الحضور والغياب اليومي المفصل",
        day_sat: "السبت", day_sun: "الأحد", day_mon: "الاثنين", day_tue: "الثلاثاء", 
        day_wed: "الأربعاء", day_thu: "الخميس", day_fri: "الجمعة",
        legend_present: "حاضر", legend_absent: "غائب", legend_late: "متأخر", legend_excused: "إجازة رسمية",
        behavior_remarks: "ملاحظات ودرجات السلوك",
        library_subtitle: "الكتب المدرسية للمنهج العراقي الرسمي",
        cat_all: "الكل", cat_scientific: "العلمية", cat_literary: "الأدبية",
        homework_active: "الواجبات البيتية النشطة",
        online_tests_title: "الاختبارات الإلكترونية (Online)",
        teacher_welcome: "مرحباً، الأستاذ أحمد سلمان",
        teacher_sub: "معلم الرياضيات والعلوم | الصف الخامس",
        t_active_classes: "الفصول النشطة",
        t_total_students: "إجمالي الطلاب",
        t_pending_hw: "واجب معلق",
        teacher_class_students: "قائمة طلاب الصف الخامس - أ",
        th_student_name: "اسم الطالب",
        th_student_id: "الرقم الدراسي",
        th_attendance_status: "نسبة الحضور",
        th_average_grade: "المعدل العام",
        th_actions: "الإجراءات",
        teacher_grade_entry_title: "لوحة رصد وإدخال درجات الطلاب (10/10)",
        sub_math: "الرياضيات", sub_science: "العلوم",
        th_current_val: "الدرجة الحالية (10)",
        th_new_val: "الدرجة الجديدة (من 10)",
        th_behavior_note: "ملاحظة سلوكية خاصة",
        btn_save_grades: "حفظ واعتماد الدرجات",
        teacher_attendance_entry: "تسجيل الغياب والحضور اليومي - الصف الخامس أ",
        btn_save_attendance: "حفظ وتأكيد سجل الحضور",
        principal_welcome: "مرحباً، الأستاذ أبو بكر الهاشمي",
        principal_sub: "مدير مدرسة الرشيد الابتدائية للبنين",
        total_students_label: "إجمالي الطلاب",
        growth_stat: "12+ تسجيل جديد",
        total_teachers_label: "الهيئة التدريسية",
        teachers_active: "100% متواجد اليوم",
        total_classes_label: "الفصول والقاعات الدراسية",
        classes_rooms: "12 صف",
        school_avg_attendance: "متوسط حضور المدرسة",
        attendance_satisfactory: "أعلى من الأسبوع الماضي",
        school_log_events: "سجل النشاط الإداري اليومي",
        scheduler_title: "أداة جدولة توزيع الحصص الدراسية التلقائية",
        scheduler_sub: "روبوت الذكاء الاصطناعي لجدولة المواد للطلاب والمعلمين دون تضارب",
        btn_run_scheduler: "تشغيل بوت الجدولة التلقائي",
        scheduling_running: "جاري توزيع حصص المواد...",
        th_class_room: "الحصة / اليوم",
        th_period_1: "الحصة الأولى (8:00)",
        th_period_2: "الحصة الثانية (8:50)",
        th_period_3: "الحصة الثالثة (9:40)",
        th_period_4: "الحصة الرابعة (10:30)",
        th_period_5: "الحصة الخامسة (11:20)",
        th_period_6: "الحصة السادسة (12:10)",
        announce_create_title: "كتابة إعلان رسمي جديد",
        form_title_lbl: "عنوان الإعلان",
        form_content_lbl: "تفاصيل الإعلان",
        form_tag_lbl: "نوع الإعلان",
        tag_event: "نشاط / فعالية",
        tag_exam: "جدول امتحانات",
        tag_urgent: "عاجل وهام",
        btn_post_announce: "نشر الإعلان فوراً",
        announce_active_title: "الإعلانات النشطة الحالية",
        health_modal_title: "البطاقة الصحية والوقائية للطالب",
        health_allergy: "حساسية ضد البنسلين والقمح",
        health_general: "سليم ومعافى، لا يعاني من أمراض مزمنة",
        health_vaccines: "مكتمل جميع اللقاحات المدرسية الإلزامية لعام 2026",
        emergency_contacts_title: "أرقام الاتصال بالطوارئ (Veli Numaraları):",
        page_label: "الصفحة:",
        btn_prev_page: "الصفحة السابقة",
        btn_save_note: "حفظ الملاحظة",
        btn_next_page: "الصفحة التالية",
        cert_preview_title: "شهادة تقدير وتكريم رسمية",
        cert_country: "جمهورية العراق",
        cert_ministry: "وزارة التربية والتعليم",
        cert_school_name: "مدرسة الرشيد الابتدائية للبنين",
        cert_title: "شهادة تفوق وتقدير",
        cert_salutation_text: "تتقدم إدارة المدرسة بوافر الشكر والتقدير والامتنان إلى الطالب المتفوق:",
        cert_teacher_sig: "معلم الصف: الأستاذ أحمد سلمان",
        cert_official_seal: "ختم المدرسة الرسمي",
        cert_principal_sig: "مدير المدرسة: الأستاذ أبو بكر الهاشمي",
        btn_print: "تحميل أو طباعة الشهادة",
        btn_submit_quiz: "إرسال الإجابات وإنهاء الاختبار",
        btn_solve: "بدء الحل",
        btn_read: "اقرأ الآن",
        school_info_display: "مدرسة الرشيد الابتدائية للبنين",
        school_dir_display: "تربية الرصافة الأولى",
        school_code_display: "رمز المدرسة: ١٠٤٨٢",
        btn_exit_gate: "تسجيل الخروج"
    },
    en: {
        presentation_title: "Platform Demo Gateway (Smart Madrasa)",
        language_label: "Language:",
        role_label: "Simulation Role:",
        role_student: "Student / Parent",
        role_teacher: "Teacher",
        role_principal: "Principal",
        logo_subtitle: "Smart Management Portal",
        class_label: "Class:",
        id_label: "Student ID:",
        menu_dashboard_simple: "Dashboard Home",
        menu_grades: "Grades & Certificates",
        menu_attendance: "Attendance & Conduct",
        menu_library: "Digital Library & Books",
        menu_homework: "Homework & Quizzes",
        menu_teacher_dashboard_simple: "Students & Curriculum",
        menu_grades_input: "Input Grades Panel",
        menu_attendance_input: "Daily Attendance Roll",
        menu_principal_dashboard_simple: "School Statistics Dashboard",
        menu_timetable_maker_simple: "Auto Timetable Scheduler (Bot)",
        menu_announce_manager_simple: "Manage School Notices",
        menu_messages: "Direct Messages",
        footer_text: "Republic of Iraq",
        footer_sub: "Ministry of Education",
        page_title_student_dashboard: "Student Information & Schedule Dashboard",
        page_title_student_grades: "Academic Marks & Certifications",
        page_title_student_attendance: "Student Daily Attendance Calendar",
        page_title_student_library: "Ministry Curriculum Textbooks Shelf",
        page_title_student_homework: "Assignments & Online Quiz Portal",
        page_title_teacher_dashboard: "Teacher Primary Gate - Class Directory",
        page_title_teacher_grades_input: "Log Academic Student Marks (Scale 10)",
        page_title_teacher_attendance_input: "Daily Attendance Roll-Call Ledger",
        page_title_principal_dashboard: "School Management Statistics overview",
        page_title_principal_timetable: "Automated Weekly Timetables Calculation Bot",
        page_title_principal_announcements: "Manage & Post School Announcements",
        page_title_shared_chat: "Parent-Teacher Direct Messages Box",
        page_title_teacher_homework_assigner: "Create and Publish New Homework Assignments",
        page_title_teacher_quiz_center: "Interactive Timed Quiz Maker & Scores Ledger",
        page_title_teacher_leave_request: "Submit Official Emergency Leave Request Form",
        page_title_principal_classroom_directory: "Comprehensive K-12 Student Registers and Advisors Catalog",
        page_title_principal_student_transfers: "Dynamic Classroom and Inter-School Transfers Portal",
        page_title_principal_leaves_directory: "Faculty Absence Log & Dynamic Substitute Scheduler",
        health_quick: "Health Card",
        stat_attendance_rate: "Attendance",
        stat_grade_avg: "GPA Average (Scale 10/10)",
        stat_grade_rank: "Top of Class",
        stat_books_read: "Books Read",
        stat_books_goal: "Annual Goal: 10",
        stat_behavior: "Conduct Level",
        behavior_excellent: "Excellent",
        behavior_no_warnings: "No Warnings",
        timetable_title: "Daily Timetable",
        exams_schedule: "Upcoming Exams",
        announcements_title: "School Board Notices",
        certificates_title: "Certificates of Excellence",
        grades_title: "Detailed Semester Grades (10-Point Scale)",
        semester_1: "Semester 1",
        semester_2: "Semester 2",
        th_subject: "Subject",
        th_exam_1: "Exam 1",
        th_exam_2: "Exam 2",
        th_activity: "Activity Mark",
        th_homework: "Homework Mark",
        th_final: "Final Mark",
        th_status: "Result",
        attendance_tracking: "Daily Attendance Detailed Calendar",
        day_sat: "Saturday", day_sun: "Sunday", day_mon: "Monday", day_tue: "Tuesday", 
        day_wed: "Wednesday", day_thu: "Thursday", day_fri: "Friday",
        legend_present: "Present", legend_absent: "Absent", legend_late: "Late", legend_excused: "Excused",
        behavior_remarks: "Behavioral Remarks & Teacher Feedback",
        library_subtitle: "Official Curriculum Digital Books",
        cat_all: "All", cat_scientific: "Sciences", cat_literary: "Languages",
        homework_active: "Active Homework Lists",
        online_tests_title: "Online Interactive Quizzes",
        teacher_welcome: "Welcome, Mr. Ahmad Salman",
        teacher_sub: "Mathematics & Sciences | Grade 5 Supervisor",
        t_active_classes: "Active Classes",
        t_total_students: "Total Students",
        t_pending_hw: "Pending Homework",
        teacher_class_students: "Grade 5-A Student Directory",
        th_student_name: "Student Name",
        th_student_id: "Student ID",
        th_attendance_status: "Attendance Rate",
        th_average_grade: "Average Grade",
        th_actions: "Actions",
        teacher_grade_entry_title: "Student Grade Assessment Panel (Scale 10)",
        sub_math: "Mathematics", sub_science: "Sciences",
        th_current_val: "Current Mark (10)",
        th_new_val: "New Mark (Scale 10)",
        th_behavior_note: "Specific Conduct Feedback",
        btn_save_grades: "Publish and Submit Marks",
        teacher_attendance_entry: "Daily Attendance Roll-Call",
        btn_save_attendance: "Save Attendance Records",
        principal_welcome: "Welcome, Mr. Abu Bakr Al-Hashimi",
        principal_sub: "Director of Al-Rasheed Boys Primary School",
        total_students_label: "Total Students",
        growth_stat: "+12 New Admissions",
        total_teachers_label: "Academic Faculty",
        teachers_active: "100% Present Today",
        total_classes_label: "Assigned Classrooms",
        classes_rooms: "12 Halls",
        school_avg_attendance: "Average School Attendance",
        attendance_satisfactory: "Higher than previous week",
        school_log_events: "Daily Administrative Log Activity",
        scheduler_title: "Intelligent Timetable Scheduling Engine",
        scheduler_sub: "Distributes subjects and faculty across rooms without scheduling conflicts",
        btn_run_scheduler: "Generate Weekly Program",
        scheduling_running: "Calculating timetables...",
        th_class_room: "Periods / Days",
        th_period_1: "1st Period (8:00)",
        th_period_2: "2nd Period (8:50)",
        th_period_3: "3rd Period (9:40)",
        th_period_4: "4th Period (10:30)",
        th_period_5: "5th Period (11:20)",
        th_period_6: "6th Period (12:10)",
        announce_create_title: "Compose New School Notice",
        form_title_lbl: "Notice Title",
        form_content_lbl: "Notice Content",
        form_tag_lbl: "Notice Classification",
        tag_event: "Extracurricular Activity",
        tag_exam: "Exam Timetable",
        tag_urgent: "Urgent & Important",
        btn_post_announce: "Notice Published",
        announce_active_title: "Active Bulletins & Announcements",
        health_modal_title: "Student Preventive Digital Health Ledger",
        health_allergy: "Allergic to Penicillin and Wheat",
        health_general: "Generally healthy. No chronic illnesses.",
        health_vaccines: "All compulsory school vaccinations completed (2026)",
        emergency_contacts_title: "Emergency Family Contacts:",
        page_label: "Page:",
        btn_prev_page: "Previous Page",
        btn_save_note: "Save Study Note",
        btn_next_page: "Next Page",
        cert_preview_title: "Official Certificate of Appreciation",
        cert_country: "Republic of Iraq",
        cert_ministry: "Ministry of Education",
        cert_school_name: "Al-Rasheed Boys Primary School",
        cert_title: "Certificate of Honor & Excellence",
        cert_salutation_text: "The administration of the school proudly extends this certificate of honor to:",
        cert_teacher_sig: "Class Teacher: Ahmad Salman",
        cert_official_seal: "Official School Seal",
        cert_principal_sig: "School Principal: Abu Bakr Al-Hashimi",
        btn_print: "Download / Print Certificate",
        btn_submit_quiz: "Submit Quiz Answers",
        btn_solve: "Start Solver",
        btn_read: "Read Book",
        school_info_display: "Al-Rasheed Boys Primary School",
        school_dir_display: "Al-Rusafa 1 Educational Directorate",
        school_code_display: "School Code: 10482",
        btn_exit_gate: "Exit Gateway / Switch Role"
    }
};

// 2. MOCK DATABASES (Iraqi K-12 curriculum specific)
const db = {
    student: {
        name: "مصطفى علي حيدر",
        class: "الخامس أ",
        id: "20261048",
        attendanceRate: "96%",
        absencesText: "غائب 2 يوم فقط",
        gradeAvg: "9.1 / 10",
        booksCount: "8 كتب",
        conduct: "ممتاز"
    },
    
    // Grades Table data
    grades: [
        { subject_ar: "التربية الإسلامية والقرآن الكريم", subject_en: "Islamic & Quran Studies", exam1: 9.5, exam2: 10, activity: 9.5, homework: 10, final: 9.8 },
        { subject_ar: "اللغة العربية وقواعدها", subject_en: "Arabic Language & Grammar", exam1: 8.5, exam2: 9.0, activity: 9.0, homework: 9.5, final: 9.0 },
        { subject_ar: "الرياضيات والكسور العشرية", subject_en: "Mathematics & Decimals", exam1: 9.0, exam2: 8.5, activity: 9.5, homework: 9.0, final: 9.0 },
        { subject_ar: "العلوم العامة والتجارب", subject_en: "General Sciences & Lab", exam1: 9.5, exam2: 9.5, activity: 9.0, homework: 9.0, final: 9.3 },
        { subject_ar: "اللغة الإنكليزية (المنهج الجديد)", subject_en: "English Language (New Syllabus)", exam1: 8.0, exam2: 8.5, activity: 8.5, homework: 9.0, final: 8.5 },
        { subject_ar: "الاجتماعيات (التاريخ والجغرافيا الوطنية)", subject_en: "Social Studies & History", exam1: 9.0, exam2: 9.0, activity: 9.0, homework: 9.0, final: 9.0 }
    ],

    // DEFAULT Weekly Timetable (Students Class 5-A)
    timetable: [
        { period: 1, time: "08:00 - 08:45", subject_ar: "الرياضيات", subject_en: "Mathematics", teacher: "أ. أحمد سلمان", active: true },
        { period: 2, time: "08:50 - 09:35", subject_ar: "اللغة العربية", subject_en: "Arabic Grammar", teacher: "أ. زينب الكناني", active: false },
        { period: 3, time: "09:40 - 10:25", subject_ar: "العلوم العامة", subject_en: "Sciences", teacher: "أ. أحمد سلمان", active: false },
        { period: 4, time: "10:30 - 11:15", subject_ar: "التربية الإسلامية", subject_en: "Islamic Studies", teacher: "أ. عمر الفاروق", active: false },
        { period: 5, time: "11:20 - 12:05", subject_ar: "اللغة الإنكليزية", subject_en: "English Language", teacher: "أ. مريم الياسري", active: false },
        { period: 6, time: "12:10 - 12:55", subject_ar: "التربية الفنية", subject_en: "Arts", teacher: "أ. كرار الرافدي", active: false }
    ],

    // Master Timetables Database generated by Principal's AI Bot!
    masterTimetableDb: {
        student: {
            "الخامس أ": [
                ["الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "اللغة العربية / أ. زينب", "الإسلامية / أ. عمر", "الإنكليزية / أ. مريم", "الفنية / أ. كرار"],
                ["اللغة العربية / أ. زينب", "الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "الإنكليزية / أ. مريم", "الاجتماعيات / أ. خالد", "الرياضة / أ. علي"],
                ["العلوم / أ. أحمد", "الرياضيات / أ. أحمد", "اللغة العربية / أ. زينب", "الإسلامية / أ. عمر", "الإنكليزية / أ. مريم", "الاجتماعيات / أ. خالد"],
                ["الإنكليزية / أ. مريم", "الاجتماعيات / أ. خالد", "الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "اللغة العربية / أ. زينب", "الفنية / أ. كرار"],
                ["الإسلامية / أ. عمر", "الإنكليزية / أ. مريم", "الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "اللغة العربية / أ. زينب", "الرياضة / أ. علي"],
                ["الاجتماعيات / أ. خالد", "اللغة العربية / أ. زينب", "العلوم / أ. أحمد", "الإسلامية / أ. عمر", "الإنكليزية / أ. مريم", "الفنية / أ. كرار"]
            ],
            "الخامس ب": [
                ["العلوم / أ. أحمد", "اللغة العربية / أ. زينب", "الرياضيات / أ. أحمد", "الإنكليزية / أ. مريم", "الإسلامية / أ. عمر", "الرياضة / أ. علي"],
                ["الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "اللغة العربية / أ. زينب", "الاجتماعيات / أ. خالد", "الإسلامية / أ. عمر", "الإنكليزية / أ. مريم"],
                ["اللغة العربية / أ. زينب", "الإنكليزية / أ. مريم", "العلوم / أ. أحمد", "الرياضيات / أ. أحمد", "الفنية / أ. كرار", "الرياضة / أ. علي"],
                ["الاجتماعيات / أ. خالد", "الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "اللغة العربية / أ. زينب", "الإنكليزية / أ. مريم", "الإسلامية / أ. عمر"],
                ["الإنكليزية / أ. مريم", "اللغة العربية / أ. زينب", "العلوم / أ. أحمد", "الرياضيات / أ. أحمد", "الاجتماعيات / أ. خالد", "الفنية / أ. كرار"],
                ["الإسلامية / أ. عمر", "الاجتماعيات / أ. خالد", "اللغة العربية / أ. زينب", "العلوم / أ. أحمد", "الرياضيات / أ. أحمد", "الرياضة / أ. علي"]
            ],
            "السادس أ": [
                ["اللغة العربية / أ. زينب", "الإنكليزية / أ. مريم", "الإسلامية / أ. عمر", "الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "الاجتماعيات / أ. خالد"],
                ["العلوم / أ. أحمد", "الرياضيات / أ. أحمد", "الاجتماعيات / أ. خالد", "اللغة العربية / أ. زينب", "الإنكليزية / أ. مريم", "التربية الإسلامية"],
                ["الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "اللغة العربية / أ. زينب", "الإنكليزية / أ. مريم", "الرياضة / أ. علي", "الفنية / أ. كرار"],
                ["اللغة العربية / أ. زينب", "الإنكليزية / أ. مريم", "الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "الإسلامية / أ. عمر", "الاجتماعيات / أ. خالد"],
                ["الاجتماعيات / أ. خالد", "الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "اللغة العربية / أ. زينب", "الفنية / أ. كرار", "الرياضة / أ. علي"],
                ["الإنكليزية / أ. مريم", "اللغة العربية / أ. زينب", "الرياضيات / أ. أحمد", "العلوم / أ. أحمد", "الإسلامية / أ. عمر", "الاجتماعيات / أ. خالد"]
            ]
        },
        teacher: {} // Filled dynamically during initialization based on student timetables
    },

    exams: [
        { subject_ar: "امتحان الرياضيات الشهري الثاني", subject_en: "Mathematics 2nd Monthly Exam", date_ar: "الخميس، 28 أيار 2026", date_en: "Thursday, May 28, 2026", days_left_ar: "متبقي 3 أيام", days_left_en: "3 days left", syllabus_ar: "الفصول المطلوبة: الكسور العشرية وتحويلاتها، ضرب وقسمة الكسور، الهندسة الإحداثية والمستوي الإحداثي البسيط.", syllabus_en: "Syllabus: Decimal fraction conversions, fraction multiplications & divisions, coordinate planes." },
        { subject_ar: "الامتحان الشهري لمادة العلوم العامة", subject_en: "General Sciences Monthly Exam", date_ar: "الاثنين، 1 حزيران 2026", date_en: "Monday, June 1, 2026", days_left_ar: "متبقي 7 أيام", days_left_en: "7 days left", syllabus_ar: "الفصول المطلوبة: الجهاز الهضمي للإنسان، الجهاز التنفسي وآلية التبادل الغازي، الكهرومغناطيسية.", syllabus_en: "Syllabus: Human digestive system, respiratory airways & gas exchanges, electromagnetism." }
    ],

    announcements: [
        { id: 1, type: "urgent", title_ar: "تعديل جدول الدوام الصيفي لعام 2026", title_en: "2026 Summer Schedule Period Adjustments", date: "2026-05-24", body_ar: "نظراً لارتفاع درجات الحرارة في العاصمة بغداد، تقرر تقديم طابور الصباح المدرسي إلى الساعة 7:45 صباحاً وتخفيض زمن الحصة الدراسية إلى 40 دقيقة لتسهيل عودة أبنائنا مبكراً.", body_en: "Due to rising temperatures in Baghdad, morning assembly starts at 7:45 AM, and periods will be shortened to 40 minutes for student relief." },
        { id: 2, type: "event", title_ar: "معرض العلوم والابتكارات المدرسية السنوي لمدارس الرصافة", title_en: "Annual Al-Rusafa School Science & Innovation Expo", date: "2026-05-22", body_ar: "ندعو جميع طلبتنا الأعزاء وأولياء أمورهم للمشاركة في المعرض السنوي لابتكارات الطلبة المقام في القاعة الكبرى للمدرسة يوم السبت المقبل بالتنسيق مع مديرية النشاط المدرسي.", body_en: "We cordially invite all students and parents to participate in our annual science showcase in the main hall next Saturday." }
    ],

    certificates: [
        { id: 1, title_ar: "شهادة تفوق الفصل الدراسي الأول", title_en: "First Semester Excellence Award", reason_ar: "لحصوله على المرتبة الأولى بمعدل 9.5/10 وتفوقه الأكاديمي المثالي وتفاعله المميز في الأنشطة المدرسية الرسمية.", reason_en: "Awarded for achieving 1st place in class with an outstanding average score of 9.5/10." }
    ],

    // DUAL DIGITAL LIBRARY SHELVES: Curriculum Textbooks vs free-Reading Books
    books: {
        textbooks: [
            // RESOLVED NATIVE PDF BINDING for Grade 2 Math Textbook
            { id: "math2_pdf", title_ar: "كتاب الرياضيات - الصف الثاني الابتدائي (ملف PDF المرفق)", title_en: "Grade 2 Mathematics Textbook (Uploaded PDF)", author_ar: "وزارة التربية العراقية - مديرية المناهج", author_en: "Ministry of Education - Directorate of Curriculums", cat: "scientific", progress: 62, pages: 128, curr_page: 80, isPdf: true, pdfPath: "./books/math_grade2.pdf" },
            { id: "math5", title_ar: "الرياضيات - الصف الخامس الابتدائي", title_en: "Grade 5 Mathematics Textbook", author_ar: "اللجنة العلمية بوزارة التربية", author_en: "Ministry Curriculum Board", cat: "scientific", progress: 85, pages: 180, curr_page: 153, isPdf: false },
            { id: "science5", title_ar: "العلوم العامة - الصف الخامس الابتدائي", title_en: "Grade 5 General Sciences Textbook", author_ar: "لجنة المناهج العلمية بوزارة التربية", author_en: "Ministry Curriculum Board", cat: "scientific", progress: 60, pages: 148, curr_page: 88, isPdf: false },
            { id: "arabic5", title_ar: "قراءتي ولغتنا العربية - الصف الخامس", title_en: "Grade 5 My Arabic Reader", author_ar: "لجنة اللغات والآداب بوزارة التربية", author_en: "Ministry Language Board", cat: "literary", progress: 100, pages: 120, curr_page: 120, isPdf: false }
        ],
        reading: [
            { id: "nights1001", title_ar: "ألف ليلة وليلة - نوادر وحكايات أدبية", title_en: "One Thousand and One Nights Tales", author_ar: "الأدب العربي الشعبي التاريخي", author_en: "Classical Arabic Folklore literature", cat: "literary", progress: 12, pages: 350, curr_page: 42, isPdf: false, content_ar: "يُحكى أن ملكاً من ملوك ساسان في جزر الهند والصين، كان محباً للفروسية والصيد، وكان له ولدان فرسان شجاعان... تبدأ حكاية شهرزاد لتسحر الملك شهريار بجميل القصص والعبَر الأخلاقية الحكيمة.", content_en: "It is related that in the olden time, there lived a king of the Sasanian dynasty, who ruled over India and China... There began the magical nightly storytelling of Scheherazade to soften Shahryar's heart." },
            { id: "sinbad", title_ar: "مغامرات السندباد البحري السبع", title_en: "The Seven Voyages of Sindbad the Sailor", author_ar: "مخطوطات حكايات بغداد القديمة", author_en: "Ancient Tales of Baghdad Manuscripts", cat: "literary", progress: 90, pages: 110, curr_page: 99, isPdf: false, content_ar: "في عهد الخليفة العباسي هارون الرشيد بمدينة بغداد، عاش حمّال فقير اسمه سندباد... قرر خوض البحر وواجه طيور الـ رخّ العملاقة والجزيرة العائمة التي كانت ظهراً لحوت عظيم.", content_en: "During the reign of Abbasid Caliph Harun al-Rashid in Baghdad, there lived a poor porter named Sindbad... He sailed across oceans, discovering the giant Roc birds and islands that were actually whales." },
            { id: "mesopotamia", title_ar: "تاريخ بلاد الرافدين والبابليين العظيم", title_en: "Mesopotamian & Babylonian Glorious History", author_ar: "الهيئة الآثارية الوطنية العراقية", author_en: "Iraqi National Archeological Board", cat: "scientific", progress: 30, pages: 200, curr_page: 60, isPdf: false, content_ar: "نشأت على ضفاف نهري دجلة والفرات أقدم الحضارات الإنسانية، كحضارة السومريين والبابليين والأكديين، مخلفة شريعة حمورابي التاريخية ونظام الكتابة المسمارية الأول بالبشرية.", content_en: "Along the shores of Tigris and Euphrates rose the oldest human civilizations - Sumer, Akkad, and Babylon, giving birth to the Code of Hammurabi and cuneiform writing systems." }
        ]
    },

    // Homework tasks database (with Mustafa pending state)
    homeworks: [
        { id: 1, title_ar: "حل تمارين ضرب الكسور الاعتيادية (صفحة ٣٤)", title_en: "Math Homework Pg 34: Fraction Multiplications", desc_ar: "يجب حل الأسئلة الفردية (1, 3, 5, 7) في دفتر الرياضيات وتسليم الصورة الملتقطة للحل لتصحيحها.", desc_en: "Solve odd questions in notebook and submit snapshot on portal.", deadline_ar: "الخميس، 28 أيار (قبل 8:00 مساءً)", deadline_en: "Thursday, May 28 (Before 8:00 PM)", status: "pending" },
        { id: 2, title_ar: "تقرير رسم مجسم للجهاز التنفسي البشري", title_en: "Science Homework: Draw Human Respiratory System", desc_ar: "رسم واضح للرئتين والحجاب الحاجز وتحديد الأسماء بالكامل لتوضيح وظيفة التبادل الغازي في الحويصلات الهوائية.", desc_en: "Clear drawing labeling trachea, lungs, and diaphragm to explain respiration mechanics.", deadline_ar: "منتهي - تم التسليم", deadline_en: "Closed - Submitted", status: "submitted", fileUrl: "handwritten_notebook.png" }
    ],

    // Interactive Quizzes with custom explanations scorecard!
    tests: [
        { id: "quiz_fractions", title_ar: "اختبار الكسور العشرية البسيطة والنسب", title_en: "Decimals and Ratio Mini-Test", questions_count: 3, duration_ar: "10 دقائق", duration_en: "10 minutes", solved: false }
    ],

    behavior: [
        { id: 1, date: "2026-05-24", teacher_ar: "أ. أحمد سلمان (الرياضيات)", teacher_en: "Mr. Ahmad Salman (Math)", comment_ar: "مشاركتك في درس اليوم كانت متميزة وتنم عن ذكاء وتفوق رياضي باهر وسرعة بديهة. شكراً لك يا مصطفى.", comment_en: "Your active participation in fractions topic was excellent. Proud of you Mustafa." }
    ],

    contacts: {
        student: [
            { id: "t_ahmed", name_ar: "الأستاذ أحمد سلمان (معلم الرياضيات)", name_en: "Teacher Ahmad Salman", role_ar: "الرياضيات والعلوم", role_en: "Math & Sciences", unread: true, last_msg_ar: "لا تنس حل واجب الرياضيات الليلة يا مصطفى.", last_msg_en: "Don't forget the math homework tonight Mustafa." },
            { id: "p_abu_bakr", name_ar: "الأستاذ أبو بكر الهاشمي (مدير المدرسة)", name_en: "Principal Abu Bakr", role_ar: "إدارة المدرسة", role_en: "School Admin", unread: false, last_msg_ar: "سيتم تكريمك في طابور الخميس القادم لتفوقك الدراسي.", last_msg_en: "You will be honored in next Thursday's morning ceremony." }
        ],
        teacher: [
            { id: "parent_mustafa", name_ar: "ولي أمر الطالب مصطفى علي (والد مصطفى)", name_en: "Ali Haydar (Mustafa's Parent)", role_ar: "ولي أمر", role_en: "Parent", unread: true, last_msg_ar: "السلام عليكم أستاذ، كيف هو سلوك مصطفى بالصف؟", last_msg_en: "Hello teacher, how is Mustafa's classroom behavior lately?" }
        ],
        principal: [
            { id: "t_ahmed", name_ar: "الأستاذ أحمد سلمان (معلم رياضيات)", name_en: "Mr. Ahmad Salman (Math)", role_ar: "معلم مادة", role_en: "Teacher", unread: false, last_msg_ar: "تم الانتهاء من رصد جميع درجات الرياضيات للصف الخامس.", last_msg_en: "All math grades for 5th grade have been logged." }
        ]
    },

    chat_histories: {
        t_ahmed: [
            { sender: "incoming", text_ar: "أهلاً بك يا مصطفى. كيف يمكنني مساعدتك في دراستك اليوم؟", text_en: "Hello Mustafa. How can I assist you with your studies today?", time: "09:30 AM" },
            { sender: "outgoing", text_ar: "أستاذ، هل موضوع الكسور العشرية داخل بالامتحان القادم؟", text_en: "Teacher, is the decimal fraction topic included in the next exam?", time: "10:15 AM" },
            { sender: "incoming", text_ar: "نعم، الكسور العشرية جزء أساسي من الامتحان. لا تنس حل واجب الرياضيات الليلة يا مصطفى.", text_en: "Yes, decimals are a core part of the exam. Don't forget your math homework tonight.", time: "10:20 AM" }
        ],
        parent_mustafa: [
            { sender: "incoming", text_ar: "السلام عليكم أستاذ أحمد، أردت الاستفسار عن تفوق مصطفى في مادة العلوم؟", text_en: "Hello Mr. Ahmad, I wanted to inquire about Mustafa's progress in Sciences?", time: "YESTERDAY" }
        ],
        p_abu_bakr: [
            { sender: "incoming", text_ar: "ولدي مصطفى، نبارك لك تفوقك الباهر في الفصل الدراسي الأول، ويسعدني إعلامك بأنه سيتم تكريمك في طابور الخميس القادم لتفوقك.", text_en: "Dear Mustafa, congratulations on your outstanding first semester grades. You will be honored in next Thursday's morning ceremony.", time: "2 DAYS AGO" }
        ]
    },

    leaveRequests: [
        { id: 1, teacher: "أ. أحمد سلمان", date: "الاثنين، 1 حزيران 2026", period: 1, reason: "موعد طبي عاجل في مستشفى ابن النفيس", status: "pending", className: "الخامس أ" }
    ],
    transfers: [
        { id: 1, studentName: "كرار جاسم محمد", studentId: "20261022", type: "class", from: "الخامس أ", to: "الخامس ب", reason: "تقريب مستويات الطلبة وتنسيق مجموعات العمل", status: "pending" }
    ]
};

// Virtual Classroom active variables
let activeLivePoll = null;
let currentFilterClassroom = "الخامس أ";
let timetableFilterMode = "student"; // 'student' or 'teacher'

document.addEventListener("DOMContentLoaded", () => {
    initApp();
    setupEventListeners();
    initWhiteboardEngine();
});

function initApp() {
    currentLang = 'ar'; // Strictly Arabic language only
    if(localStorage.getItem('madrasa_role')) currentRole = localStorage.getItem('madrasa_role');
    
    // Default to student if no role is saved yet, to initialize backgrounds
    const activeRole = currentRole || 'student';
    
    const langSelect = document.getElementById('lang-select');
    if (langSelect) langSelect.value = currentLang;
    
    const roleSelect = document.getElementById('role-select');
    if (roleSelect) roleSelect.value = activeRole;
    
    const gatewayLangSelect = document.getElementById('gateway-lang-select');
    if (gatewayLangSelect) gatewayLangSelect.value = currentLang;
    
    document.documentElement.lang = currentLang;
    document.documentElement.dir = (currentLang === 'ar') ? 'rtl' : 'ltr';
    
    // Check local storage for emergency online state
    if (localStorage.getItem('emergency_online') === 'true') {
        isOnlineEmergencyMode = true;
        document.getElementById('emergency-mode-toggle').checked = true;
        document.getElementById('emergency-alert-banner').classList.remove('hidden');
        document.getElementById('emergency-switch-status-label').textContent = currentLang === 'ar' ? "فعال (تعليم إلكتروني طارئ)" : "Active (100% Online)";
        document.getElementById('student-live-alert-card').classList.remove('hidden');
    }

    buildTeacherTimetableDb(); // Dynamic calculation of teacher's schedules!
    translateUI();
    
    // Initialize component dashboards in background
    applyRoleView(activeRole);
    
    // Force the gorgeous welcome login gateway overlay to be visible on fresh load/refresh
    const gateway = document.getElementById('login-gateway');
    if (gateway) {
        gateway.classList.remove('hidden');
    }
}

// Helper to compile separate teacher schedules based on student schedules
function buildTeacherTimetableDb() {
    db.masterTimetableDb.teacher = {};
    const teachersList = ["أ. أحمد سلمان", "أ. زينب الكناني", "أ. عمر الفاروق", "أ. مريم الياسري", "أ. خالد العبيدي", "أ. علي شاكر", "أ. كرار الرافدي"];
    
    teachersList.forEach(teacher => {
        db.masterTimetableDb.teacher[teacher] = [
            ["-", "-", "-", "-", "-", "-"],
            ["-", "-", "-", "-", "-", "-"],
            ["-", "-", "-", "-", "-", "-"],
            ["-", "-", "-", "-", "-", "-"],
            ["-", "-", "-", "-", "-", "-"],
            ["-", "-", "-", "-", "-", "-"]
        ];
    });

    for (let className in db.masterTimetableDb.student) {
        const studentGrid = db.masterTimetableDb.student[className];
        studentGrid.forEach((row, dayIdx) => {
            row.forEach((cell, periodIdx) => {
                if (cell !== "-") {
                    const subject = cell.split(' / ')[0];
                    const teacher = cell.split(' / ')[1];
                    if (teacher && db.masterTimetableDb.teacher[teacher]) {
                        db.masterTimetableDb.teacher[teacher][dayIdx][periodIdx] = `${subject} (${className})`;
                    }
                }
            });
        });
    }
}

// 4. TRANSLATION ENGINE
function translateUI() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    updatePlaceholders();
}

function updatePlaceholders() {
    const searchInputs = {
        'chat-contact-search': { ar: "ابحث عن اسم...", en: "Search contact..." },
        'chat-message-input': { ar: "اكتب رسالتك هنا...", en: "Type message..." },
        'teacher-student-search': { ar: "البحث عن طالب...", en: "Search student..." },
        'ann-title': { ar: "أدخل عنوان الإعلان...", en: "Notice title..." },
        'ann-content': { ar: "اكتب تفاصيل الإعلان هنا...", en: "Write notice details..." },
        'reader-quick-note': { ar: "اكتب ملاحظة دراسية سريعة...", en: "Add quick study note..." },
        'student-classroom-chat-input': { ar: "اكتب سؤالك أو مشاركتك...", en: "Ask a question..." }
    };

    for (let id in searchInputs) {
        const el = document.getElementById(id);
        if (el && searchInputs[id][currentLang]) {
            el.placeholder = searchInputs[id][currentLang];
        }
    }
}

// 5. ROLE VIEW & COMPONENT REDIRECTS
function applyRoleView(role) {
    currentRole = role;
    localStorage.setItem('madrasa_role', role);
    
    // Smooth gateway removal if logging in
    const gateway = document.getElementById('login-gateway');
    if (gateway && !gateway.classList.contains('hidden') && role) {
        gateway.classList.add('hidden');
    }

    const appContainer = document.querySelector('.app-container');
    appContainer.className = `app-container ${role}-mode`;

    // Show/hide menu sections
    document.getElementById('student-menu-group').classList.add('hidden');
    document.getElementById('teacher-menu-group').classList.add('hidden');
    document.getElementById('principal-menu-group').classList.add('hidden');
    
    document.getElementById(`${role}-menu-group`).classList.remove('hidden');

    const defaultTabs = { student: 'student-dashboard', teacher: 'teacher-dashboard', principal: 'principal-dashboard' };
    switchPanel(defaultTabs[role]);

    const sidebarProfileCard = document.getElementById('sidebar-student-card');
    const headerProfileCard = document.getElementById('header-user-card');
    const healthBadge = document.getElementById('health-trigger');

    document.getElementById('student-display-school').textContent = translations[currentLang].school_info_display;
    document.getElementById('student-display-dir').textContent = translations[currentLang].school_dir_display;
    document.getElementById('header-school-name-text').textContent = translations[currentLang].school_info_display;
    document.getElementById('header-school-code').textContent = translations[currentLang].school_code_display;

    // DYNAMIC HEADER DUST SWAPS
    const headerAvatar = document.getElementById('header-avatar-img');
    const headerUserName = document.getElementById('header-student-name');
    const headerUserDesignation = document.getElementById('header-student-class');

    if (role === 'student') {
        sidebarProfileCard.classList.remove('hidden');
        healthBadge.classList.remove('hidden');
        headerProfileCard.classList.remove('hidden');
        
        headerAvatar.src = "student_profile.png";
        headerUserName.textContent = db.student.name;
        headerUserDesignation.textContent = `الصف ${db.student.class}`;
        
        document.getElementById('student-display-name').textContent = db.student.name;
        document.getElementById('student-display-class').textContent = db.student.class;
        document.getElementById('student-display-id').textContent = db.student.id;
        
        renderStudentDashboard();
        renderStudentGrades();
        renderStudentAttendanceCalendar();
        renderStudentLibrary();
        renderStudentHomework();
    } else if (role === 'teacher') {
        sidebarProfileCard.classList.add('hidden');
        healthBadge.classList.add('hidden');
        headerProfileCard.classList.remove('hidden');
        
        headerAvatar.src = "teacher_profile.png";
        headerUserName.textContent = translations[currentLang].teacher_welcome.replace("مرحباً، الأستاذ ", "").replace("Welcome, Mr. ", "");
        headerUserDesignation.textContent = "معلم الرياضيات والعلوم";
        
        renderTeacherDashboard();
        renderTeacherGradesInput();
        renderTeacherAttendanceInput();
        renderTeacherBranchShelf();
        renderTeacherHomeworkGradingList();
    } else if (role === 'principal') {
        sidebarProfileCard.classList.add('hidden');
        healthBadge.classList.add('hidden');
        headerProfileCard.classList.remove('hidden');
        
        headerAvatar.src = "principal_profile.png";
        headerUserName.textContent = translations[currentLang].principal_welcome.replace("مرحباً، الأستاذ ", "").replace("Welcome, Mr. ", "");
        headerUserDesignation.textContent = translations[currentLang].principal_sub;
        renderPrincipalDashboard();
        renderPrincipalTimetableGrid(); 
        renderPrincipalAnnouncements();
        renderPrincipalLeavesTable();
        renderPrincipalClassroomDirectory();
        renderPrincipalStudentTransfers();
    }

    renderChatHub();
}

function switchPanel(panelId) {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-tab') === panelId) {
            item.classList.add('active');
        }
    });

    const panels = document.querySelectorAll('.panel-section');
    panels.forEach(p => p.classList.remove('active'));

    const targetPanel = document.getElementById(panelId);
    if (targetPanel) {
        targetPanel.classList.add('active');
    }

    const titleKey = `page_title_${panelId.replace('-', '_')}`;
    const headerTitle = document.getElementById('page-title');
    if (headerTitle) {
        if (translations[currentLang][titleKey]) {
            headerTitle.textContent = translations[currentLang][titleKey];
        } else {
            headerTitle.textContent = translations[currentLang].menu_dashboard_simple;
        }
    }
}

// 6. STUDENT PORTAL DATA RENDERING
function renderStudentDashboard() {
    document.getElementById('dashboard-attendance-rate').textContent = db.student.attendanceRate;
    document.getElementById('dashboard-absences-count').textContent = (currentLang === 'ar') ? db.student.absencesText : "Absent only 2 days";
    document.getElementById('dashboard-grade-avg').textContent = db.student.gradeAvg;
    document.getElementById('dashboard-books-count').textContent = (currentLang === 'ar') ? db.student.booksCount : "8 Books Read";
    
    const daysName = { ar: "الاثنين", en: "Monday" };
    document.getElementById('today-day-name').textContent = daysName[currentLang];

    // Load active timetable schedule from published Principal Matrix!
    const timetableContainer = document.getElementById('dashboard-timetable');
    timetableContainer.innerHTML = '';
    
    const classSchedule = db.masterTimetableDb.student["الخامس أ"] || [];
    const weekdaysNames = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
    
    // Choose Monday (Index 2 in K-12 Iraq weekdays)
    const mondaySlots = classSchedule[2] || [];
    const periodTimes = ["08:00 - 08:45", "08:50 - 09:35", "09:40 - 10:25", "10:30 - 11:15", "11:20 - 12:05", "12:10 - 12:55"];

    mondaySlots.forEach((slot, idx) => {
        if (slot !== "-") {
            const subject = slot.split(' / ')[0];
            const teacher = slot.split(' / ')[1] || "معلم المادة";
            const periodNum = idx + 1;
            const periodTime = periodTimes[idx];
            
            const isFirst = (idx === 0 && !isOnlineEmergencyMode) ? 'active' : '';
            const statusLabel = (idx === 0 && !isOnlineEmergencyMode) ? (currentLang === 'ar' ? "(الحصة الحالية)" : "(Current Lesson)") : '';

            timetableContainer.innerHTML += `
                <div class="timetable-row ${isFirst}">
                    <div class="period-num">${periodNum}</div>
                    <div class="subject-details">
                        <h4 class="subject-name">${subject} <span class="text-emerald font-bold">${statusLabel}</span></h4>
                        <p class="subject-meta">${teacher} | ${periodTime}</p>
                    </div>
                    <div class="period-time text-emerald">${periodTime.split(' ')[0]}</div>
                </div>
            `;
        }
    });

    // Upcoming Exams
    const examsContainer = document.getElementById('dashboard-exams');
    if (examsContainer) {
        examsContainer.innerHTML = '';
        db.exams.forEach(ex => {
            const name = currentLang === 'ar' ? ex.subject_ar : ex.subject_en;
            const date = currentLang === 'ar' ? ex.date_ar : ex.date_en;
            const daysLeft = currentLang === 'ar' ? ex.days_left_ar : ex.days_left_en;
            const syllabus = currentLang === 'ar' ? ex.syllabus_ar : ex.syllabus_en;

            examsContainer.innerHTML += `
                <div class="exam-row" style="flex-direction:column; align-items:flex-start; gap:6px;">
                    <div class="justify-between" style="width:100%;">
                        <h4 class="exam-name">${name}</h4>
                        <span class="countdown-box">${daysLeft}</span>
                    </div>
                    <p class="exam-date">${date}</p>
                    <p class="text-slate" style="font-size:0.7rem; line-height:1.4;">📖 <span class="font-bold">مواضيع الامتحان:</span> ${syllabus}</p>
                </div>
            `;
        });
    }

    // School Notices
    const annContainer = document.getElementById('dashboard-announcements');
    annContainer.innerHTML = '';
    db.announcements.forEach(ann => {
        const title = currentLang === 'ar' ? ann.title_ar : ann.title_en;
        const body = currentLang === 'ar' ? ann.body_ar : ann.body_en;
        
        annContainer.innerHTML += `
            <div class="ann-item ${ann.type}">
                <div class="ann-header">
                    <span class="ann-badge ${ann.type}">${ann.type.toUpperCase()}</span>
                    <span class="ann-date">${ann.date}</span>
                </div>
                <h4 class="ann-title">${title}</h4>
                <p class="ann-body">${body}</p>
            </div>
        `;
    });
}

function renderStudentGrades() {
    const tbody = document.querySelector('#student-grades-table tbody');
    tbody.innerHTML = '';

    db.grades.forEach(row => {
        const subName = currentLang === 'ar' ? row.subject_ar : row.subject_en;
        const finalVal = row.final;
        
        let badgeClass = 'high';
        if (finalVal < 8.0) badgeClass = 'mid';
        if (finalVal < 6.0) badgeClass = 'low';

        tbody.innerHTML += `
            <tr>
                <td class="font-bold" style="color:var(--primary);">${subName}</td>
                <td><span class="font-bold">${row.exam1}</span> / 10</td>
                <td><span class="font-bold">${row.exam2}</span> / 10</td>
                <td><span class="font-bold">${row.activity}</span> / 10</td>
                <td><span class="font-bold">${row.homework}</span> / 10</td>
                <td>
                    <span class="grade-badge-10 ${badgeClass}">${finalVal} / 10</span>
                </td>
                <td>
                    <span class="status-tag passed">${currentLang === 'ar' ? 'ناجح' : 'Passed'}</span>
                </td>
            </tr>
        `;
    });

    // Render Appreciation Certificates Cards
    const certsContainer = document.getElementById('dashboard-certificates');
    certsContainer.innerHTML = '';
    db.certificates.forEach(c => {
        const title = currentLang === 'ar' ? c.title_ar : c.title_en;
        const reason = currentLang === 'ar' ? c.reason_ar : c.reason_en;

        certsContainer.innerHTML += `
            <div class="card bg-gold-light" style="border: 1px solid var(--warning); padding:16px; margin-bottom:14px;">
                <h4 class="font-bold text-gold" style="font-size:0.85rem;">🏆 ${title}</h4>
                <p class="text-slate" style="font-size:0.7rem; line-height:1.5; margin:6px 0;">${reason}</p>
                <button class="btn btn-gold btn-full btn-sm" onclick="openCertificateModal(${c.id})" style="background-color:var(--warning); color:white;">عرض وتكبير الشهادة</button>
            </div>
        `;
    });
}

function renderStudentAttendanceCalendar() {
    const daysGrid = document.getElementById('calendar-days-grid');
    daysGrid.innerHTML = '';

    // May 2026 Calendar generation (Starts on Friday, 31 days)
    // Days representation: 0 present, 1 late, 2 absent, 3 excused.
    const monthData = [
        { d: 1, type: "excused", label_ar: "إجازة", label_en: "Excused" }, // Fri
        { d: 2, type: "excused", label_ar: "عطلة", label_en: "Weekend" }, // Sat
        { d: 3, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 4, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 5, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 6, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 7, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 8, type: "excused", label_ar: "عطلة", label_en: "Weekend" },
        { d: 9, type: "excused", label_ar: "عطلة", label_en: "Weekend" },
        { d: 10, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 11, type: "late", label_ar: "متأخر", label_en: "Late" },
        { d: 12, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 13, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 14, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 15, type: "excused", label_ar: "عطلة", label_en: "Weekend" },
        { d: 16, type: "excused", label_ar: "عطلة", label_en: "Weekend" },
        { d: 17, type: "absent", label_ar: "غائب", label_en: "Absent" },
        { d: 18, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 19, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 20, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 21, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 22, type: "excused", label_ar: "عطلة", label_en: "Weekend" },
        { d: 23, type: "excused", label_ar: "عطلة", label_en: "Weekend" },
        { d: 24, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 25, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 26, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 27, type: "present", label_ar: "حاضر", label_en: "Present" },
        { d: 28, type: "late", label_ar: "متأخر", label_en: "Late" },
        { d: 29, type: "excused", label_ar: "عطلة", label_en: "Weekend" },
        { d: 30, type: "excused", label_ar: "عطلة", label_en: "Weekend" },
        { d: 31, type: "present", label_ar: "حاضر", label_en: "Present" }
    ];

    // Padding for starting Friday (6 blank cells in RTL calendar Sat-Fri structure)
    for (let i = 0; i < 6; i++) {
        daysGrid.innerHTML += `<div class="calendar-day prev-month"><span class="day-num">-</span></div>`;
    }

    monthData.forEach(day => {
        const statusLabel = currentLang === 'ar' ? day.label_ar : day.label_en;
        daysGrid.innerHTML += `
            <div class="calendar-day ${day.type}">
                <span class="day-num">${day.d}</span>
                <span class="day-status-label">${statusLabel}</span>
            </div>
        `;
    });

    // Render Behavior remarks comments
    const behaviorList = document.getElementById('behavior-remarks-list');
    behaviorList.innerHTML = '';
    db.behavior.forEach(b => {
        const comment = currentLang === 'ar' ? b.comment_ar : b.comment_en;
        const teacher = currentLang === 'ar' ? b.teacher_ar : b.teacher_en;
        behaviorList.innerHTML += `
            <div class="remark-card">
                <div class="remark-header">
                    <span>${teacher}</span>
                    <span>${b.date}</span>
                </div>
                <p class="remark-content">" ${comment} "</p>
            </div>
        `;
    });
}

function renderStudentLibrary() {
    // 1. Render Curriculum Textbooks
    const textbooksGrid = document.getElementById('textbooks-grid');
    textbooksGrid.innerHTML = '';
    db.books.textbooks.forEach(b => {
        const title = currentLang === 'ar' ? b.title_ar : b.title_en;
        const author = currentLang === 'ar' ? b.author_ar : b.author_en;
        const pdfBadgeHtml = b.isPdf ? `<span class="badge badge-navy" style="background-color:var(--danger); margin-bottom:6px;">كتاب منوع PDF</span>` : '';

        textbooksGrid.innerHTML += `
            <div class="book-card" data-category="${b.cat}">
                <div class="book-cover-wrapper">
                    <div class="book-cover-mock" style="background-color:var(--primary);">
                        <h4 class="book-cover-title" style="font-size:0.75rem;">${title.split(' - ')[0]}</h4>
                        <span class="book-cover-sub">${b.isPdf ? 'PDF E-Book' : 'Curriculum'}</span>
                    </div>
                </div>
                <div class="book-info">
                    ${pdfBadgeHtml}
                    <h3 class="book-title" style="font-size:0.8rem; height:40px; overflow:hidden;">${title}</h3>
                    <span class="book-grade" style="font-size:0.7rem;">${author}</span>
                    <div class="book-progress-box">
                        <div class="progress-details">
                            <span>${b.progress}% مكتمل</span>
                            <span>${b.curr_page} / ${b.pages}</span>
                        </div>
                        <div class="progress-bar-track">
                            <div class="progress-bar-fill" style="width: ${b.progress}%"></div>
                        </div>
                        <button class="btn btn-navy btn-full btn-sm" onclick="openBookReader('${b.id}', 'textbook')">${translations[currentLang].btn_read}</button>
                    </div>
                </div>
            </div>
        `;
    });

    // 2. Render Reading Books
    const readingGrid = document.getElementById('reading-books-grid');
    readingGrid.innerHTML = '';
    db.books.reading.forEach(b => {
        const title = currentLang === 'ar' ? b.title_ar : b.title_en;
        const author = currentLang === 'ar' ? b.author_ar : b.author_en;

        readingGrid.innerHTML += `
            <div class="book-card" data-category="${b.cat}">
                <div class="book-cover-wrapper">
                    <div class="book-cover-mock" style="background-color:var(--warning);">
                        <h4 class="book-cover-title" style="font-size:0.75rem;">${title.split(' - ')[0]}</h4>
                        <span class="book-cover-sub">مطالعة حرة</span>
                    </div>
                </div>
                <div class="book-info">
                    <h3 class="book-title" style="font-size:0.8rem; height:40px; overflow:hidden;">${title}</h3>
                    <span class="book-grade" style="font-size:0.7rem;">${author}</span>
                    <div class="book-progress-box">
                        <div class="progress-details">
                            <span>${b.progress}% مكتمل</span>
                            <span>${b.curr_page} / ${b.pages}</span>
                        </div>
                        <div class="progress-bar-track">
                            <div class="progress-bar-fill" style="width: ${b.progress}%"></div>
                        </div>
                        <button class="btn btn-gold btn-full btn-sm" onclick="openBookReader('${b.id}', 'reading')" style="background-color:var(--warning); color:white;">اقرأ الآن</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function renderStudentHomework() {
    const homeworkContainer = document.getElementById('homework-list');
    homeworkContainer.innerHTML = '';

    db.homeworks.forEach(hw => {
        const title = currentLang === 'ar' ? hw.title_ar : hw.title_en;
        const desc = currentLang === 'ar' ? hw.desc_ar : hw.desc_en;
        const deadline = currentLang === 'ar' ? hw.deadline_ar : hw.deadline_en;
        
        let statusText = 'قيد الانتظار';
        if (hw.status === 'submitted') statusText = 'تم التسليم';
        if (hw.status === 'graded') statusText = 'تم التصحيح والتقييم';
        
        if (currentLang === 'en') {
            if (hw.status === 'pending') statusText = 'Pending';
            if (hw.status === 'submitted') statusText = 'Submitted';
            if (hw.status === 'graded') statusText = 'Graded';
        }

        let feedbackHtml = '';
        if (hw.status === 'graded') {
            const feedText = currentLang === 'ar' ? hw.feedback_ar : hw.feedback_en;
            const score = hw.score;
            feedbackHtml = `
                <div class="margin-top-sm padding-top-sm border-top" style="font-size:0.75rem; color:var(--success); font-weight:700;">
                    📝 تصحيح المعلم: ${feedText} | الدرجة: <span class="badge badge-emerald">${score} / 10</span>
                </div>
            `;
        }

        const submitBtnHtml = hw.status === 'pending'
            ? `<button class="btn btn-navy btn-sm" onclick="simulateHomeworkSubmit(${hw.id})">${currentLang === 'ar' ? 'تسليم الواجب المنزلي' : 'Submit Homework'}</button>`
            : '';

        homeworkContainer.innerHTML += `
            <div class="hw-card" style="width:100%;">
                <div class="hw-details">
                    <div class="flex-align-center margin-bottom-sm">
                        <span class="hw-status-badge ${hw.status}">${statusText}</span>
                        <h4 class="hw-title" style="margin-right:12px; margin-left:12px;">${title}</h4>
                    </div>
                    <p class="hw-desc">${desc}</p>
                    <div class="hw-meta text-slate">
                        <span>📅 التسليم النهائي: ${deadline}</span>
                    </div>
                    ${feedbackHtml}
                </div>
                ${submitBtnHtml}
            </div>
        `;
    });

    // TIMED TEST CENTER INDEX
    const testsContainer = document.getElementById('tests-list');
    testsContainer.innerHTML = '';

    db.tests.forEach(test => {
        const title = currentLang === 'ar' ? test.title_ar : test.title_en;
        const solvedBadge = test.solved
            ? `<span class="badge badge-emerald">${currentLang === 'ar' ? 'مكتمل' : 'Completed'}</span>`
            : `<span class="badge badge-gold">${currentLang === 'ar' ? 'متاح' : 'Available'}</span>`;
        
        const solveButtonHtml = !test.solved
            ? `<button class="btn btn-emerald btn-sm" onclick="openQuizSolver('${test.id}')">${translations[currentLang].btn_solve}</button>`
            : `<button class="btn btn-navy btn-sm" onclick="showQuizExplanationScorecard('${test.id}')">التقرير والتقييم الفوري</button>`;

        testsContainer.innerHTML += `
            <div class="test-item" style="width:100%;">
                <div class="test-info">
                    <div class="flex-align-center" style="gap:8px; margin-bottom:4px;">
                        ${solvedBadge}
                        <h4 style="font-size:0.8rem;">${title}</h4>
                    </div>
                    <span class="text-slate" style="font-size:0.65rem;">${test.questions_count} أسئلة | ⏱️ ${test.duration_ar}</span>
                </div>
                ${solveButtonHtml}
            </div>
        `;
    });
}

// 7. TEACHER PORTAL DATA RENDERING
function renderTeacherDashboard() {
    const tableBody = document.querySelector('#teacher-students-table tbody');
    tableBody.innerHTML = '';

    const students = [
        { name: "مصطفى علي حيدر", id: "20261048", attendance: "96%", avg: "9.1 / 10" },
        { name: "كرار جاسم محمد", id: "20261022", attendance: "92%", avg: "8.5 / 10" },
        { name: "حسين علي مهدي", id: "20261012", attendance: "88%", avg: "7.2 / 10" },
        { name: "يوسف مقتدى عباس", id: "20261099", attendance: "100%", avg: "9.8 / 10" },
        { name: "أحمد حسن كاظم", id: "20261004", attendance: "94%", avg: "8.1 / 10" },
        { name: "حيدر جعفر صادق", id: "20261016", attendance: "90%", avg: "8.7 / 10" }
    ];

    students.forEach(st => {
        tableBody.innerHTML += `
            <tr>
                <td class="font-bold">${st.name}</td>
                <td>${st.id}</td>
                <td><span class="text-emerald font-bold">${st.attendance}</span></td>
                <td><span class="badge badge-navy">${st.avg}</span></td>
                <td>
                    <button class="btn btn-navy btn-sm" onclick="teacherActionSelectStudent('${st.name}', '${st.id}')">رصد درجة</button>
                </td>
            </tr>
        `;
    });
}

function renderTeacherGradesInput() {
    const tableBody = document.querySelector('#teacher-grade-input-table tbody');
    tableBody.innerHTML = '';

    const gradesData = [
        { name: "مصطفى علي حيدر", id: "20261048", current: 9.0 },
        { name: "كرار جاسم محمد", id: "20261022", current: 8.0 },
        { name: "حسين علي مهدي", id: "20261012", current: 7.0 },
        { name: "يوسف مقتدى عباس", id: "20261099", current: 9.5 }
    ];

    gradesData.forEach(st => {
        tableBody.innerHTML += `
            <tr>
                <td class="font-bold">${st.name}</td>
                <td>${st.id}</td>
                <td><span class="font-bold">${st.current}</span> / 10</td>
                <td>
                    <input type="number" step="0.5" min="0" max="10" class="form-control input-sm inline-select" style="width:90px;" value="${st.current}" id="input-grade-${st.id}">
                </td>
                <td>
                    <input type="text" class="form-control input-sm" placeholder="سلوك متميز اليوم..." id="input-note-${st.id}">
                </td>
            </tr>
        `;
    });
}

function renderTeacherAttendanceInput() {
    const tableBody = document.querySelector('#teacher-attendance-input-table tbody');
    tableBody.innerHTML = '';

    const students = [
        { name: "مصطفى علي حيدر", id: "20261048", status: "present" },
        { name: "كرار جاسم محمد", id: "20261022", status: "present" },
        { name: "حسين علي مهدي", id: "20261012", status: "late" },
        { name: "يوسف مقتدى عباس", id: "20261099", status: "absent" }
    ];

    students.forEach(st => {
        const labelPresent = translations[currentLang].legend_present;
        const labelAbsent = translations[currentLang].legend_absent;
        const labelLate = translations[currentLang].legend_late;

        tableBody.innerHTML += `
            <tr>
                <td class="font-bold">${st.name}</td>
                <td>
                    <div class="attendance-toggle-group" id="attendance-toggle-${st.id}">
                        <button class="attendance-toggle-btn present ${st.status === 'present' ? 'active' : ''}" onclick="toggleAttendanceState('${st.id}', 'present')">${labelPresent}</button>
                        <button class="attendance-toggle-btn absent ${st.status === 'absent' ? 'active' : ''}" onclick="toggleAttendanceState('${st.id}', 'absent')">${labelAbsent}</button>
                        <button class="attendance-toggle-btn late ${st.status === 'late' ? 'active' : ''}" onclick="toggleAttendanceState('${st.id}', 'late')">${labelLate}</button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// Math and Science specific textbooks across Grades 1 to 6!
function renderTeacherBranchShelf() {
    const branchGrid = document.getElementById('teacher-branch-books-grid');
    branchGrid.innerHTML = '';

    const branchBooks = [
        { id: "grade2_math_pdf", title_ar: "الرياضيات - الثاني الابتدائي (كتاب المنهج)", title_en: "Grade 2 Mathematics Textbook", progress: 100, pages: 128, isPdf: true, author: "منهج PDF المتصل للتدريس" },
        { id: "grade1_math", title_ar: "الرياضيات - الأول الابتدائي", title_en: "Grade 1 Mathematics Textbook", progress: 100, pages: 110, isPdf: false, author: "وزارة التربية العراقية" },
        { id: "grade3_math", title_ar: "الرياضيات - الثالث الابتدائي", title_en: "Grade 3 Mathematics Textbook", progress: 100, pages: 140, isPdf: false, author: "وزارة التربية العراقية" },
        { id: "grade4_math", title_ar: "الرياضيات - الرابع الابتدائي", title_en: "Grade 4 Mathematics Textbook", progress: 100, pages: 160, isPdf: false, author: "وزارة التربية العراقية" },
        { id: "grade5_math", title_ar: "الرياضيات - الخامس الابتدائي", title_en: "Grade 5 Mathematics Textbook", progress: 100, pages: 180, isPdf: false, author: "وزارة التربية العراقية" },
        { id: "grade5_science", title_ar: "العلوم العامة - الخامس الابتدائي", title_en: "Grade 5 Sciences Textbook", progress: 100, pages: 148, isPdf: false, author: "وزارة التربية العراقية" },
        { id: "guide_math5", title_ar: "دليل معلم الرياضيات - الخامس الابتدائي", title_en: "Teacher's Guide Grade 5 Math", progress: 100, pages: 90, isPdf: false, author: "دليل المعلم الإرشادي" }
    ];

    branchBooks.forEach(b => {
        const title = currentLang === 'ar' ? b.title_ar : b.title_en;
        const coverBg = b.isPdf ? 'var(--danger)' : 'var(--primary)';
        const pdfBadgeHtml = b.isPdf ? `<span class="badge badge-navy" style="background-color:var(--danger); margin-bottom:6px;">كتاب منوع PDF</span>` : '';

        branchGrid.innerHTML += `
            <div class="book-card">
                <div class="book-cover-wrapper">
                    <div class="book-cover-mock" style="background-color:${coverBg};">
                        <h4 class="book-cover-title" style="font-size:0.75rem;">${title.split(' - ')[0]}</h4>
                        <span class="book-cover-sub">${b.isPdf ? 'PDF E-Book' : 'Teacher Copy'}</span>
                    </div>
                </div>
                <div class="book-info">
                    ${pdfBadgeHtml}
                    <h3 class="book-title" style="font-size:0.8rem; height:40px; overflow:hidden;">${title}</h3>
                    <span class="book-grade" style="font-size:0.7rem;">${b.author}</span>
                    <div class="book-progress-box">
                        <button class="btn btn-navy btn-full btn-sm" onclick="openBookReader('${b.id}', 'textbook')">فتح ومراجعة المنهج</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function renderTeacherHomeworkGradingList() {
    const tableBody = document.querySelector('#teacher-homework-grading-table tbody');
    tableBody.innerHTML = '';

    const list = db.homeworks.filter(h => h.status === 'submitted');
    
    if (list.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" class="text-center text-slate">لا توجد تسليمات معلقة واجبات حالياً.</td></tr>`;
        return;
    }

    list.forEach(hw => {
        const title = currentLang === 'ar' ? hw.title_ar : hw.title_en;
        tableBody.innerHTML += `
            <tr>
                <td class="font-bold">مصطفى علي حيدر</td>
                <td>${title}</td>
                <td><span class="badge badge-gold">انتظار المراجعة</span></td>
                <td>-- / 10</td>
                <td>
                    <button class="btn btn-emerald btn-sm" onclick="openHomeworkGradingModal(${hw.id})">تصحيح وتقييم</button>
                </td>
            </tr>
        `;
    });
}

// 8. PRINCIPAL PORTAL DATA RENDERING
function renderPrincipalDashboard() {
    const logsContainer = document.getElementById('admin-activity-logs');
    logsContainer.innerHTML = '';

    const logs = [
        { text_ar: "تم تحديث جدول الامتحانات النهائية للفصل الدراسي الثاني وإرسال تعميم للطلبة.", text_en: "Updated final exam schedules for 2nd semester and broadcasted bulletin to students.", time: "10:15 AM" },
        { text_ar: "اعتمد المعلم أحمد سلمان درجات الرياضيات الشهرية لجميع فصول الصف الخامس.", text_en: "Teacher Ahmad Salman approved monthly mathematics marks for all grade 5 classes.", time: "09:40 AM" },
        { text_ar: "توزيع الحصص الذكي المولد تلقائياً قيد التشغيل لصف الخامس أ.", text_en: "Intelligent auto timetable generator triggered for Grade 5-A class.", time: "08:12 AM" }
    ];

    logs.forEach(log => {
        const text = currentLang === 'ar' ? log.text_ar : log.text_en;
        logsContainer.innerHTML += `
            <div class="log-row">
                <span class="log-dot-indicator"></span>
                <span class="log-text">${text}</span>
                <span class="log-time text-slate">${log.time}</span>
            </div>
        `;
    });
}

function setTimetableFilterMode(mode) {
    timetableFilterMode = mode;
    document.getElementById('btn-view-students-program').classList.remove('active');
    document.getElementById('btn-view-teachers-program').classList.remove('active');

    if (mode === 'student') {
        document.getElementById('btn-view-students-program').classList.add('active');
        document.getElementById('students-program-dropdown-box').classList.remove('hidden');
        document.getElementById('teachers-program-dropdown-box').classList.add('hidden');
    } else {
        document.getElementById('btn-view-teachers-program').classList.add('active');
        document.getElementById('students-program-dropdown-box').classList.add('hidden');
        document.getElementById('teachers-program-dropdown-box').classList.remove('hidden');
    }

    renderPrincipalTimetableGrid();
}

function changeFilterTimetableGrid() {
    renderPrincipalTimetableGrid();
}

function renderPrincipalTimetableGrid() {
    const tableBody = document.querySelector('#principal-timetable-grid tbody');
    tableBody.innerHTML = '';

    const weekdays = [
        { name_ar: "السبت", name_en: "Saturday" },
        { name_ar: "الأحد", name_en: "Sunday" },
        { name_ar: "الاثنين", name_en: "Monday" },
        { name_ar: "الثلاثاء", name_en: "Tuesday" },
        { name_ar: "الأربعاء", name_en: "Wednesday" },
        { name_ar: "الخميس", name_en: "Thursday" }
    ];

    let activeGridSource = [];
    if (timetableFilterMode === 'student') {
        const targetClass = document.getElementById('select-student-class-grid').value;
        activeGridSource = db.masterTimetableDb.student[targetClass] || [];
    } else {
        const targetTeacher = document.getElementById('select-teacher-name-grid').value;
        activeGridSource = db.masterTimetableDb.teacher[targetTeacher] || [];
    }

    weekdays.forEach((day, rIdx) => {
        const dayLabel = currentLang === 'ar' ? day.name_ar : day.name_en;
        let colsHtml = '';

        for (let cIdx = 0; cIdx < 6; cIdx++) {
            const cellVal = (activeGridSource[rIdx] && activeGridSource[rIdx][cIdx]) ? activeGridSource[rIdx][cIdx] : "-";
            
            if (cellVal === "-") {
                colsHtml += `<td id="cell-${rIdx}-${cIdx}" onclick="openTimetableEditorModal(${rIdx}, ${cIdx})"><span class="text-slate">-</span></td>`;
            } else {
                const subject = cellVal.split(' / ')[0].split(' (')[0];
                const meta = cellVal.includes(' / ') ? cellVal.split(' / ')[1] : (cellVal.includes(' (') ? cellVal.split(' (')[1].replace(')', '') : '');
                
                colsHtml += `
                    <td id="cell-${rIdx}-${cIdx}" class="generated" onclick="openTimetableEditorModal(${rIdx}, ${cIdx})">
                        <div class="timetable-cell-content">
                            <span class="timetable-cell-subject">${subject}</span>
                            <span class="timetable-cell-teacher" style="font-size:0.65rem; color:var(--slate-600);">${meta}</span>
                        </div>
                    </td>
                `;
            }
        }

        tableBody.innerHTML += `
            <tr>
                <td class="font-bold bg-slate-50">${dayLabel}</td>
                ${colsHtml}
            </tr>
        `;
    });
}

// AI Timetable Generator Bot - Distributes Classroom and Teacher schedules separately!
function runAutomaticTimetableScheduler() {
    const progressBox = document.getElementById('scheduler-progress-box');
    const fill = document.getElementById('scheduler-progress-fill');
    const pct = document.getElementById('scheduler-progress-pct');
    const statusText = document.getElementById('scheduler-progress-status');
    const triggerBtn = document.getElementById('trigger-auto-schedule');

    triggerBtn.disabled = true;
    progressBox.classList.remove('hidden');

    let progress = 0;
    const stages = {
        10: "تحليل الكادر التدريسي النشط وتخصيص حصص المواد...",
        30: "فصل الجداول وتنسيق جدول الطلاب مع جدول حضور المعلمين لمنع التعارض...",
        60: "توليد بوت التوزيع لحصص الصفوف (الخامس أ، الخامس ب، السادس أ)...",
        85: "رصد وتعديل الحصص الفارغة وتأمين الحصة السادسة التكميلية...",
        100: "اكتمل روبوت الجدولة والتوزيع التلقائي للمدرسة بنجاح بنسبة ١٠٠٪!"
    };

    const interval = setInterval(() => {
        progress += 10;
        if (progress > 100) progress = 100;

        fill.style.width = `${progress}%`;
        pct.textContent = `${progress}%`;

        for (let threshold in stages) {
            if (progress >= parseInt(threshold)) {
                statusText.textContent = stages[threshold];
            }
        }

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                // Reroute default program schedules and rebuild teacher matrices!
                buildTeacherTimetableDb();
                renderPrincipalTimetableGrid();
                
                progressBox.classList.add('hidden');
                triggerBtn.disabled = false;
                
                showToast("تم جدولة وتوليد برنامج الحصص الدراسي للمدرسة بنجاح!");
            }, 800);
        }
    }, 250);
}

function renderPrincipalAnnouncements() {
    const adminList = document.getElementById('announcements-admin-list');
    adminList.innerHTML = '';

    db.announcements.forEach(ann => {
        const title = currentLang === 'ar' ? ann.title_ar : ann.title_en;
        adminList.innerHTML += `
            <div class="admin-ann-row" id="admin-ann-${ann.id}">
                <div class="admin-ann-meta">
                    <h4>${title}</h4>
                    <span class="text-slate">${ann.date} | ${ann.type}</span>
                </div>
                <button class="btn btn-sm btn-navy" style="background-color:var(--danger);" onclick="deleteAnnouncement(${ann.id})">حذف</button>
            </div>
        `;
    });
}

// 9. MESSAGING & DIRECT CHATS
function renderChatHub() {
    const contactsContainer = document.getElementById('chat-contacts-list');
    contactsContainer.innerHTML = '';

    const list = db.contacts[currentRole] || [];
    
    list.forEach((c, idx) => {
        const name = currentLang === 'ar' ? c.name_ar : c.name_en;
        const roleText = currentLang === 'ar' ? c.role_ar : c.role_en;
        const lastMsg = currentLang === 'ar' ? c.last_msg_ar : c.last_msg_en;
        const activeClass = idx === 0 ? 'active' : '';
        const unreadDot = c.unread ? '<span class="contact-unread"></span>' : '';

        contactsContainer.innerHTML += `
            <div class="contact-row ${activeClass}" id="contact-row-${c.id}" onclick="selectChatContact('${c.id}')">
                <div class="contact-avatar-wrapper">
                    <div class="logo-icon" style="width:100%; height:100%; font-size:0.9rem; border-radius:50%;">${c.name_ar.charAt(0)}</div>
                </div>
                <div class="contact-info">
                    <div class="justify-between">
                        <span class="contact-name">${name}</span>
                        ${unreadDot}
                    </div>
                    <p class="contact-role" style="font-size:0.65rem; color:var(--primary); font-weight:700;">${roleText}</p>
                    <p class="contact-role" style="text-overflow:ellipsis; white-space:nowrap; overflow:hidden; width:130px;" id="contact-last-${c.id}">${lastMsg}</p>
                </div>
            </div>
        `;
    });

    if (list.length > 0) {
        selectChatContact(list[0].id);
    }
}

function selectChatContact(contactId) {
    const rows = document.querySelectorAll('.contact-row');
    rows.forEach(r => r.classList.remove('active'));
    
    const activeRow = document.getElementById(`contact-row-${contactId}`);
    if (activeRow) activeRow.classList.add('active');

    const list = db.contacts[currentRole] || [];
    const targetContact = list.find(c => c.id === contactId);
    if (targetContact) {
        targetContact.unread = false;
        const unreadDot = activeRow.querySelector('.contact-unread');
        if (unreadDot) unreadDot.remove();
        
        const totalUnreads = list.filter(c => c.unread).length;
        const badge = document.getElementById('message-badge');
        if (totalUnreads > 0) {
            badge.classList.remove('hidden');
            badge.textContent = totalUnreads;
        } else {
            badge.classList.add('hidden');
        }
    }

    const chatHeader = document.getElementById('chat-active-header');
    if (targetContact) {
        const name = currentLang === 'ar' ? targetContact.name_ar : targetContact.name_en;
        const role = currentLang === 'ar' ? targetContact.role_ar : targetContact.role_en;
        chatHeader.innerHTML = `
            <div class="logo-icon" style="width:38px; height:38px; font-size:0.85rem; border-radius:50%;">${targetContact.name_ar.charAt(0)}</div>
            <div class="user-meta">
                <span class="user-name">${name}</span>
                <span class="user-role text-primary font-bold">${role}</span>
            </div>
        `;
    }

    renderChatMessages(contactId);
}

function renderChatMessages(contactId) {
    const msgContainer = document.getElementById('chat-messages-container');
    msgContainer.innerHTML = '';

    const history = db.chat_histories[contactId] || [];

    history.forEach(m => {
        const text = currentLang === 'ar' ? m.text_ar : m.text_en;
        msgContainer.innerHTML += `
            <div class="message-bubble ${m.sender}">
                <p>${text}</p>
                <div class="message-time">${m.time}</div>
            </div>
        `;
    });

    msgContainer.scrollTop = msgContainer.scrollHeight;
}

function sendChatMessage() {
    const input = document.getElementById('chat-message-input');
    const text = input.value.trim();
    if (!text) return;

    const activeContactRow = document.querySelector('.contact-row.active');
    if (!activeContactRow) return;
    const contactId = activeContactRow.id.replace('contact-row-', '');

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (!db.chat_histories[contactId]) db.chat_histories[contactId] = [];
    
    db.chat_histories[contactId].push({
        sender: "outgoing",
        text_ar: text,
        text_en: text,
        time: timeStr
    });

    const lastMsgEl = document.getElementById(`contact-last-${contactId}`);
    if (lastMsgEl) lastMsgEl.textContent = text;

    renderChatMessages(contactId);
    input.value = '';

    showToast("جاري إرسال رسالتك...");
    
    setTimeout(() => {
        const replies = {
            t_ahmed: {
                ar: "حسناً، بارك الله فيك يا بني. سأقوم بمراجعة هذا الموضوع معك في بداية حصة الغد.",
                en: "Excellent work, son. I will review this topic with you at the start of tomorrow's class."
            },
            parent_mustafa: {
                ar: "أشكرك يا أستاذي الكريم على كلماتك الطيبة، ونحن نتابع معه بالبيت أولاً بأول.",
                en: "Thank you for these kind words teacher. We are constantly monitoring his studies at home."
            },
            p_abu_bakr: {
                ar: "وفقك الله دائماً لخدمة دينك ووطنك.",
                en: "May God guide you to serve your school and your beloved country."
            }
        };

        const responseText = replies[contactId] || { ar: "شكراً لتواصلك الطيب.", en: "Thank you for reaching out." };

        db.chat_histories[contactId].push({
            sender: "incoming",
            text_ar: responseText.ar,
            text_en: responseText.en,
            time: timeStr
        });

        if (lastMsgEl) lastMsgEl.textContent = responseText[currentLang];

        renderChatMessages(contactId);
        showToast("وصلك رد جديد!");
    }, 2000);
}

// 10. SYSTEM MODAL UTILS & PDF NATIVE EMBEDDERS
function openCertificateModal(id) {
    const c = db.certificates.find(item => item.id === id);
    if (!c) return;

    const reason = currentLang === 'ar' ? c.reason_ar : c.reason_en;

    document.getElementById('cert-student-name').textContent = db.student.name;
    document.getElementById('cert-reason').textContent = reason;
    document.getElementById('certificate-modal').classList.remove('hidden');
}

function openBookReader(bookId, type) {
    let book = null;
    if (type === 'textbook') {
        book = db.books.textbooks.find(b => b.id === bookId);
        if(!book) {
            // Check teacher's copy list
            const branchBooks = [
                { id: "grade2_math_pdf", isPdf: true, pdfPath: "./books/math_grade2.pdf", pages: 128, curr_page: 80, title_ar: "كتاب الرياضيات الثاني الابتدائي", title_en: "Math Grade 2" }
            ];
            book = branchBooks.find(b => b.id === bookId);
        }
    } else {
        book = db.books.reading.find(b => b.id === bookId);
    }
    
    if (!book) return;

    // If currently minimized, restore window
    if (readerState === 'minimized') {
        restoreReader();
    }

    const readerTitle = document.getElementById('reader-book-title');
    readerTitle.textContent = currentLang === 'ar' ? book.title_ar : book.title_en;

    const readerModal = document.getElementById('book-reader-modal');
    readerModal.setAttribute('data-active-book', bookId);
    readerModal.setAttribute('data-current-page', book.curr_page);
    readerModal.setAttribute('data-total-pages', book.pages);

    document.getElementById('reader-current-page').textContent = book.curr_page;
    document.getElementById('reader-total-pages').textContent = book.pages;

    const viewer = document.getElementById('book-page-viewer');

    if (book.isPdf) {
        // NATIVE PDF EMBEDDING MODULE pointing directly to `./books/` textbook!
        viewer.style.padding = '0';
        viewer.style.height = '100%';
        viewer.style.display = 'block'; // Ensure block display to allow object/iframe to expand 100% height without flex restrictions
        
        viewer.innerHTML = `
            <object data="${book.pdfPath}" type="application/pdf" width="100%" height="100%" style="width: 100%; height: 100%; border: none; display: block;">
                <iframe src="${book.pdfPath}" width="100%" height="100%" style="width: 100%; height: 100%; border: none; display: block;">
                    <div style="padding: 24px; text-align: center;">
                        <h4 class="text-danger">تنبيه: ملف PDF المنهجي غير متوفر في مسار c:\\Users\\Mir\\Desktop\\MADRASA\\books\\</h4>
                        <p class="text-slate">يرجى التأكد من مطابقة اسم ملف الـ PDF تماماً مع مسارات التطبيق.</p>
                    </div>
                </iframe>
            </object>
        `;
    } else {
        // Standard Illustrated Reader
        viewer.style.padding = '36px';
        viewer.style.height = 'auto';
        viewer.style.display = 'flex'; // Restore default flex container
        renderBookPageContent(bookId, book.curr_page, type);
    }

    // Reset notes search query
    const searchInput = document.getElementById('reader-note-search-input');
    if (searchInput) searchInput.value = '';

    renderBookNotes(bookId, book.curr_page);
    
    // Set collapsed state by default on launch to maximize viewing area for children
    const layout = document.getElementById('reader-workspace-layout');
    if (layout) {
        layout.classList.add('hide-outline', 'hide-notes');
    }
    
    // Reset toggle button texts to show default collapsed state
    const btnOutline = document.getElementById('btn-toggle-outline');
    const btnNotes = document.getElementById('btn-toggle-notes');
    if (btnOutline) {
        btnOutline.innerHTML = '<span>📑</span><span>عرض الفهرس</span>';
        btnOutline.style.backgroundColor = 'var(--slate-200)';
        btnOutline.style.color = '';
    }
    if (btnNotes) {
        btnNotes.innerHTML = '<span>📝</span><span>عرض الملاحظات</span>';
        btnNotes.style.backgroundColor = 'var(--slate-200)';
        btnNotes.style.color = '';
    }

    // Manage layout column visibilities according to viewport widths on load
    if (window.innerWidth <= 768) {
        switchReaderMobileTab('content');
    } else {
        const outline = document.getElementById('reader-outline-sidebar');
        const body = document.getElementById('reader-body-panel');
        const notes = document.getElementById('reader-notes-sidebar');
        if (outline) outline.style.display = '';
        if (body) body.style.display = '';
        if (notes) notes.style.display = '';
    }

    readerModal.classList.remove('hidden');
}

function renderBookPageContent(bookId, pageNum, type) {
    const viewer = document.getElementById('book-page-viewer');
    viewer.innerHTML = '';

    let book = null;
    if (type === 'textbook') {
        book = db.books.textbooks.find(b => b.id === bookId);
    } else {
        book = db.books.reading.find(b => b.id === bookId);
    }

    const title = currentLang === 'ar' ? book.title_ar : book.title_en;
    const body = currentLang === 'ar' ? (book.content_ar || "هذا القسم مخصص للشرح ومراجعة تمارين المنهج الدراسي العراقي الرسمي المعتمد لتعليم الطلاب.") : (book.content_en || "This textbook page contains the introductory curriculum verified by the Ministry of Education for primary classrooms.");

    viewer.innerHTML = `
        <h3>${title}</h3>
        <p class="margin-top">${body}</p>
        <div class="book-illustration">📖 [ صفحة تفاعلية منهجية - ص ${pageNum} ]</div>
    `;
}

function turnReaderPage(direction) {
    const readerModal = document.getElementById('book-reader-modal');
    const bookId = readerModal.getAttribute('data-active-book');
    let currPage = parseInt(readerModal.getAttribute('data-current-page'));
    const totalPages = parseInt(readerModal.getAttribute('data-total-pages'));

    // Check type of book
    let type = 'textbook';
    let book = db.books.textbooks.find(b => b.id === bookId);
    if (!book) {
        book = db.books.reading.find(b => b.id === bookId);
        type = 'reading';
    }

    if (book && book.isPdf) return; // Native PDF viewer handles pages!

    if (direction === 'next' && currPage < totalPages) {
        currPage++;
    } else if (direction === 'prev' && currPage > 1) {
        currPage--;
    } else {
        return; 
    }

    readerModal.setAttribute('data-current-page', currPage);
    document.getElementById('reader-current-page').textContent = currPage;

    if (book) {
        book.curr_page = currPage;
        book.progress = Math.round((currPage / book.pages) * 100);
        renderStudentLibrary(); 
        renderStudentDashboard(); 
    }

    renderBookPageContent(bookId, currPage, type);
    renderBookNotes(bookId, currPage);
}

// 11. INTERACTIVE TIMED QUIZ SOLVER & SCORECARD ANALYSIS
function openQuizSolver(quizId) {
    const quizModal = document.getElementById('quiz-solver-modal');
    const quizBody = document.getElementById('quiz-modal-body');
    
    quizBody.innerHTML = '';

    const questions = [
        { q: "ما هو حاصل ضرب الكسر العشري 0.3 في الرقم 3؟", options: ["0.9", "0.09", "3.3"], correct: 0 },
        { q: "الكسر الاعتيادي 1/2 يمثل بالكسور العشرية كالتالي:", options: ["0.2", "0.5", "1.2"], correct: 1 },
        { q: "إذا قسمنا 0.8 على 2، يكون الناتج:", options: ["0.4", "0.04", "4.0"], correct: 0 }
    ];

    questions.forEach((q, idx) => {
        let optionsHtml = '';
        q.options.forEach((opt, oIdx) => {
            optionsHtml += `
                <div class="margin-top-sm" style="display:flex; align-items:center; gap:10px;">
                    <input type="radio" name="q-${idx}" value="${oIdx}" id="q-${idx}-opt-${oIdx}" style="cursor:pointer; width:18px; height:18px;">
                    <label for="q-${idx}-opt-${oIdx}" style="cursor:pointer; font-size:0.85rem; font-weight:600;">${opt}</label>
                </div>
            `;
        });

        quizBody.innerHTML += `
            <div class="quiz-question-box margin-bottom padding-large bg-slate-light border-radius-sm" style="border:1px solid var(--slate-200); text-align:right;">
                <h4 style="font-size:0.9rem; font-weight:700; color:var(--primary); margin-bottom:8px;">س${idx + 1}: ${q}</h4>
                ${optionsHtml}
            </div>
        `;
    });

    quizModal.setAttribute('data-active-quiz', quizId);
    quizModal.classList.remove('hidden');

    // Launch Quiz countdown timer!
    let timeRemaining = 120; // 2 minutes countdown
    const timerText = document.getElementById('quiz-modal-subtitle');
    
    const quizTimer = setInterval(() => {
        if (!quizModal.classList.contains('hidden') && timeRemaining > 0) {
            timeRemaining--;
            const mins = Math.floor(timeRemaining / 60);
            const secs = timeRemaining % 60;
            timerText.textContent = `⏱️ الوقت المتبقي للاختبار: ${mins}:${secs < 10 ? '0' + secs : secs} دقيقة`;
        } else {
            clearInterval(quizTimer);
            if (!quizModal.classList.contains('hidden') && timeRemaining === 0) {
                submitQuizAnswers(); // Auto submit
            }
        }
    }, 1000);
}

function submitQuizAnswers() {
    const quizModal = document.getElementById('quiz-solver-modal');
    const quizId = quizModal.getAttribute('data-active-quiz');

    let correctCount = 0;
    const correctAnswers = [0, 1, 0]; 
    const studentChoices = [];

    for (let idx = 0; idx < 3; idx++) {
        const selected = document.querySelector(`input[name="q-${idx}"]:checked`);
        if (selected) {
            const selectedVal = parseInt(selected.value);
            studentChoices.push(selectedVal);
            if (selectedVal === correctAnswers[idx]) {
                correctCount++;
            }
        } else {
            studentChoices.push(-1); // Skipped
        }
    }

    const finalScore = Math.min((correctCount / 3) * 10, 10).toFixed(1);

    const testItem = db.tests.find(t => t.id === quizId);
    if (testItem) {
        testItem.solved = true;
        testItem.score = finalScore;
        testItem.studentChoices = studentChoices;
        
        // Add to global student gradebook database dynamically!
        const mathRow = db.grades.find(g => g.subject_ar.includes('الرياضيات'));
        if (mathRow) {
            mathRow.exam1 = parseFloat(finalScore);
            mathRow.final = parseFloat(((mathRow.exam1 + mathRow.exam2 + mathRow.activity + mathRow.homework) / 4).toFixed(1));
        }

        renderStudentHomework(); 
        renderStudentGrades();
    }

    quizModal.classList.add('hidden');
    triggerQuizVictoryCelebration(quizId, finalScore);
}

// Gorgeous detailed scorecard showing correct/incorrect choices and detailed educational explanations!
function showQuizExplanationScorecard(quizId) {
    const test = db.tests.find(t => t.id === quizId);
    if (!test) return;

    const modal = document.getElementById('quiz-scorecard-modal');
    document.getElementById('scorecard-marks-display').textContent = `${test.score} / 10`;

    if (parseFloat(test.score) >= 9) {
        document.getElementById('scorecard-comment-display').textContent = "تفوق باهر وممتاز! لقد فهمت مهارات الكسور العشرية وتحويلاتها بالكامل.";
    } else {
        document.getElementById('scorecard-comment-display').textContent = "مستوى جيد جداً، نوصي بمراجعة الملاحظات والشروحات التفصيلية أدناه لتعزيز الفهم.";
    }

    const container = document.getElementById('scorecard-breakdown-container');
    container.innerHTML = '';

    const explanations = [
        { q: "ما هو حاصل ضرب الكسر العشري 0.3 في الرقم 3؟", options: ["0.9", "0.09", "3.3"], correct: 0, exp: "عند ضرب كسر عشري في عدد صحيح، نضرب الأرقام كما لو كانت صحيحة تماماً (3 × 3 = 9)، ثم نضع الفاصلة العشرية بعد مرتبة واحدة من اليمين كالسؤال الأصلي ليصبح الناتج 0.9." },
        { q: "الكسر الاعتيادي 1/2 يمثل بالكسور العشرية كالتالي:", options: ["0.2", "0.5", "1.2"], correct: 1, exp: "الكسر الاعتيادي 1/2 يمثل نصف القيمة الحقيقية للواحد الكامل، وعند تحويله إلى كسر عشري نقسم 1 على 2 لينتج 0.5." },
        { q: "إذا قسمنا 0.8 على 2، يكون الناتج:", options: ["0.4", "0.04", "4.0"], correct: 0, exp: "عند قسمة كسر عشري على عدد صحيح، نقسم الرقم مباشرة (8 ÷ 2 = 4) مع إبقاء الفاصلة العشرية في موقعها الأصلي ليكون الناتج 0.4." }
    ];

    explanations.forEach((item, idx) => {
        const studentChoiceIdx = test.studentChoices ? test.studentChoices[idx] : -1;
        const isCorrect = studentChoiceIdx === item.correct;
        
        const studentChoiceText = studentChoiceIdx !== -1 ? item.options[studentChoiceIdx] : "لم يتم الحل";
        const correctChoiceText = item.options[item.correct];
        
        const badgeColor = isCorrect ? 'badge-emerald' : 'badge-gold';
        const badgeText = isCorrect ? 'إجابة صحيحة' : 'إجابة خاطئة';

        container.innerHTML += `
            <div style="padding:14px; border:1px solid var(--slate-200); border-radius:6px; background-color:var(--slate-50); text-align:right;">
                <div class="justify-between" style="margin-bottom:6px;">
                    <h5 class="font-bold text-navy" style="font-size:0.8rem;">س${idx + 1}: ${item.q}</h5>
                    <span class="badge ${badgeColor}" style="font-size:0.65rem;">${badgeText}</span>
                </div>
                <div style="font-size:0.75rem; color:var(--slate-800); line-height:1.5;">
                    <p>✍️ إجابتك: <span class="font-bold text-navy">${studentChoiceText}</span></p>
                    <p>💡 الإجابة النموذجية: <span class="font-bold text-emerald">${correctChoiceText}</span></p>
                    <div style="margin-top:8px; padding-top:6px; border-top:1px dashed var(--slate-300); color:var(--slate-600); font-size:0.7rem;">
                        <strong>التوضيح العلمي:</strong> ${item.exp}
                    </div>
                </div>
            </div>
        `;
    });

    modal.classList.remove('hidden');
}

function closeQuizScorecard() {
    document.getElementById('quiz-scorecard-modal').classList.add('hidden');
}

// 12. TEACHER WRITING OPERATIONS
function teacherActionSelectStudent(name, id) {
    switchPanel('teacher-grades-input');
    setTimeout(() => {
        const input = document.getElementById(`input-grade-${id}`);
        if(input) {
            input.focus();
            input.select();
        }
    }, 300);
}

function saveGradesTeacherSimulation() {
    const studentIds = ["20261048", "20261022", "20261012", "20261099"];
    
    studentIds.forEach(id => {
        const scoreVal = parseFloat(document.getElementById(`input-grade-${id}`).value) || 0;
        const comment = document.getElementById(`input-note-${id}`).value;
        
        if (id === db.student.id) {
            const mathRow = db.grades.find(g => g.subject_ar.includes('الرياضيات'));
            if (mathRow) {
                mathRow.exam2 = scoreVal;
                mathRow.final = parseFloat(((mathRow.exam1 + mathRow.exam2 + mathRow.activity + mathRow.homework) / 4).toFixed(1));
            }

            if (comment.trim() !== '') {
                db.behavior.unshift({
                    id: Date.now(),
                    date: "2026-05-25",
                    teacher_ar: "أ. أحمد سلمان (الرياضيات)",
                    teacher_en: "Mr. Ahmad Salman (Math)",
                    comment_ar: comment,
                    comment_en: comment
                });
            }
        }
    });

    showToast("تم حفظ واعتماد كافة الدرجات التقييمية بنجاح!");
    setTimeout(() => {
        applyRoleView('teacher');
    }, 1200);
}

function toggleAttendanceState(studentId, state) {
    const container = document.getElementById(`attendance-toggle-${studentId}`);
    const btns = container.querySelectorAll('.attendance-toggle-btn');
    btns.forEach(b => b.classList.remove('active'));

    const activeBtn = container.querySelector(`.attendance-toggle-btn.${state}`);
    if (activeBtn) activeBtn.classList.add('active');
}

function saveAttendanceSimulation() {
    showToast("جاري تثبيت سجل الغياب والحضور اليومي...");
    setTimeout(() => {
        showToast("تم تأكيد سجل حضور طلاب الصف الخامس أ لليوم!");
        applyRoleView('teacher');
    }, 1500);
}

// 13. PRINCIPAL DIRECT PERIOD CELL EDIT OVERRIDE
function openTimetableEditorModal(rowIdx, colIdx) {
    const modal = document.getElementById('principal-timetable-editor-modal');
    modal.setAttribute('data-row', rowIdx);
    modal.setAttribute('data-col', colIdx);

    const weekdays = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
    const periods = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة"];

    document.getElementById('override-cell-title').textContent = `تعديل الحصة - يوم ${weekdays[rowIdx]} / الحصة ${periods[colIdx]}`;
    modal.classList.remove('hidden');
}

function submitTimetableCellOverride() {
    const modal = document.getElementById('principal-timetable-editor-modal');
    const rIdx = parseInt(modal.getAttribute('data-row'));
    const cIdx = parseInt(modal.getAttribute('data-col'));

    const subject = document.getElementById('editor-subject-select').value;
    const teacher = document.getElementById('editor-teacher-select').value;

    const cellString = `${subject} / ${teacher}`;

    if (timetableFilterMode === 'student') {
        const targetClass = document.getElementById('select-student-class-grid').value;
        db.masterTimetableDb.student[targetClass][rIdx][cIdx] = cellString;
    } else {
        const targetTeacher = document.getElementById('select-teacher-name-grid').value;
        db.masterTimetableDb.teacher[targetTeacher][rIdx][cIdx] = cellString;
    }

    buildTeacherTimetableDb(); // Recalculate grids!
    renderPrincipalTimetableGrid();
    modal.classList.add('hidden');
    
    showToast("تم حفظ وتحديث جدول الحصص الأسبوعي بنجاح!");
}

function closeTimetableEditorModal() {
    document.getElementById('principal-timetable-editor-modal').classList.add('hidden');
}

// 14. PRINCIPAL ANNOUNCEMENT DIRECTORY
function postAnnouncementSimulation() {
    const titleVal = document.getElementById('ann-title').value.trim();
    const contentVal = document.getElementById('ann-content').value.trim();
    const catVal = document.getElementById('ann-category').value;

    if (!titleVal || !contentVal) {
        alert("يرجى إكمال كتابة عنوان وتفاصيل الإعلان!");
        return;
    }

    const todayStr = new Date().toISOString().split('T')[0];

    db.announcements.unshift({
        id: Date.now(),
        type: catVal,
        title_ar: titleVal, title_en: titleVal,
        body_ar: contentVal, body_en: contentVal,
        date: todayStr
    });

    document.getElementById('ann-title').value = '';
    document.getElementById('ann-content').value = '';

    renderPrincipalAnnouncements();
    renderStudentDashboard(); 
    
    showToast("تم نشر وتعميم الإعلان الرسمي بنجاح!");
}

function deleteAnnouncement(id) {
    db.announcements = db.announcements.filter(ann => ann.id !== id);
    renderPrincipalAnnouncements();
    renderStudentDashboard(); 
    showToast("تم حذف الإعلان بنجاح!");
}

// 15. TEACHER ödev grading panel simulations
function openHomeworkGradingModal(hwId) {
    const modal = document.getElementById('teacher-homework-grading-modal');
    modal.setAttribute('data-active-hw', hwId);
    
    const hw = db.homeworks.find(h => h.id === hwId);
    document.getElementById('grading-student-title').textContent = `الطالب: مصطفى علي حيدر | الواجب: ${hw.title_ar}`;
    
    modal.classList.remove('hidden');
}

function submitHomeworkGradeSimulation() {
    const modal = document.getElementById('teacher-homework-grading-modal');
    const hwId = parseInt(modal.getAttribute('data-active-hw'));
    
    const scoreVal = document.getElementById('grading-score-input').value;
    const feedbackText = document.getElementById('grading-feedback-input').value.trim() || "عمل رائع ومكتمل.";

    const hw = db.homeworks.find(h => h.id === hwId);
    if (hw) {
        hw.status = 'graded';
        hw.score = scoreVal;
        hw.feedback_ar = feedbackText;
        hw.feedback_en = feedbackText;
        
        // Push math activity points dynamically to student profile!
        const mathRow = db.grades.find(g => g.subject_ar.includes('الرياضيات'));
        if (mathRow) {
            mathRow.homework = parseFloat(scoreVal);
            mathRow.final = parseFloat(((mathRow.exam1 + mathRow.exam2 + mathRow.activity + mathRow.homework) / 4).toFixed(1));
        }

        renderStudentHomework();
        renderStudentGrades();
        renderTeacherHomeworkGradingList();
    }

    modal.classList.add('hidden');
    showToast("تم رصد وتصحيح الواجب الدراسي للطالب بنجاح!");
}

function closeHomeworkGradingModal() {
    document.getElementById('teacher-homework-grading-modal').classList.add('hidden');
}

// 16. EMERGENCY ONLINE VIRTUAL CLASSROOM SPACE & WHITEBOARD DRAWING SYNC
let isDrawingOnTeacherCanvas = false;
let teacherWhiteboardCanvas = null;
let teacherWhiteboardCtx = null;
let mirrorWhiteboardCanvas = null;
let mirrorWhiteboardCtx = null;
let drawingColor = '#FFFFFF';

function initWhiteboardEngine() {
    teacherWhiteboardCanvas = document.getElementById('teacher-whiteboard-canvas');
    if (!teacherWhiteboardCanvas) return;
    teacherWhiteboardCtx = teacherWhiteboardCanvas.getContext('2d');
    
    mirrorWhiteboardCanvas = document.getElementById('student-whiteboard-canvas-mirror');
    if (!mirrorWhiteboardCanvas) return;
    mirrorWhiteboardCtx = mirrorWhiteboardCanvas.getContext('2d');

    // Fill background premium slate-green chalkboard style
    teacherWhiteboardCtx.fillStyle = '#0F3D2A';
    teacherWhiteboardCtx.fillRect(0, 0, teacherWhiteboardCanvas.width, teacherWhiteboardCanvas.height);
    
    mirrorWhiteboardCtx.fillStyle = '#0F3D2A';
    mirrorWhiteboardCtx.fillRect(0, 0, mirrorWhiteboardCanvas.width, mirrorWhiteboardCanvas.height);

    // Bind Teacher blackboard paint strokes listeners
    teacherWhiteboardCanvas.addEventListener('mousedown', startWhiteboardDraw);
    teacherWhiteboardCanvas.addEventListener('mousemove', drawOnWhiteboard);
    teacherWhiteboardCanvas.addEventListener('mouseup', stopWhiteboardDraw);
    teacherWhiteboardCanvas.addEventListener('mouseout', stopWhiteboardDraw);
}

function startWhiteboardDraw(e) {
    isDrawingOnTeacherCanvas = true;
    teacherWhiteboardCtx.beginPath();
    teacherWhiteboardCtx.moveTo(getXPos(e), getYPos(e));
    
    mirrorWhiteboardCtx.beginPath();
    mirrorWhiteboardCtx.moveTo(getXPos(e), getYPos(e));
}

function drawOnWhiteboard(e) {
    if (!isDrawingOnTeacherCanvas) return;
    
    const x = getXPos(e);
    const y = getYPos(e);

    // Draw on teacher canvas
    teacherWhiteboardCtx.lineTo(x, y);
    teacherWhiteboardCtx.strokeStyle = drawingColor;
    teacherWhiteboardCtx.lineWidth = 3;
    teacherWhiteboardCtx.stroke();

    // MIRROR DRAW SIGNAL INSTANTLY to Student Blackboard View!
    mirrorWhiteboardCtx.lineTo(x, y);
    mirrorWhiteboardCtx.strokeStyle = drawingColor;
    mirrorWhiteboardCtx.lineWidth = 3;
    mirrorWhiteboardCtx.stroke();
}

function stopWhiteboardDraw() {
    isDrawingOnTeacherCanvas = false;
}

function getXPos(e) {
    const rect = e.target.getBoundingClientRect();
    // Proportional relative coordinate mapping to prevent drawing offsets!
    return ((e.clientX - rect.left) / rect.width) * e.target.width;
}

function getYPos(e) {
    const rect = e.target.getBoundingClientRect();
    return ((e.clientY - rect.top) / rect.height) * e.target.height;
}

function clearTeacherWhiteboard() {
    teacherWhiteboardCtx.fillStyle = '#0F3D2A';
    teacherWhiteboardCtx.fillRect(0, 0, teacherWhiteboardCanvas.width, teacherWhiteboardCanvas.height);
    
    mirrorWhiteboardCtx.fillStyle = '#0F3D2A';
    mirrorWhiteboardCtx.fillRect(0, 0, mirrorWhiteboardCanvas.width, mirrorWhiteboardCanvas.height);
    
    showToast("تم مسح لوح الكتابة الذكي.");
}

function setWhiteboardColor(color) {
    drawingColor = color;
}

// Chat feeds lists for Live virtual classroom
const mockLiveChatMsgList = [
    { sender: "student", text: "السلام عليكم أستاذ، هل موضوع الكسور العشرية داخل في اختبار اليوم؟", time: "09:00" },
    { sender: "teacher", text: "وعليكم السلام يا مصطفى. نعم الكسور داخلة، وسنشرح مثالاً عملياً الآن على السبورة.", time: "09:01" }
];

function renderStudentClassroomLiveMessages() {
    const feed = document.getElementById('student-live-classroom-chat-feed');
    if (!feed) return;
    feed.innerHTML = '';
    
    mockLiveChatMsgList.forEach(m => {
        feed.innerHTML += `
            <div class="classroom-chat-bubble ${m.sender}">
                <span style="font-weight:bold; display:block; font-size:0.6rem; color:var(--slate-800);">${m.sender === 'teacher' ? 'الأستاذ أحمد سلمان' : 'مصطفى علي'}</span>
                <p style="margin-top:2px;">${m.text}</p>
            </div>
        `;
    });
    feed.scrollTop = feed.scrollHeight;
}

function sendStudentClassroomLiveMsg() {
    const input = document.getElementById('student-classroom-chat-input');
    const val = input.value.trim();
    if (!val) return;

    mockLiveChatMsgList.push({
        sender: "student",
        text: val,
        time: "09:05"
    });
    
    input.value = '';
    renderStudentClassroomLiveMessages();

    // Render in teacher's list
    renderTeacherLiveQuestionsList();
}

function renderTeacherLiveQuestionsList() {
    const list = document.getElementById('teacher-live-chat-questions-list');
    if (!list) return;
    list.innerHTML = '';

    const studentsMsgs = mockLiveChatMsgList.filter(m => m.sender === 'student');
    studentsMsgs.forEach(m => {
        list.innerHTML += `
            <div style="font-size:0.7rem; border-bottom:1px dashed var(--slate-200); padding:4px 0;">
                <strong>الطالب مصطفى:</strong> ${m.text}
            </div>
        `;
    });
    list.scrollTop = list.scrollHeight;
}

function teacherPushLivePoll() {
    const q = document.getElementById('teacher-poll-question').value.trim();
    if (!q) return;

    activeLivePoll = q;
    
    // Broadcast active poll to student active classroom panel!
    const overlay = document.getElementById('student-classroom-poll-overlay');
    document.getElementById('student-classroom-poll-question').textContent = q;
    overlay.classList.remove('hidden');

    document.getElementById('teacher-poll-question').value = '';
    showToast("تم إطلاق سؤال التفاعل الاستطلاعي للطلاب بنجاح!");
}

function submitStudentLivePollResponse(resp) {
    document.getElementById('student-classroom-poll-overlay').classList.add('hidden');
    alert(`شكرًا لمشاركتك! تم إرسال ردك: [ ${resp} ] بنجاح إلى شاشة المعلم.`);
    showToast("تم إرسال إجابة الاستطلاع!");
}

// 17. TEACHER VIRTUAL LECTURE CREATOR FORM
function teacherPublishNewQuiz() {
    const title = document.getElementById('quiz-title-input').value.trim();
    const duration = document.getElementById('quiz-duration-input').value;
    const questionText = document.getElementById('quiz-q1-text').value.trim();

    if (!title || !questionText) {
        alert("يرجى ملء كافة تفاصيل ومعطيات الاختبار قبل النشر!");
        return;
    }

    db.tests.unshift({
        id: "quiz_" + Date.now(),
        title_ar: title,
        title_en: title + " - Class Quiz",
        questions_count: 1,
        duration_ar: duration + " دقائق",
        duration_en: duration + " minutes",
        solved: false
    });

    document.getElementById('quiz-title-input').value = '';
    document.getElementById('quiz-q1-text').value = '';

    renderStudentHomework();
    showToast("تم تعميم ونشر الاختبار الإلكتروني الجديد لجميع الطلاب!");
}

// ==========================================================================
// 17-B. SPECIALIZED TEACHER HOMEWORK, LEAVES & PRINCIPAL SUBSTITUTIONS WORKFLOWS
// ==========================================================================

function teacherSubmitNewHomework() {
    const title = document.getElementById('teacher-hw-title').value.trim();
    const targetClass = document.getElementById('teacher-hw-class').value;
    const desc = document.getElementById('teacher-hw-desc').value.trim();
    const deadline = document.getElementById('teacher-hw-deadline').value.trim();
    const bookId = document.getElementById('teacher-hw-book').value;

    if (!title || !desc) {
        alert(currentLang === 'ar' ? "يرجى ملء تفاصيل عنوان وتوجيهات الواجب الدراسي!" : "Please fill in the title and description of the homework!");
        return;
    }

    db.homeworks.unshift({
        id: Date.now(),
        title_ar: title,
        title_en: title + " - Assignment",
        desc_ar: desc + ` (الكتاب المرجعي: ${bookId === 'math2_pdf' ? 'الرياضيات - الثاني الابتدائي' : 'الرياضيات - الخامس'})`,
        desc_en: desc + ` (Reference: ${bookId === 'math2_pdf' ? 'Grade 2 Mathematics' : 'Grade 5 Mathematics'})`,
        deadline_ar: deadline,
        deadline_en: deadline,
        status: "pending"
    });

    document.getElementById('teacher-hw-title').value = '';
    document.getElementById('teacher-hw-desc').value = '';

    renderStudentHomework();
    showToast(currentLang === 'ar' ? "تم نشر وتعميم الواجب البيتي الجديد بنجاح للطلاب!" : "New assignment successfully broadcasted to students!");
}

function teacherSubmitLeaveRequest() {
    const dateStr = document.getElementById('teacher-leave-date').value.trim();
    const periodVal = parseInt(document.getElementById('teacher-leave-period').value);
    const reasonText = document.getElementById('teacher-leave-reason').value.trim();

    if (!reasonText) {
        alert(currentLang === 'ar' ? "يرجى توضيح العذر الطبي أو الظرف الطارئ لتقديم طلب الإجازة!" : "Please write a reason for your emergency leave!");
        return;
    }

    const newRequest = {
        id: Date.now(),
        teacher: currentLang === 'ar' ? "أ. أحمد سلمان" : "Mr. Ahmad Salman",
        date: dateStr,
        period: periodVal,
        reason: reasonText,
        status: "pending",
        className: "الخامس أ"
    };

    db.leaveRequests.unshift(newRequest);
    document.getElementById('teacher-leave-reason').value = '';

    showToast(currentLang === 'ar' ? "تم تقديم طلب الإجازة بنجاح بانتظار موافقة المدير!" : "Leave request successfully sent to the Principal!");
    
    renderPrincipalLeavesTable();
}

function renderPrincipalLeavesTable() {
    const tableBody = document.querySelector('#principal-leaves-approvals-table tbody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    if (db.leaveRequests.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" class="text-center text-slate">${currentLang === 'ar' ? 'لا توجد طلبات إجازة حالياً.' : 'No leave requests available.'}</td></tr>`;
        return;
    }

    db.leaveRequests.forEach(req => {
        const statusLabel = currentLang === 'ar' ? 
            (req.status === 'pending' ? 'معلق' : (req.status === 'approved' ? 'مقبول' : 'مرفوض')) :
            req.status.toUpperCase();
        
        let actionBtnHtml = '';
        if (req.status === 'pending') {
            actionBtnHtml = `
                <div class="admin-leaves-actions">
                    <button class="btn btn-emerald btn-sm" onclick="principalOpenSubstitutionModal(${req.id})">${currentLang === 'ar' ? 'تكليف معلّم بديل والموافقة' : 'Assign Substitute & Approve'}</button>
                    <button class="btn btn-navy btn-sm" style="background-color:var(--danger);" onclick="principalRejectLeave(${req.id})">${currentLang === 'ar' ? 'رفض' : 'Reject'}</button>
                </div>
            `;
        } else {
            actionBtnHtml = `<span class="leave-status-badge ${req.status}">${statusLabel}</span>`;
            if (req.substitute) {
                actionBtnHtml += `<div class="margin-top-xs font-bold text-emerald" style="font-size:0.65rem;">${currentLang === 'ar' ? 'البديل:' : 'Substitute:'} ${req.substitute}</div>`;
            }
        }

        tableBody.innerHTML += `
            <tr>
                <td class="font-bold">${req.teacher}</td>
                <td>${req.date}</td>
                <td>الحصة ${req.period} (${req.className})</td>
                <td>${req.reason}</td>
                <td>${actionBtnHtml}</td>
            </tr>
        `;
    });

    const pendingCount = db.leaveRequests.filter(r => r.status === 'pending').length;
    const badge = document.getElementById('principal-pending-leaves-badge');
    if (badge) {
        badge.textContent = currentLang === 'ar' ? `${pendingCount} إجازة معلقة` : `${pendingCount} Pending`;
    }
}

function principalRejectLeave(id) {
    const req = db.leaveRequests.find(r => r.id === id);
    if (req) {
        req.status = 'rejected';
        renderPrincipalLeavesTable();
        showToast(currentLang === 'ar' ? "تم رفض طلب الإجازة المقدم." : "Leave request rejected.");
    }
}

function getWeekdayIndex(dateStr) {
    if (dateStr.includes("السبت") || dateStr.toLowerCase().includes("sat")) return 0;
    if (dateStr.includes("الأحد") || dateStr.toLowerCase().includes("sun")) return 1;
    if (dateStr.includes("الاثنين") || dateStr.toLowerCase().includes("mon")) return 2;
    if (dateStr.includes("الثلاثاء") || dateStr.toLowerCase().includes("tue")) return 3;
    if (dateStr.includes("الأربعاء") || dateStr.toLowerCase().includes("wed")) return 4;
    if (dateStr.includes("الخميس") || dateStr.toLowerCase().includes("thu")) return 5;
    return 2;
}

function principalOpenSubstitutionModal(id) {
    const req = db.leaveRequests.find(r => r.id === id);
    if (!req) return;

    const modal = document.getElementById('principal-substitution-modal');
    modal.setAttribute('data-request-id', id);

    document.getElementById('substitution-target-teacher').textContent = req.teacher;
    document.getElementById('substitution-target-class').textContent = req.className;
    document.getElementById('substitution-target-period').textContent = req.period;

    const dayIdx = getWeekdayIndex(req.date);
    const periodIdx = req.period - 1;

    const select = document.getElementById('substitution-sub-teacher-select');
    select.innerHTML = '';

    const teachersList = ["أ. أحمد سلمان", "أ. زينب الكناني", "أ. عمر الفاروق", "أ. مريم الياسري", "أ. خالد العبيدي", "أ. علي شاكر", "أ. كرار الرافدي"];
    let freeTeachers = [];

    teachersList.forEach(tName => {
        if (tName !== req.teacher && db.masterTimetableDb.teacher[tName]) {
            if (db.masterTimetableDb.teacher[tName][dayIdx][periodIdx] === "-") {
                freeTeachers.push(tName);
            }
        }
    });

    const adviceBox = document.getElementById('substitution-bot-advice');

    if (freeTeachers.length > 0) {
        freeTeachers.forEach(t => {
            select.innerHTML += `<option value="${t}">${t} (${currentLang === 'ar' ? 'متاح' : 'Available'})</option>`;
        });
        adviceBox.textContent = currentLang === 'ar' ? 
            `💡 بوت الإرشاد: تم رصد عدد من المعلمين الأكاديميين البدلاء المتاحين لتغطية هذه الحصة.` :
            `💡 Bot Advice: Academic substitutes are available to cover this slot.`;
    } else {
        select.innerHTML = `<option value="مساعد المدير / أ. أبو بكر">${currentLang === 'ar' ? 'مساعد المدير / أ. أبو بكر الهاشمي (تغطية طوارئ)' : 'Vice Principal / Abu Bakr (Emergency)'}</option>`;
        adviceBox.textContent = currentLang === 'ar' ? 
            `⚠️ تنبيه بوت الإرشاد: لا يوجد معلم تخصصي شاغر في هذا التوقيت. تم تعيين مساعد المدير كبديل افتراضي لمنع تضارب الجداول.` :
            `⚠️ Bot Advice: No vacant teachers found. Vice Principal has been assigned to prevent collision.`;
    }

    modal.classList.remove('hidden');
}

function confirmTeacherSubstitution() {
    const modal = document.getElementById('principal-substitution-modal');
    const reqId = parseInt(modal.getAttribute('data-request-id'));
    const subTeacherName = document.getElementById('substitution-sub-teacher-select').value;

    const req = db.leaveRequests.find(r => r.id === reqId);
    if (!req) return;

    req.status = 'approved';
    req.substitute = subTeacherName;

    const dayIdx = getWeekdayIndex(req.date);
    const periodIdx = req.period - 1;

    const originalCell = db.masterTimetableDb.student[req.className][dayIdx][periodIdx];
    const subject = originalCell !== "-" ? originalCell.split(' / ')[0] : "تعويض حصة";
    
    // Update master timetable database
    db.masterTimetableDb.student[req.className][dayIdx][periodIdx] = `${subject} / ${subTeacherName}`;

    // Recalculate and update announcements
    buildTeacherTimetableDb();
    renderPrincipalTimetableGrid();
    renderStudentDashboard();

    const announceTitle = currentLang === 'ar' ? 
        `🚨 تعويض حصة دراسية طارئة: الصف ${req.className}` :
        `🚨 Class Substitution Notice: ${req.className}`;
    
    const announceBody = currentLang === 'ar' ?
        `تم الموافقة على إجازة ${req.teacher} ليوم ${req.date} (الحصة ${req.period}). وقررت الإدارة تكليف المعلم البديل (${subTeacherName}) بتغطية الحصة دراسياً منعاً للتعطيل.` :
        `Leave approved for ${req.teacher} on ${req.date} (Period ${req.period}). Mr. ${subTeacherName} has been officially assigned as substitute.`;

    db.announcements.unshift({
        id: Date.now(),
        type: "urgent",
        title_ar: announceTitle,
        title_en: announceTitle,
        body_ar: announceBody,
        body_en: announceBody,
        date: new Date().toISOString().split('T')[0]
    });

    modal.classList.add('hidden');
    renderPrincipalLeavesTable();
    renderPrincipalAnnouncements();
    showToast(currentLang === 'ar' ? "تم تعيين البديل وإرسال إشعار رسمي للطلاب!" : "Substitute assigned and notice broadcasted!");
}

// ==========================================================================
// 17-C. ANNOUNCEMENT EDIT MODAL FUNCTIONS
// ==========================================================================
let activeEditingAnnouncementId = null;

function openEditAnnouncementModal(id) {
    const ann = db.announcements.find(a => a.id === id);
    if (!ann) return;

    activeEditingAnnouncementId = id;
    
    document.getElementById('edit-ann-title').value = currentLang === 'ar' ? ann.title_ar : ann.title_en;
    document.getElementById('edit-ann-content').value = currentLang === 'ar' ? ann.body_ar : ann.body_en;
    document.getElementById('edit-ann-category').value = ann.type;

    document.getElementById('principal-edit-announcement-modal').classList.remove('hidden');
}

function submitAnnouncementEdit() {
    if (!activeEditingAnnouncementId) return;

    const title = document.getElementById('edit-ann-title').value.trim();
    const content = document.getElementById('edit-ann-content').value.trim();
    const category = document.getElementById('edit-ann-category').value;

    if (!title || !content) {
        alert(currentLang === 'ar' ? "يرجى ملء حقول الإعلان كاملة!" : "Please fill in all notice fields!");
        return;
    }

    const ann = db.announcements.find(a => a.id === activeEditingAnnouncementId);
    if (ann) {
        ann.title_ar = title;
        ann.title_en = title;
        ann.body_ar = content;
        ann.body_en = content;
        ann.type = category;

        renderPrincipalAnnouncements();
        renderStudentDashboard();
        
        document.getElementById('principal-edit-announcement-modal').classList.add('hidden');
        showToast(currentLang === 'ar' ? "تم تعديل وحفظ الإعلان بنجاح!" : "Notice successfully updated!");
    }
}

// Override principal notices rendering to include Edit
function renderPrincipalAnnouncements() {
    const adminList = document.getElementById('announcements-admin-list');
    if (!adminList) return;
    adminList.innerHTML = '';

    db.announcements.forEach(ann => {
        const title = currentLang === 'ar' ? ann.title_ar : ann.title_en;
        adminList.innerHTML += `
            <div class="admin-ann-row" id="admin-ann-${ann.id}" style="display:flex; justify-content:space-between; align-items:center; padding:12px; border-bottom:1px solid var(--slate-100);">
                <div class="admin-ann-meta">
                    <h4 class="font-bold text-navy" style="font-size:0.85rem;">${title}</h4>
                    <span class="text-slate" style="font-size:0.7rem;">${ann.date} | ${ann.type.toUpperCase()}</span>
                </div>
                <div style="display:flex; gap:6px;">
                    <button class="btn btn-sm btn-navy" style="background-color:var(--primary);" onclick="openEditAnnouncementModal(${ann.id})">${currentLang === 'ar' ? 'تعديل' : 'Edit'}</button>
                    <button class="btn btn-sm btn-navy" style="background-color:var(--danger);" onclick="deleteAnnouncement(${ann.id})">${currentLang === 'ar' ? 'حذف' : 'Delete'}</button>
                </div>
            </div>
        `;
    });
}

// ==========================================================================
// 17-D. E-BOOK READER THEMES & DYNAMIC STUDY NOTES
// ==========================================================================

function setReaderTheme(theme) {
    const readerCard = document.querySelector('.book-reader-card');
    if (!readerCard) return;

    readerCard.classList.remove('theme-light', 'theme-sepia', 'theme-dark');
    readerCard.classList.add(`theme-${theme}`);
    
    showToast(currentLang === 'ar' ? 
        `تم تغيير وضع القراءة إلى: ${theme === 'light' ? 'النهاري' : (theme === 'sepia' ? 'الورقي' : 'الليلي')}` :
        `Theme changed to: ${theme}`);
}

// Load persistent study notes from localStorage if available
try {
    const savedNotes = localStorage.getItem('madrasa_study_notes');
    db.studyNotes = savedNotes ? JSON.parse(savedNotes) : {};
} catch(e) {
    db.studyNotes = {};
}

let activeNotesTab = 'current';

function setReaderNotesTab(tab) {
    activeNotesTab = tab;
    const btnCurrent = document.getElementById('btn-notes-current');
    const btnAll = document.getElementById('btn-notes-all');
    
    if (btnCurrent && btnAll) {
        if (tab === 'current') {
            btnCurrent.style.backgroundColor = 'var(--white)';
            btnCurrent.style.color = 'var(--primary)';
            btnAll.style.backgroundColor = 'transparent';
            btnAll.style.color = 'var(--slate-600)';
        } else {
            btnAll.style.backgroundColor = 'var(--white)';
            btnAll.style.color = 'var(--primary)';
            btnCurrent.style.backgroundColor = 'transparent';
            btnCurrent.style.color = 'var(--slate-600)';
        }
    }
    
    const readerModal = document.getElementById('book-reader-modal');
    if (readerModal) {
        const bookId = readerModal.getAttribute('data-active-book');
        const currPage = parseInt(readerModal.getAttribute('data-current-page'));
        renderBookNotes(bookId, currPage);
    }
}

function renderBookNotes(bookId, pageNum, searchQuery = '') {
    const container = document.getElementById('reader-notes-history');
    if (!container) return;
    container.innerHTML = '';
    
    const query = searchQuery.trim().toLowerCase();

    if (activeNotesTab === 'current') {
        const key = `${bookId}_${pageNum}`;
        let notesList = db.studyNotes[key] || [];
        
        if (query) {
            notesList = notesList.filter(n => n.text.toLowerCase().includes(query));
        }

        if (notesList.length === 0) {
            container.innerHTML = `<div style="font-style:italic; color:var(--slate-600); text-align:center; padding:10px 0; font-size:0.75rem;">${query ? 'لا توجد ملاحظات تطابق بحثك.' : 'لا توجد ملاحظات مسجلة حالياً لهذه الصفحة.'}</div>`;
            return;
        }

        notesList.forEach((note, index) => {
            container.innerHTML += `
                <div class="reader-study-note-item" style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; padding:10px; background:var(--white); border-radius:8px; border-right:4px solid var(--success); box-shadow:var(--shadow-sm); margin-bottom:6px;">
                    <div style="flex-grow:1; text-align:right;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; gap:8px;">
                            <span class="badge badge-success" style="font-size:0.6rem; font-weight:700; background-color:var(--success-light); color:var(--success); padding:2px 6px; border-radius:4px;">ص ${note.page}</span>
                            <span style="font-size:0.6rem; color:var(--slate-600); font-weight:600;">⏳ ${note.time}</span>
                        </div>
                        <p style="margin:0; font-weight:600; line-height:1.4; color:var(--slate-800); font-size:0.75rem;">${note.text}</p>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:4px; flex-shrink:0;">
                        <button onclick="editReaderStudyNote('${bookId}', ${note.page}, ${index})" style="background:none; border:none; color:var(--primary); cursor:pointer; font-size:0.85rem; padding:2px;" title="تعديل الملاحظة">✏️</button>
                        <button onclick="deleteReaderStudyNote('${bookId}', ${note.page}, ${index})" style="background:none; border:none; color:var(--danger); cursor:pointer; font-size:0.85rem; padding:2px;" title="حذف الملاحظة">🗑️</button>
                    </div>
                </div>
            `;
        });
    } else {
        let allCompiledNotes = [];
        
        for (let key in db.studyNotes) {
            if (key.startsWith(`${bookId}_`)) {
                const parts = key.split('_');
                const page = parseInt(parts[parts.length - 1]);
                
                db.studyNotes[key].forEach((note, index) => {
                    allCompiledNotes.push({
                        text: note.text,
                        page: page,
                        time: note.time,
                        originalIndex: index
                    });
                });
            }
        }
        
        allCompiledNotes.sort((a, b) => a.page - b.page);
        
        if (query) {
            allCompiledNotes = allCompiledNotes.filter(n => n.text.toLowerCase().includes(query));
        }

        if (allCompiledNotes.length === 0) {
            container.innerHTML = `<div style="font-style:italic; color:var(--slate-600); text-align:center; padding:10px 0; font-size:0.75rem;">${query ? 'لا توجد ملاحظات تطابق بحثك.' : 'لا توجد ملاحظات مسجلة لهذا الكتاب بالكامل حتى الآن.'}</div>`;
            return;
        }

        allCompiledNotes.forEach((note) => {
            container.innerHTML += `
                <div class="reader-study-note-item" style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; padding:10px; background:var(--white); border-radius:8px; border-right:4px solid var(--primary); box-shadow:var(--shadow-sm); margin-bottom:6px;">
                    <div style="flex-grow:1; cursor:pointer; text-align:right;" onclick="jumpToReaderPage(${note.page})" title="اضغط للانتقال إلى الصفحة">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; gap:8px;">
                            <span class="badge badge-navy" style="font-size:0.6rem; font-weight:700; background-color:var(--primary-light); color:var(--primary); padding:2px 6px; border-radius:4px;">ص ${note.page}</span>
                            <span style="font-size:0.6rem; color:var(--slate-600); font-weight:600;">⏳ ${note.time}</span>
                        </div>
                        <p style="margin:0; font-weight:600; line-height:1.4; color:var(--primary); font-size:0.75rem;">${note.text}</p>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:4px; flex-shrink:0;">
                        <button onclick="editReaderStudyNote('${bookId}', ${note.page}, ${note.originalIndex})" style="background:none; border:none; color:var(--primary); cursor:pointer; font-size:0.85rem; padding:2px;" title="تعديل الملاحظة">✏️</button>
                        <button onclick="deleteReaderStudyNote('${bookId}', ${note.page}, ${note.originalIndex})" style="background:none; border:none; color:var(--danger); cursor:pointer; font-size:0.85rem; padding:2px;" title="حذف الملاحظة">🗑️</button>
                    </div>
                </div>
            `;
        });
    }
}

function filterStudyNotes() {
    const searchInput = document.getElementById('reader-note-search-input');
    const query = searchInput ? searchInput.value : '';
    
    const readerModal = document.getElementById('book-reader-modal');
    if (!readerModal) return;
    const bookId = readerModal.getAttribute('data-active-book');
    const currPage = parseInt(readerModal.getAttribute('data-current-page'));
    
    renderBookNotes(bookId, currPage, query);
}

function editReaderStudyNote(bookId, pageNum, index) {
    const key = `${bookId}_${pageNum}`;
    if (db.studyNotes[key] && db.studyNotes[key][index]) {
        const oldText = db.studyNotes[key][index].text;
        const newText = prompt("✏️ تعديل الملاحظة الدراسية للواحد من 200+ ملاحظات:", oldText);
        
        if (newText === null) return; // User cancelled
        const cleanText = newText.trim();
        if (!cleanText) {
            showToast("⚠️ لا يمكن حفظ ملاحظة فارغة!");
            return;
        }
        
        db.studyNotes[key][index].text = cleanText;
        db.studyNotes[key][index].time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " (معدل)";
        
        localStorage.setItem('madrasa_study_notes', JSON.stringify(db.studyNotes));
        renderBookNotes(bookId, pageNum);
        showToast("تم تعديل وحفظ الملاحظة بنجاح!");
    }
}

function clearAllBookNotes() {
    const readerModal = document.getElementById('book-reader-modal');
    if (!readerModal) return;
    const bookId = readerModal.getAttribute('data-active-book');
    const currPage = parseInt(readerModal.getAttribute('data-current-page'));
    
    // Check if there are notes for this book
    let hasNotes = false;
    for (let key in db.studyNotes) {
        if (key.startsWith(`${bookId}_`)) {
            hasNotes = true;
            break;
        }
    }
    
    if (!hasNotes) {
        showToast("⚠️ لا توجد ملاحظات لحذفها في هذا الكتاب!");
        return;
    }
    
    const confirmClear = confirm("⚠️ هل أنت متأكد من رغبتك في حذف كافة ملاحظات هذا الكتاب بالكامل؟ لا يمكن التراجع عن هذه العملية.");
    if (!confirmClear) return;
    
    // Delete keys
    for (let key in db.studyNotes) {
        if (key.startsWith(`${bookId}_`)) {
            delete db.studyNotes[key];
        }
    }
    
    localStorage.setItem('madrasa_study_notes', JSON.stringify(db.studyNotes));
    
    const searchInput = document.getElementById('reader-note-search-input');
    if (searchInput) searchInput.value = '';
    
    renderBookNotes(bookId, currPage);
    showToast("🧹 تم مسح كافة ملاحظات الكتاب بنجاح!");
}

function toggleReaderSidebar(type) {
    const layout = document.getElementById('reader-workspace-layout');
    if (!layout) return;

    const btnOutline = document.getElementById('btn-toggle-outline');
    const btnNotes = document.getElementById('btn-toggle-notes');

    if (type === 'outline') {
        layout.classList.toggle('hide-outline');
        const isHidden = layout.classList.contains('hide-outline');
        if (btnOutline) {
            btnOutline.innerHTML = isHidden ? '<span>📑</span><span>عرض الفهرس</span>' : '<span>📑</span><span>إخفاء الفهرس</span>';
            btnOutline.style.backgroundColor = isHidden ? 'var(--slate-200)' : 'var(--primary-light)';
            btnOutline.style.color = isHidden ? '' : 'var(--primary)';
        }
    } else if (type === 'notes') {
        layout.classList.toggle('hide-notes');
        const isHidden = layout.classList.contains('hide-notes');
        if (btnNotes) {
            btnNotes.innerHTML = isHidden ? '<span>📝</span><span>عرض الملاحظات</span>' : '<span>📝</span><span>إخفاء الملاحظات</span>';
            btnNotes.style.backgroundColor = isHidden ? 'var(--slate-200)' : 'var(--primary-light)';
            btnNotes.style.color = isHidden ? '' : 'var(--primary)';
        }
    }
}

function addReaderStudyNote() {
    const readerModal = document.getElementById('book-reader-modal');
    const bookId = readerModal.getAttribute('data-active-book');
    const currPage = parseInt(readerModal.getAttribute('data-current-page'));
    
    const input = document.getElementById('reader-quick-note');
    const noteText = input.value.trim();

    if (!noteText) return;

    const key = `${bookId}_${currPage}`;
    if (!db.studyNotes[key]) db.studyNotes[key] = [];

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    db.studyNotes[key].push({
        text: noteText,
        page: currPage,
        time: timeStr
    });

    localStorage.setItem('madrasa_study_notes', JSON.stringify(db.studyNotes));

    input.value = '';
    
    const searchInput = document.getElementById('reader-note-search-input');
    if (searchInput) searchInput.value = '';

    renderBookNotes(bookId, currPage);
    showToast("تم حفظ ملاحظتك الدراسية بنجاح!");
}

function deleteReaderStudyNote(bookId, pageNum, index) {
    const key = `${bookId}_${pageNum}`;
    if (db.studyNotes[key] && db.studyNotes[key][index]) {
        db.studyNotes[key].splice(index, 1);
        if (db.studyNotes[key].length === 0) {
            delete db.studyNotes[key];
        }
        localStorage.setItem('madrasa_study_notes', JSON.stringify(db.studyNotes));
        
        const searchInput = document.getElementById('reader-note-search-input');
        const query = searchInput ? searchInput.value.trim() : '';
        
        renderBookNotes(bookId, pageNum, query);
        showToast("تم حذف الملاحظة بنجاح!");
    }
}

function jumpToReaderPage(pageNum) {
    const readerModal = document.getElementById('book-reader-modal');
    if (!readerModal) return;
    const bookId = readerModal.getAttribute('data-active-book');
    const totalPages = parseInt(readerModal.getAttribute('data-total-pages'));
    
    pageNum = Math.max(1, Math.min(totalPages, pageNum));
    
    readerModal.setAttribute('data-current-page', pageNum);
    document.getElementById('reader-current-page').textContent = pageNum;
    
    let type = 'textbook';
    let book = db.books.textbooks.find(b => b.id === bookId);
    if (!book) {
        book = db.books.reading.find(b => b.id === bookId);
        type = 'reading';
    }
    
    if (book) {
        book.curr_page = pageNum;
        book.progress = Math.round((pageNum / book.pages) * 100);
        renderStudentLibrary();
        renderStudentDashboard();
    }
    
    if (book && book.isPdf) {
        showToast(`انتقلت الصفحة إلى ص ${pageNum} (تصفح عبر الـ PDF)`);
    } else {
        renderBookPageContent(bookId, pageNum, type);
    }
    
    renderBookNotes(bookId, pageNum);
}

// Upgraded E-Book Reader Dynamic Accessories
let readerFontSize = 16;
let speechUtterance = null;
let isSpeaking = false;

function changeReaderFontSize(delta) {
    readerFontSize = Math.max(12, Math.min(32, readerFontSize + delta));
    const viewer = document.getElementById('book-page-viewer');
    if (viewer) {
        viewer.style.fontSize = `${readerFontSize}px`;
        const paras = viewer.querySelectorAll('p, h3, h4, div');
        paras.forEach(p => {
            if (!p.classList.contains('book-illustration')) {
                p.style.fontSize = `${readerFontSize}px`;
            }
        });
    }
    showToast(`حجم الخط: ${readerFontSize}px`);
}

function toggleBookSpeech() {
    const readerModal = document.getElementById('book-reader-modal');
    if (!readerModal) return;
    const bookId = readerModal.getAttribute('data-active-book');
    
    let book = db.books.textbooks.find(b => b.id === bookId);
    if (!book) book = db.books.reading.find(b => b.id === bookId);
    if (!book) return;
    
    if (book.isPdf) {
        showToast("الكتب بصيغة PDF لا تدعم النطق التلقائي حالياً.");
        return;
    }

    if (isSpeaking) {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        isSpeaking = false;
        updateSpeechButton(false);
        showToast("تم إيقاف القراءة الصوتية.");
    } else {
        const textToSpeak = currentLang === 'ar' 
            ? (book.content_ar || "هذا القسم مخصص للشرح ومراجعة تمارين المنهج الدراسي العراقي الرسمي المعتمد لتعليم الطلاب.") 
            : (book.content_en || "This textbook page contains the introductory curriculum verified by the Ministry of Education for primary classrooms.");
        
        const cleanText = textToSpeak.replace(/📖|\[|\]/g, "");
        
        speechUtterance = new SpeechSynthesisUtterance(cleanText);
        speechUtterance.lang = currentLang === 'ar' ? 'ar-IQ' : 'en-US';
        
        if (currentLang === 'ar' && window.speechSynthesis) {
            const voices = window.speechSynthesis.getVoices();
            const arVoice = voices.find(voice => voice.lang.includes('ar'));
            if (arVoice) speechUtterance.voice = arVoice;
        }

        speechUtterance.onend = () => {
            isSpeaking = false;
            updateSpeechButton(false);
        };
        
        speechUtterance.onerror = () => {
            isSpeaking = false;
            updateSpeechButton(false);
        };

        if (window.speechSynthesis) {
            window.speechSynthesis.speak(speechUtterance);
            isSpeaking = true;
            updateSpeechButton(true);
            showToast("جاري تشغيل القراءة الصوتية... 🔊");
        }
    }
}

function updateSpeechButton(active) {
    const btn = document.getElementById('btn-reader-speak');
    if (btn) {
        if (active) {
            btn.innerHTML = '<span>🛑</span><span>إيقاف القراءة</span>';
            btn.style.backgroundColor = 'var(--danger)';
        } else {
            btn.innerHTML = '<span>🔊</span><span>استمع للقصة</span>';
            btn.style.backgroundColor = 'var(--success)';
        }
    }
}

function toggleReaderFullscreen() {
    const modal = document.getElementById('book-reader-modal');
    if (!modal) return;
    
    if (modal.classList.contains('fullscreen-active')) {
        modal.classList.remove('fullscreen-active');
        const fsBtn = document.getElementById('btn-reader-fullscreen-toggle');
        if (fsBtn) fsBtn.innerHTML = '<span>🖥️</span><span>ملء الشاشة</span>';
        showToast("تم إغلاق ملء الشاشة.");
    } else {
        modal.classList.add('fullscreen-active');
        const fsBtn = document.getElementById('btn-reader-fullscreen-toggle');
        if (fsBtn) fsBtn.innerHTML = '<span>🗗</span><span>تصغير النافذة</span>';
        showToast("نمط ملء الشاشة نشط! قراءة ممتعة.");
    }
}

window.changeReaderFontSize = changeReaderFontSize;
window.toggleBookSpeech = toggleBookSpeech;
window.toggleReaderFullscreen = toggleReaderFullscreen;

// Upgraded Classroom Sound & Kids Interaction Engines
function playSynthesizedSound(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        
        if (type === 'chime') {
            // Sweet double chime for hand raise
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc1.type = 'sine';
            osc2.type = 'sine';
            
            osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
            osc2.frequency.setValueAtTime(659.25, ctx.currentTime + 0.15); // E5
            
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
            
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(ctx.destination);
            
            osc1.start();
            osc2.start();
            osc1.stop(ctx.currentTime + 0.6);
            osc2.stop(ctx.currentTime + 0.6);
        } else if (type === 'victory') {
            // Playful game triumph chord (C4, E4, G4, C5)
            const notes = [261.63, 329.63, 392.00, 523.25];
            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
                
                gain.gain.setValueAtTime(0.1, ctx.currentTime + idx * 0.08);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8 + idx * 0.08);
                
                osc.connect(gain);
                gain.connect(ctx.destination);
                
                osc.start(ctx.currentTime + idx * 0.08);
                osc.stop(ctx.currentTime + 1.2);
            });
        }
    } catch(err) {
        console.warn("Web Audio API not supported or blocked by browser policies.");
    }
}

function triggerStudentLiveReaction(emoji) {
    const track = document.getElementById('classroom-emoji-riser-track');
    if (!track) return;

    const emojiEl = document.createElement('div');
    emojiEl.textContent = emoji;
    emojiEl.style.position = 'absolute';
    emojiEl.style.bottom = '10px';
    
    // Random horizontal position
    const randomLeft = Math.floor(Math.random() * 80) + 10; // 10% to 90%
    emojiEl.style.left = `${randomLeft}%`;
    emojiEl.style.fontSize = '2rem';
    emojiEl.style.pointerEvents = 'none';
    emojiEl.style.zIndex = '92';
    emojiEl.style.opacity = '1';
    
    // Dynamic transition & animation style
    emojiEl.style.transition = 'all 2.2s cubic-bezier(0.08, 0.82, 0.17, 1)';
    
    track.appendChild(emojiEl);
    
    // Float upwards and fade out
    setTimeout(() => {
        emojiEl.style.bottom = '90%';
        emojiEl.style.transform = `translateX(${Math.floor(Math.random() * 60) - 30}px) scale(1.4)`;
        emojiEl.style.opacity = '0';
    }, 50);

    // Remove element on complete
    setTimeout(() => {
        emojiEl.remove();
    }, 2300);
}

let isHandRaised = false;

function triggerStudentHandRaise() {
    const btn = document.getElementById('btn-classroom-handraise');
    if (!btn) return;

    if (isHandRaised) {
        isHandRaised = false;
        btn.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        btn.style.transform = '';
        showToast("تراجع عن طلب المشاركة.");
    } else {
        isHandRaised = true;
        btn.style.backgroundColor = 'var(--warning)';
        btn.style.transform = 'scale(1.2) rotate(-10deg)';
        
        // Play cute electronic chime
        playSynthesizedSound('chime');
        
        // Add alert to student live classroom chat feeds!
        mockLiveChatMsgList.push({
            sender: "student",
            text: "✋ طلب مشاركة: أريد طرح سؤال أو إجابة المثال المعروض على السبورة يا أستاذي.",
            time: "09:03"
        });
        
        renderStudentClassroomLiveMessages();
        renderTeacherLiveQuestionsList();
        
        // Add visual alert to teacher console!
        showToast("تم رفع اليد! المعلم سيتلقى إشعاراً صوتياً لمشاركتك. ✋");
    }
}

window.triggerStudentLiveReaction = triggerStudentLiveReaction;
window.triggerStudentHandRaise = triggerStudentHandRaise;
window.playSynthesizedSound = playSynthesizedSound;

// Upgraded Gamified Victory Celebrations & Confetti Particles Engine
let confettiInterval = null;
let confettiParticles = [];

function triggerQuizVictoryCelebration(quizId, finalScore) {
    const overlay = document.getElementById('quiz-victory-overlay');
    if (!overlay) return;

    // Display final score
    document.getElementById('victory-score-display').textContent = `${finalScore} / 10`;

    // Reset stars opacity and scale
    const stars = document.querySelectorAll('.victory-star');
    stars.forEach(star => {
        star.style.opacity = '0';
        star.style.transform = 'scale(0.5)';
    });

    // Toggle overlay visibility
    overlay.classList.remove('hidden');

    // Play pleasant victory game-like triumph sound!
    playSynthesizedSound('victory');

    // Launch pure JS confetti particle animation on canvas!
    launchConfettiAnimation();

    // Gilded Stars pop-up sequencer (kids absolutely love this!)
    const numStars = parseFloat(finalScore) >= 9.5 ? 3 : (parseFloat(finalScore) >= 7.5 ? 2 : 1);
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            if (i < numStars) {
                if (stars[i]) {
                    stars[i].style.opacity = '1';
                    stars[i].style.transform = 'scale(1.3)';
                    // Mini sound pop
                    playSynthesizedSound('chime');
                    setTimeout(() => {
                        if (stars[i]) stars[i].style.transform = 'scale(1)';
                    }, 200);
                }
            } else {
                if (stars[i]) {
                    stars[i].style.opacity = '0.15';
                    stars[i].style.transform = 'scale(0.8)';
                }
            }
        }, 600 + i * 400); // 400ms interval for pop sequential look!
    }

    // Bind action button to close victory and show detailed analysis scorecard
    const actionBtn = document.getElementById('btn-victory-view-report');
    if (actionBtn) {
        // Clone button to strip previous event listeners cleanly
        const newBtn = actionBtn.cloneNode(true);
        actionBtn.parentNode.replaceChild(newBtn, actionBtn);
        
        newBtn.addEventListener('click', () => {
            overlay.classList.add('hidden');
            stopConfettiAnimation();
            showQuizExplanationScorecard(quizId);
        });
    }
}

function launchConfettiAnimation() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set screen scale sizing
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    confettiParticles = [];
    const colors = ['#F59E0B', '#10B981', '#3B82F6', '#EF4444', '#EC4899', '#8B5CF6'];
    
    // Spawn 150 colorful particles
    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 5,
            tiltAngleIncremental: Math.random() * 0.07 + 0.02,
            tiltAngle: 0
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiParticles.forEach((p, idx) => {
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
            p.x += Math.sin(p.tiltAngle);
            p.tilt = Math.sin(p.tiltAngle - idx / 3) * 15;
            
            // Draw diagonal particle
            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
            ctx.stroke();
            
            // Boundary checks: respawn top
            if (p.y > canvas.height) {
                confettiParticles[idx] = {
                    x: Math.random() * canvas.width,
                    y: -20,
                    r: p.r,
                    d: p.d,
                    color: p.color,
                    tilt: p.tilt,
                    tiltAngleIncremental: p.tiltAngleIncremental,
                    tiltAngle: p.tiltAngle
                };
            }
        });
    }

    clearInterval(confettiInterval);
    confettiInterval = setInterval(draw, 24);
}

function stopConfettiAnimation() {
    clearInterval(confettiInterval);
    const canvas = document.getElementById('confetti-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

window.triggerQuizVictoryCelebration = triggerQuizVictoryCelebration;
window.launchConfettiAnimation = launchConfettiAnimation;
window.stopConfettiAnimation = stopConfettiAnimation;

// 18. SYSTEM ONBOARDING GATEWAY SELECTION
function selectGatewayRole(role) {
    applyRoleView(role);
}

// 19. TOAST NOTIFICATIONS HELPER
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    toastMessage.textContent = message;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// 20. SYSTEM EVENT LISTENERS BINDINGS
function setupEventListeners() {
    // Role switch presenting bar selectors
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            currentLang = e.target.value;
            localStorage.setItem('madrasa_lang', currentLang);
            
            document.documentElement.lang = currentLang;
            document.documentElement.dir = (currentLang === 'ar') ? 'rtl' : 'ltr';
            
            translateUI();
            applyRoleView(currentRole);
        });
    }

    const roleSelect = document.getElementById('role-select');
    if (roleSelect) {
        roleSelect.addEventListener('change', (e) => {
            applyRoleView(e.target.value);
        });
    }

    // Gateway exit logout
    const logoutBtn = document.getElementById('gateway-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('madrasa_role');
            document.getElementById('login-gateway').classList.remove('hidden');
        });
    }

    // Onboarding lang
    const gatewayLangSelect = document.getElementById('gateway-lang-select');
    if (gatewayLangSelect) {
        gatewayLangSelect.addEventListener('change', (e) => {
            currentLang = e.target.value;
            if (langSelect) langSelect.value = currentLang;
            localStorage.setItem('madrasa_lang', currentLang);
            
            document.documentElement.lang = currentLang;
            document.documentElement.dir = (currentLang === 'ar') ? 'rtl' : 'ltr';
            
            translateUI();
        });
    }

    // Mobile Hamburger side drawer trigger
    const hamBtn = document.getElementById('mobile-hamburger-btn');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    if (hamBtn) {
        hamBtn.addEventListener('click', () => {
            drawerBackdrop.classList.remove('hidden');
        });
    }
    
    const drawerClose = document.getElementById('drawer-close');
    if (drawerClose) {
        drawerClose.addEventListener('click', () => {
            drawerBackdrop.classList.add('hidden');
        });
    }

    // Mobile Bottom Tab switches
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    mobileNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            mobileNavItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const mobilePanelId = item.getAttribute('data-tab-mobile');
            const panelMaps = {
                dashboard: 'student-dashboard',
                schedule: 'student-attendance',
                library: 'student-library',
                homework: 'student-homework',
                messages: 'shared-chat'
            };
            
            const mappedId = panelMaps[mobilePanelId];
            if (mappedId) {
                switchPanel(mappedId);
            }
        });
    });

    // Split Library bookshelves tab selectors
    document.getElementById('btn-shelf-textbooks').addEventListener('click', (e) => {
        document.getElementById('btn-shelf-textbooks').classList.add('active');
        document.getElementById('btn-shelf-reading').classList.remove('active');
        
        document.getElementById('textbooks-grid').classList.remove('hidden');
        document.getElementById('reading-books-grid').classList.add('hidden');
    });

    document.getElementById('btn-shelf-reading').addEventListener('click', (e) => {
        document.getElementById('btn-shelf-reading').classList.add('active');
        document.getElementById('btn-shelf-textbooks').classList.remove('active');
        
        document.getElementById('reading-books-grid').classList.remove('hidden');
        document.getElementById('textbooks-grid').classList.add('hidden');
    });

    // Drawer buttons linkages
    document.getElementById('drawer-health-btn').addEventListener('click', () => {
        drawerBackdrop.classList.add('hidden');
        document.getElementById('health-modal').classList.remove('hidden');
    });
    
    document.getElementById('drawer-cert-btn').addEventListener('click', () => {
        drawerBackdrop.classList.add('hidden');
        switchPanel('student-grades');
    });
    
    document.getElementById('drawer-online-mode-btn').addEventListener('click', () => {
        drawerBackdrop.classList.add('hidden');
        if (isOnlineEmergencyMode) {
            document.getElementById('student-live-classroom-modal').classList.remove('hidden');
            renderStudentClassroomLiveMessages();
        } else {
            alert("لا يوجد فصول دراسية افتراضية نشطة حالياً. وضع المدرسة: تعليم حضوري قياسي.");
        }
    });

    document.getElementById('drawer-logout-btn').addEventListener('click', () => {
        drawerBackdrop.classList.add('hidden');
        localStorage.removeItem('madrasa_role');
        document.getElementById('login-gateway').classList.remove('hidden');
    });

    // Principal Emergency Online Mode toggle
    const emergencyModeToggle = document.getElementById('emergency-mode-toggle');
    if (emergencyModeToggle) {
        emergencyModeToggle.addEventListener('change', (e) => {
            isOnlineEmergencyMode = e.target.checked;
            localStorage.setItem('emergency_online', isOnlineEmergencyMode);
            
            const banner = document.getElementById('emergency-alert-banner');
            const alertCard = document.getElementById('student-live-alert-card');
            const label = document.getElementById('emergency-switch-status-label');

            if (isOnlineEmergencyMode) {
                banner.classList.remove('hidden');
                alertCard.classList.remove('hidden');
                label.textContent = "فعال (تعليم إلكتروني طارئ)";
                showToast("🚨 تم تنشيط وضع الطوارئ والتعليم الافتراضي الموحد!");
            } else {
                banner.classList.add('hidden');
                alertCard.classList.add('hidden');
                label.textContent = "مغلق (تعليم حضوري)";
                showToast("🏛️ تم تعطيل وضع الطوارئ والعودة إلى التعليم الحضوري.");
            }
        });
    }

    // Student Classroom Join actions
    document.getElementById('btn-student-join-live').addEventListener('click', () => {
        document.getElementById('student-live-classroom-modal').classList.remove('hidden');
        renderStudentClassroomLiveMessages();
    });

    document.getElementById('student-live-classroom-close').addEventListener('click', () => {
        document.getElementById('student-live-classroom-modal').classList.add('hidden');
    });
    
    document.getElementById('student-live-classroom-close-footer').addEventListener('click', () => {
        document.getElementById('student-live-classroom-modal').classList.add('hidden');
    });

    // Teacher Broadcast commands
    document.getElementById('btn-teacher-launch-broadcast').addEventListener('click', () => {
        document.getElementById('teacher-broadcast-active-card').classList.remove('hidden');
        renderTeacherLiveQuestionsList();
        showToast("📡 قاعة البث المباشر الخاصة بك مفتوحة الآن للطلاب!");
    });
    
    document.getElementById('btn-teacher-stop-broadcast').addEventListener('click', () => {
        document.getElementById('teacher-broadcast-active-card').classList.add('hidden');
        showToast("🛑 تم إيقاف البث المباشر وإغلاق قاعة الشرح.");
    });

    // Teacher publish new exam
    document.getElementById('btn-teacher-publish-quiz').addEventListener('click', teacherPublishNewQuiz);

    // Sidebar navigation tabs linkages
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = item.getAttribute('data-tab');
            switchPanel(tabId);
        });
    });

    // Semester filter button toggle
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Keep specific library toggles separate!
            if(btn.id === 'btn-shelf-textbooks' || btn.id === 'btn-shelf-reading' || btn.id === 'btn-view-students-program' || btn.id === 'btn-view-teachers-program') return;

            filterBtns.forEach(b => {
                if(b.id === 'btn-shelf-textbooks' || b.id === 'btn-shelf-reading' || b.id === 'btn-view-students-program' || b.id === 'btn-view-teachers-program') return;
                b.classList.remove('active');
            });
            btn.classList.add('active');
            
            const sem = btn.getAttribute('data-semester');
            if (sem === "2") {
                const tRows = document.querySelectorAll('#student-grades-table tbody tr');
                tRows.forEach(tr => {
                    const tds = tr.querySelectorAll('td');
                    if (tds.length > 5) {
                        tds[1].innerHTML = `<span class="font-bold">--</span> / 10`;
                        tds[2].innerHTML = `<span class="font-bold">--</span> / 10`;
                        tds[3].innerHTML = `<span class="font-bold">--</span> / 10`;
                        tds[4].innerHTML = `<span class="font-bold">--</span> / 10`;
                        tds[5].innerHTML = `<span class="grade-badge-10 mid">-- / 10</span>`;
                        tds[6].innerHTML = `<span class="status-tag late">${currentLang === 'ar' ? 'مستمر' : 'Ongoing'}</span>`;
                    }
                });
            } else {
                renderStudentGrades(); 
            }
        });
    });

    // Chat dispatch listeners
    document.getElementById('chat-send-btn').addEventListener('click', sendChatMessage);
    document.getElementById('chat-message-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });

    // General popup close bounds
    const modalIds = ['health-modal', 'book-reader-modal', 'quiz-solver-modal', 'certificate-modal'];
    modalIds.forEach(id => {
        const modal = document.getElementById(id);
        const closeBtn = document.getElementById(`${id}-close`);
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.add('hidden');
            });
        }
    });

    document.getElementById('health-trigger').addEventListener('click', () => {
        document.getElementById('health-modal').classList.remove('hidden');
    });

    document.getElementById('btn-prev-page').addEventListener('click', () => turnReaderPage('prev'));
    document.getElementById('btn-next-page').addEventListener('click', () => turnReaderPage('next'));
    document.getElementById('btn-add-reader-note').addEventListener('click', addReaderStudyNote);

    const quickNoteInput = document.getElementById('reader-quick-note');
    if (quickNoteInput) {
        quickNoteInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                addReaderStudyNote();
            }
        });
    }

    const explicitReaderClose = document.getElementById('book-reader-modal-close');
    if (explicitReaderClose) {
        explicitReaderClose.addEventListener('click', () => {
            const backdrop = document.getElementById('book-reader-modal');
            const card = document.getElementById('book-reader-card');
            const widget = document.getElementById('reader-minimized-widget');
            
            // Stop speech synthesis on close!
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
            isSpeaking = false;
            updateSpeechButton(false);

            if (backdrop) {
                backdrop.classList.add('hidden');
                backdrop.classList.remove('floating-active');
                backdrop.classList.remove('fullscreen-active'); // Reset fullscreen
            }
            if (card) card.classList.remove('floating-mode');
            if (widget) widget.classList.add('hidden');
            
            // Reset state
            readerState = 'docked';
            previousReaderState = 'docked';
            
            // Restore styling overrides
            if (card) {
                card.style.left = '';
                card.style.top = '';
                card.style.right = '';
                card.style.bottom = '';
                card.style.margin = '';
                card.style.width = '';
                card.style.height = '';
            }
            
            const floatBtn = document.getElementById('btn-reader-float-toggle');
            if (floatBtn) {
                floatBtn.textContent = '🗖';
                floatBtn.title = 'تحويل لنافذة عائمة';
                floatBtn.style.backgroundColor = '';
                floatBtn.style.color = '';
            }

            const fsBtn = document.getElementById('btn-reader-fullscreen-toggle');
            if (fsBtn) {
                fsBtn.innerHTML = '<span>🖥️</span><span>ملء الشاشة</span>';
            }
        });
    }

    document.getElementById('btn-submit-quiz').addEventListener('click', submitQuizAnswers);

    document.getElementById('save-grades-btn').addEventListener('click', saveGradesTeacherSimulation);
    document.getElementById('save-attendance-btn').addEventListener('click', saveAttendanceSimulation);
    
    document.getElementById('trigger-auto-schedule').addEventListener('click', runAutomaticTimetableScheduler);
    document.getElementById('submit-announce-btn').addEventListener('click', postAnnouncementSimulation);

    document.getElementById('btn-print-certificate').addEventListener('click', () => {
        showToast("جاري إعداد ملف PDF للطباعة...");
        setTimeout(() => {
            window.print();
        }, 1500);
    });

    // Initialize premium draggable book reader widget
    initReaderDragAndDrop();
    initReaderResizer();
}

function simulateHomeworkSubmit(hwId) {
    const hw = db.homeworks.find(h => h.id === hwId);
    if (hw) {
        hw.status = 'submitted';
        renderStudentHomework();
        renderTeacherHomeworkGradingList();
        showToast("تم رفع وتحميل دفتر التمارين بنجاح!");
    }
}

// Expose functions globally for HTML inline onclick event bindings
window.teacherSubmitNewHomework = teacherSubmitNewHomework;
window.teacherSubmitLeaveRequest = teacherSubmitLeaveRequest;
window.principalOpenSubstitutionModal = principalOpenSubstitutionModal;
window.principalRejectLeave = principalRejectLeave;
window.confirmTeacherSubstitution = confirmTeacherSubstitution;
window.openEditAnnouncementModal = openEditAnnouncementModal;
window.submitAnnouncementEdit = submitAnnouncementEdit;
window.setReaderTheme = setReaderTheme;
window.addReaderStudyNote = addReaderStudyNote;
window.filterStudyNotes = filterStudyNotes;
window.editReaderStudyNote = editReaderStudyNote;
window.clearAllBookNotes = clearAllBookNotes;
window.toggleReaderSidebar = toggleReaderSidebar;

// ==========================================================================
// 26. K-12 STUDENT DIRECTORY, PARENT SEARCH ENGINE & TRANSFERS CONTROLLER
// ==========================================================================
const principalStudentsDb = [
    { id: "20261048", name: "مصطفى علي حيدر", class: "الخامس أ", parent: "علي حيدر", emergency: "+964 770 123 4567", blood: "O+", gpa: "9.1 / 10", allergy: "حساسية ضد البنسلين والقمح" },
    { id: "20261022", name: "كرار جاسم محمد", class: "الخامس أ", parent: "جاسم محمد", emergency: "+964 780 111 2222", blood: "A+", gpa: "8.5 / 10", allergy: "لا توجد حساسية معروفة" },
    { id: "20261012", name: "حسين علي مهدي", class: "الخامس أ", parent: "علي مهدي", emergency: "+964 770 333 4444", blood: "B-", gpa: "7.2 / 10", allergy: "لا توجد حساسية معروفة" },
    { id: "20261099", name: "يوسف مقتدى عباس", class: "الخامس ب", parent: "مقتدى عباس", emergency: "+964 780 444 5555", blood: "AB+", gpa: "9.8 / 10", allergy: "حساسية اللاكتوز" },
    { id: "20261004", name: "أحمد حسن كاظم", class: "الخامس ب", parent: "حسن كاظم", emergency: "+964 770 555 6666", blood: "O-", gpa: "8.1 / 10", allergy: "لا توجد حساسية معروفة" },
    { id: "20261016", name: "حيدر جعفر صادق", class: "السادس أ", parent: "جعفر صادق", emergency: "+964 780 666 7777", blood: "A-", gpa: "8.7 / 10", allergy: "حساسية من الفول السوداني" }
];

const principalClassAdvisors = {
    "الخامس أ": "أ. أحمد سلمان (رياضيات/علوم)",
    "الخامس ب": "أ. زينب الكناني (عربي/قراءة)",
    "السادس أ": "أ. عمر الفاروق (إسلامية/قرآن)"
};

function principalSearchStudent() {
    const inputVal = document.getElementById('principal-search-student-input').value.trim().toLowerCase();
    const resultBox = document.getElementById('principal-student-search-result');
    if (!inputVal) {
        resultBox.innerHTML = `<div class="text-center text-slate font-bold" style="padding:20px; border:1px dashed var(--slate-300); border-radius:6px; font-size:0.75rem;">🔍 الرجاء إدخال اسم الطالب أو رقمه الدراسي.</div>`;
        return;
    }

    const student = principalStudentsDb.find(s => s.name.toLowerCase().includes(inputVal) || s.id.includes(inputVal));
    if (student) {
        resultBox.innerHTML = `
            <div class="search-profile-card">
                <div class="profile-avatar-large flex-center" style="border-radius:50%; width:50px; height:50px; background-color:var(--primary); color:white; font-size:1.15rem; font-weight:800; margin: 0 auto 10px auto;">${student.name.charAt(0)}</div>
                <h4 class="text-center font-bold text-navy" style="font-size:0.95rem; margin-bottom:12px; color:var(--primary);">${student.name}</h4>
                <div class="profile-meta-item" style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px dashed var(--slate-200); font-size:0.8rem;"><strong>الرقم الدراسي:</strong> <span>${student.id}</span></div>
                <div class="profile-meta-item" style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px dashed var(--slate-200); font-size:0.8rem;"><strong>الصف والشعبة:</strong> <span class="badge badge-navy">${student.class}</span></div>
                <div class="profile-meta-item" style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px dashed var(--slate-200); font-size:0.8rem;"><strong>اسم ولي الأمر (Veli):</strong> <span>${student.parent}</span></div>
                <div class="profile-meta-item" style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px dashed var(--slate-200); font-size:0.8rem;"><strong>رقم الطوارئ:</strong> <span class="text-primary font-bold">${student.emergency}</span></div>
                <div class="profile-meta-item" style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px dashed var(--slate-200); font-size:0.8rem;"><strong>فصيلة الدم:</strong> <span class="text-danger font-bold">${student.blood}</span></div>
                <div class="profile-meta-item" style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px dashed var(--slate-200); font-size:0.8rem;"><strong>المعدل الدراسي (GPA):</strong> <span class="text-emerald font-bold">${student.gpa}</span></div>
                <div class="profile-meta-item" style="display:flex; flex-direction:column; align-items:flex-start; gap:4px; padding:8px 0; font-size:0.8rem;">
                    <strong>الملف الوقائي والحساسية:</strong>
                    <span class="text-danger" style="font-size:0.7rem; font-weight:700;">${student.allergy}</span>
                </div>
            </div>
        `;
        showToast("تم العثور على ملف الطالب الشخصي بنجاح!");
    } else {
        resultBox.innerHTML = `<div class="text-center text-danger font-bold" style="padding:20px; border:1px dashed var(--danger); border-radius:6px; font-size:0.75rem;">❌ عذراً، لم يتم العثور على أي طالب يطابق معطيات البحث.</div>`;
    }
}

function toggleClassAccordion(classId) {
    const accordion = document.getElementById(`accordion-${classId}`);
    if (accordion) {
        accordion.classList.toggle('active');
    }
}

function renderPrincipalClassroomDirectory() {
    const container = document.getElementById('principal-class-accordions-container');
    if (!container) return;
    container.innerHTML = '';

    const classes = ["الخامس أ", "الخامس ب", "السادس أ"];

    classes.forEach(clsName => {
        const advisor = principalClassAdvisors[clsName] || "مرشد الصف";
        const studentsList = principalStudentsDb.filter(s => s.class === clsName);
        
        let studentsHtml = '';
        if (studentsList.length === 0) {
            studentsHtml = `<p style="font-style:italic; color:var(--slate-600); text-align:center;">لا يوجد طلاب مقيدين في هذه الشعبة حالياً.</p>`;
        } else {
            studentsHtml = `
                <div class="table-responsive">
                    <table class="data-table" style="font-size:0.75rem;">
                        <thead>
                            <tr>
                                <th>اسم الطالب</th>
                                <th>الرقم الدراسي</th>
                                <th>اسم ولي الأمر</th>
                                <th>رقم الطوارئ</th>
                                <th>المعدل العام</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${studentsList.map(s => `
                                <tr>
                                    <td class="font-bold">${s.name}</td>
                                    <td>${s.id}</td>
                                    <td>${s.parent}</td>
                                    <td class="text-primary font-bold">${s.emergency}</td>
                                    <td><span class="badge badge-navy">${s.gpa}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

        container.innerHTML += `
            <div class="class-accordion" id="accordion-${clsName.replace(' ', '_')}">
                <div class="class-accordion-header" onclick="toggleClassAccordion('${clsName.replace(' ', '_')}')">
                    <span>🏫 شعبة الصف: ${clsName} (المعلم المرشد: ${advisor})</span>
                    <span style="display:flex; align-items:center; gap:8px;">
                        <span class="badge badge-navy">${studentsList.length} طلاب</span>
                        <span class="accordion-arrow">▼</span>
                    </span>
                </div>
                <div class="class-accordion-content">
                    ${studentsHtml}
                </div>
            </div>
        `;
    });
}

function renderPrincipalStudentTransfers() {
    const tableBody = document.querySelector('#principal-student-transfers-table tbody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    // Render Student Dropdown in form
    const studentSelect = document.getElementById('transfer-student-select');
    if (studentSelect) {
        studentSelect.innerHTML = principalStudentsDb.map(s => `<option value="${s.id}">${s.name} (الصف: ${s.class})</option>`).join('');
    }

    if (db.transfers.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" class="text-center text-slate">لا توجد طلبات نقل أو تحويل مسجلة حالياً.</td></tr>`;
        return;
    }

    db.transfers.forEach(tr => {
        const typeLabel = tr.type === 'class' ? 'تحويل شعبة داخلي' : 'نقل مدرسة خارجي';
        let actionBtnHtml = '';
        
        if (tr.status === 'pending') {
            actionBtnHtml = `
                <div style="display:flex; gap:6px;">
                    <button class="btn btn-emerald btn-sm" onclick="confirmStudentTransfer(${tr.id}, 'approved')">اعتماد ونقل</button>
                    <button class="btn btn-navy btn-sm" style="background-color:var(--danger);" onclick="confirmStudentTransfer(${tr.id}, 'rejected')">إلغاء</button>
                </div>
            `;
        } else {
            const statusClass = tr.status === 'approved' ? 'approved' : 'rejected';
            const statusText = tr.status === 'approved' ? 'تم النقل والاعتماد' : 'مرفوض';
            actionBtnHtml = `<span class="leave-status-badge ${statusClass}">${statusText}</span>`;
        }

        tableBody.innerHTML += `
            <tr>
                <td class="font-bold">${tr.studentName}</td>
                <td><span class="badge badge-navy">${typeLabel}</span></td>
                <td>${tr.from}</td>
                <td>${tr.to}</td>
                <td>${tr.reason}</td>
                <td>${actionBtnHtml}</td>
            </tr>
        `;
    });

    const pendingCount = db.transfers.filter(t => t.status === 'pending').length;
    const badge = document.getElementById('principal-pending-transfers-badge');
    if (badge) {
        badge.textContent = `${pendingCount} معلق`;
        if (pendingCount > 0) {
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
}

function toggleTransferDestinationFields() {
    const typeSelect = document.getElementById('transfer-type-select');
    const classGroup = document.getElementById('transfer-class-destination-group');
    const schoolGroup = document.getElementById('transfer-school-destination-group');

    if (typeSelect.value === 'class') {
        classGroup.classList.remove('hidden');
        schoolGroup.classList.add('hidden');
    } else {
        classGroup.classList.add('hidden');
        schoolGroup.classList.remove('hidden');
    }
}

function submitStudentTransferRequest() {
    const studentId = document.getElementById('transfer-student-select').value;
    const type = document.getElementById('transfer-type-select').value;
    const reason = document.getElementById('transfer-reason').value.trim();

    const student = principalStudentsDb.find(s => s.id === studentId);
    if (!student) return;

    let target = '';
    if (type === 'class') {
        target = document.getElementById('transfer-target-class').value;
        if (target === student.class) {
            alert("لا يمكن النقل لنفس الصف الحالي للشعبة!");
            return;
        }
    } else {
        target = document.getElementById('transfer-target-school').value.trim();
        if (!target) {
            alert("يرجى إدخال اسم المدرسة المستهدفة!");
            return;
        }
    }

    if (!reason) {
        alert("يرجى إدخال السبب والظرف الدراسي المبرر للنقل!");
        return;
    }

    db.transfers.unshift({
        id: Date.now(),
        studentName: student.name,
        studentId: student.id,
        type: type,
        from: student.class,
        to: target,
        reason: reason,
        status: "pending"
    });

    document.getElementById('transfer-reason').value = '';
    if (document.getElementById('transfer-target-school')) {
        document.getElementById('transfer-target-school').value = '';
    }

    renderPrincipalStudentTransfers();
    showToast("تم إطلاق معاملة النقل وإضافتها لسجل الطلبات المعلقة!");
}

function confirmStudentTransfer(transferId, action) {
    const transfer = db.transfers.find(t => t.id === transferId);
    if (!transfer) return;

    transfer.status = action;

    if (action === 'approved') {
        const student = principalStudentsDb.find(s => s.id === transfer.studentId);
        if (student) {
            if (transfer.type === 'class') {
                const oldClass = student.class;
                student.class = transfer.to;
                
                // If it's the currently logged-in student, update their global profile too
                if (student.id === db.student.id) {
                    db.student.class = transfer.to;
                    document.getElementById('student-display-class').textContent = transfer.to;
                    document.getElementById('header-student-class').textContent = `الصف ${transfer.to}`;
                }

                // Log activity
                const now = new Date();
                const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const logMsg = `تم نقل الطالب (${student.name}) بنجاح من شعبة (${oldClass}) إلى شعبة (${transfer.to}) بقرار المدير.`;
                
                const logsContainer = document.getElementById('admin-activity-logs');
                if (logsContainer) {
                    logsContainer.innerHTML = `
                        <div class="log-row">
                            <span class="log-dot-indicator" style="background-color:var(--success); width: 8px; height: 8px; border-radius: 50%; display: inline-block;"></span>
                            <span class="log-text" style="margin-right:8px; margin-left:8px;">${logMsg}</span>
                            <span class="log-time text-slate">${timeStr}</span>
                        </div>
                    ` + logsContainer.innerHTML;
                }

                showToast(`تم نقل الطالب ${student.name} إلى شعبة ${transfer.to} بنجاح!`);
            } else {
                // School transfer - mark transferred and remove from catalog
                student.class = `منقول إلى: ${transfer.to} (خارجي)`;
                
                const now = new Date();
                const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const logMsg = `تم إتمام نقل ملف الطالب (${student.name}) وتخريجه خارجياً إلى (${transfer.to}).`;
                
                const logsContainer = document.getElementById('admin-activity-logs');
                if (logsContainer) {
                    logsContainer.innerHTML = `
                        <div class="log-row">
                            <span class="log-dot-indicator" style="background-color:var(--danger); width: 8px; height: 8px; border-radius: 50%; display: inline-block;"></span>
                            <span class="log-text" style="margin-right:8px; margin-left:8px;">${logMsg}</span>
                            <span class="log-time text-slate">${timeStr}</span>
                        </div>
                    ` + logsContainer.innerHTML;
                }

                showToast(`تم نقل الطالب ${student.name} خارجياً إلى مدرسة أخرى.`);
            }
        }
    } else {
        showToast("تم رفض وإلغاء طلب النقل المقدم.");
    }

    renderPrincipalClassroomDirectory();
    renderPrincipalStudentTransfers();
    
    // Also re-render dashboards
    renderStudentDashboard();
    renderTeacherDashboard();
}

// Expose newly created functions globally
window.principalSearchStudent = principalSearchStudent;
window.toggleClassAccordion = toggleClassAccordion;
window.submitStudentTransferRequest = submitStudentTransferRequest;
window.confirmStudentTransfer = confirmStudentTransfer;
window.toggleTransferDestinationFields = toggleTransferDestinationFields;
window.renderPrincipalClassroomDirectory = renderPrincipalClassroomDirectory;
window.renderPrincipalStudentTransfers = renderPrincipalStudentTransfers;

// UPGRADED E-BOOK READER CONTROL MODULES
function initReaderDragAndDrop() {
    const header = document.getElementById('book-reader-header');
    const card = document.getElementById('book-reader-card');
    
    if (!header || !card) return;
    
    header.addEventListener('mousedown', (e) => {
        if (readerState !== 'floating') return;
        if (e.target.closest('button') || e.target.closest('select')) return;
        
        isDraggingReader = true;
        readerDragStart.x = e.clientX - readerCardOffset.x;
        readerDragStart.y = e.clientY - readerCardOffset.y;
        header.style.cursor = 'grabbing';
        
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDraggingReader) return;
        
        let newX = e.clientX - readerDragStart.x;
        let newY = e.clientY - readerDragStart.y;
        
        // Boundaries checks
        const minX = -card.offsetWidth + 120;
        const maxX = window.innerWidth - 120;
        const minY = 0;
        const maxY = window.innerHeight - 80;
        
        newX = Math.max(minX, Math.min(newX, maxX));
        newY = Math.max(minY, Math.min(newY, maxY));
        
        readerCardOffset.x = newX;
        readerCardOffset.y = newY;
        
        card.style.left = `${newX}px`;
        card.style.top = `${newY}px`;
        card.style.right = 'auto';
        card.style.bottom = 'auto';
    });
    
    document.addEventListener('mouseup', () => {
        if (isDraggingReader) {
            isDraggingReader = false;
            header.style.cursor = 'move';
        }
    });

    // Touch support for tablets and mobile devices
    header.addEventListener('touchstart', (e) => {
        if (readerState !== 'floating') return;
        if (e.target.closest('button') || e.target.closest('select')) return;
        
        const touch = e.touches[0];
        isDraggingReader = true;
        readerDragStart.x = touch.clientX - readerCardOffset.x;
        readerDragStart.y = touch.clientY - readerCardOffset.y;
    });

    document.addEventListener('touchmove', (e) => {
        if (!isDraggingReader) return;
        const touch = e.touches[0];
        
        let newX = touch.clientX - readerDragStart.x;
        let newY = touch.clientY - readerDragStart.y;
        
        readerCardOffset.x = newX;
        readerCardOffset.y = newY;
        
        card.style.left = `${newX}px`;
        card.style.top = `${newY}px`;
        card.style.right = 'auto';
        card.style.bottom = 'auto';
    });

    document.addEventListener('touchend', () => {
        isDraggingReader = false;
    });
}

function toggleReaderFloat(e) {
    if (e) e.stopPropagation();
    
    const backdrop = document.getElementById('book-reader-modal');
    const card = document.getElementById('book-reader-card');
    const floatBtn = document.getElementById('btn-reader-float-toggle');
    const workspace = document.getElementById('reader-workspace-layout');
    
    if (!backdrop || !card) return;
    
    if (readerState !== 'floating') {
        previousReaderState = readerState;
        readerState = 'floating';
        
        backdrop.classList.add('floating-active');
        card.classList.add('floating-mode');
        
        // Apply professional custom or default size for floating mode
        card.style.width = `${readerCardSize.width}px`;
        card.style.height = `${readerCardSize.height}px`;
        card.style.left = `${readerCardOffset.x}px`;
        card.style.top = `${readerCardOffset.y}px`;
        card.style.right = 'auto';
        card.style.bottom = 'auto';
        card.style.margin = '0';
        
        // Recalculate workspace height to fit exactly inside card (height - header & footer ~ 130px)
        if (workspace) workspace.style.height = `${readerCardSize.height - 130}px`;
        
        if (floatBtn) {
            floatBtn.textContent = '🗗';
            floatBtn.title = 'تثبيت بالوسط (Dock)';
            floatBtn.style.backgroundColor = 'var(--primary)';
            floatBtn.style.color = 'var(--white)';
        }
        
        showToast("نمط النافذة العائمة نشط! يمكنك الآن سحب وتكبير/تصغير الكتاب.");
    } else {
        previousReaderState = 'floating';
        readerState = 'docked';
        
        backdrop.classList.remove('floating-active');
        card.classList.remove('floating-mode');
        
        card.style.left = '';
        card.style.top = '';
        card.style.right = '';
        card.style.bottom = '';
        card.style.margin = '';
        card.style.width = '';
        card.style.height = '';
        
        if (workspace) workspace.style.height = '';
        
        if (floatBtn) {
            floatBtn.textContent = '🗖';
            floatBtn.title = 'تحويل لنافذة عائمة';
            floatBtn.style.backgroundColor = '';
            floatBtn.style.color = '';
        }
        
        showToast("تم إعادة التثبيت بالمنتصف.");
    }
}

function minimizeReader(e) {
    if (e) e.stopPropagation();
    
    const backdrop = document.getElementById('book-reader-modal');
    const widget = document.getElementById('reader-minimized-widget');
    const widgetTitle = document.getElementById('widget-book-title');
    const widgetPage = document.getElementById('widget-page-badge');
    
    if (!backdrop || !widget) return;
    
    previousReaderState = readerState;
    readerState = 'minimized';
    
    backdrop.classList.add('hidden');
    
    const bookId = backdrop.getAttribute('data-active-book');
    const currPage = backdrop.getAttribute('data-current-page');
    
    let book = db.books.textbooks.find(b => b.id === bookId);
    if (!book) book = db.books.reading.find(b => b.id === bookId);
    
    if (book) {
        if (widgetTitle) widgetTitle.textContent = currentLang === 'ar' ? book.title_ar : book.title_en;
        if (widgetPage) widgetPage.textContent = `ص ${currPage}`;
    }
    
    widget.classList.remove('hidden');
    
    showToast("تم تصغير الكتاب إلى أسفل الشاشة.");
}

function restoreReader() {
    const backdrop = document.getElementById('book-reader-modal');
    const widget = document.getElementById('reader-minimized-widget');
    
    if (!backdrop || !widget) return;
    
    widget.classList.add('hidden');
    
    readerState = previousReaderState || 'docked';
    previousReaderState = 'minimized';
    
    backdrop.classList.remove('hidden');
    
    if (readerState === 'floating') {
        backdrop.classList.add('floating-active');
    } else {
        backdrop.classList.remove('floating-active');
    }
    
    showToast("تم استعادة نافذة الكتاب.");
}

function switchReaderMobileTab(tab) {
    activeReaderTab = tab;
    
    const tabBtns = document.querySelectorAll('.mobile-tab-btn');
    tabBtns.forEach(btn => btn.classList.remove('active'));
    
    const activeBtn = document.getElementById(`mobile-tab-${tab}`);
    if (activeBtn) activeBtn.classList.add('active');
    
    const outline = document.getElementById('reader-outline-sidebar');
    const body = document.getElementById('reader-body-panel');
    const notes = document.getElementById('reader-notes-sidebar');
    
    if (!outline || !body || !notes) return;
    
    outline.style.setProperty('display', 'none', 'important');
    body.style.setProperty('display', 'none', 'important');
    notes.style.setProperty('display', 'none', 'important');
    
    if (tab === 'content') {
        body.style.setProperty('display', 'flex', 'important');
    } else if (tab === 'chapters') {
        outline.style.setProperty('display', 'block', 'important');
    } else if (tab === 'notes') {
        notes.style.setProperty('display', 'flex', 'important');
    }
}

// Resizing Engine for E-Book floating card
function initReaderResizer() {
    const resizer = document.getElementById('reader-resizer');
    const card = document.getElementById('book-reader-card');
    
    if (!resizer || !card) return;
    
    let isResizing = false;
    let startWidth = 0;
    let startHeight = 0;
    let startX = 0;
    let startY = 0;
    
    resizer.addEventListener('mousedown', (e) => {
        if (readerState !== 'floating') return;
        isResizing = true;
        startWidth = card.offsetWidth;
        startHeight = card.offsetHeight;
        startX = e.clientX;
        startY = e.clientY;
        
        e.preventDefault();
        e.stopPropagation(); // Stop mousedown drag handlers from firing!
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isResizing) return;
        
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        
        let newWidth = startWidth + deltaX;
        let newHeight = startHeight + deltaY;
        
        // Bounds checking
        newWidth = Math.max(500, Math.min(newWidth, window.innerWidth - 40));
        newHeight = Math.max(380, Math.min(newHeight, window.innerHeight - 40));
        
        card.style.width = `${newWidth}px`;
        card.style.height = `${newHeight}px`;
        readerCardSize.width = newWidth;
        readerCardSize.height = newHeight;
        
        // Dynamically adjust workspace elements height (header+footer accounts for 130px)
        const workspace = document.getElementById('reader-workspace-layout');
        if (workspace) {
            workspace.style.height = `${newHeight - 130}px`;
        }
        
        // PDF elements layout adjustments
        const iframe = card.querySelector('iframe');
        if (iframe) {
            iframe.style.height = '100%';
            iframe.style.minHeight = '100%';
        }
        const obj = card.querySelector('object');
        if (obj) {
            obj.style.height = '100%';
            obj.style.minHeight = '100%';
        }
    });
    
    document.addEventListener('mouseup', () => {
        isResizing = false;
    });

    // Touch support for resizing on tablet viewports
    resizer.addEventListener('touchstart', (e) => {
        if (readerState !== 'floating') return;
        isResizing = true;
        startWidth = card.offsetWidth;
        startHeight = card.offsetHeight;
        
        const touch = e.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
        
        e.preventDefault();
        e.stopPropagation();
    });

    document.addEventListener('touchmove', (e) => {
        if (!isResizing) return;
        const touch = e.touches[0];
        
        const deltaX = touch.clientX - startX;
        const deltaY = touch.clientY - startY;
        
        let newWidth = startWidth + deltaX;
        let newHeight = startHeight + deltaY;
        
        newWidth = Math.max(500, Math.min(newWidth, window.innerWidth - 40));
        newHeight = Math.max(380, Math.min(newHeight, window.innerHeight - 40));
        
        card.style.width = `${newWidth}px`;
        card.style.height = `${newHeight}px`;
        readerCardSize.width = newWidth;
        readerCardSize.height = newHeight;
        
        const workspace = document.getElementById('reader-workspace-layout');
        if (workspace) {
            workspace.style.height = `${newHeight - 130}px`;
        }
    });

    document.addEventListener('touchend', () => {
        isResizing = false;
    });
}

// Expose E-Book upgraded control functions to window object
window.toggleReaderFloat = toggleReaderFloat;
window.minimizeReader = minimizeReader;
window.restoreReader = restoreReader;
window.switchReaderMobileTab = switchReaderMobileTab;
window.initReaderResizer = initReaderResizer;

