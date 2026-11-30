import React from "react";
import Header from "../Components/Header";
import CVTimeline from "../Components/CVTimeline";
import CardItem from "../Components/CardItem";
import CDC2025Paper from "../Files/CDC2025.pdf";
import GEECSANTS2026Poster from "../Files/GEECS_2026_Poster.pdf";
import GEECSANTS2026Award from "../Files/GEECSANTS_2026_Award.jpg";
import HonorListFall2020 from "../Images/01_Fall2020_Honor's_List_Diploma.png";
import HonorListSpring2021 from "../Images/02_Spring2021_Honor's_List_Diploma.png";
import HonorListFall2021 from "../Images/03_Fall2021_Honor's_List_Diploma.jpg";
import HonorListSpring2022 from "../Images/04_Spring2022_Honor's_List_Diploma.png";
import HonorListFall2022 from "../Images/05_Fall2022_Honor's_List_Diploma.png";
import HonorListSpring2023 from "../Images/06_Spring2023_Honor's_List_Diploma.png";
import SimulinkIntroCertificate from "../Images/ASME_Certificate_of_Participation_Introduction_to_Simulink.jpg";
import FacultyAwardCertificate from "../Images/Faculty_Award_for_Academic_Excellence.jpeg";
import GrandTechCertificate from "../Files/Grand_Tech_2023_Certificate_of_Attendance.pdf";
import IEEEXtremeCertificate from "../Files/IEEE_Xtreme_2022_Certificate_of_Participation.pdf";
import LebanonAIChallengeCertificate from "../Files/Lebanon_AI_&_IoT_Challenge_First_Place_Winner.pdf";
import MATLABOnrampCertificate from "../Files/MATLAB_Onramp_Course_Completion_Certificate.pdf";
import MentorCollectiveCertificate from "../Files/Mentor_Collective_Mentorship.pdf";
import MEPCertificate from "../Files/MEP FA26 Certificate.pdf";
import MSThesis from "../Files/MS_Thesis.pdf";
import Resume from "../Files/Riwa_Karam_Resume.pdf";
import AdditionalCertificate from "../Files/Riwa_Karam_2026_03_26.pdf";
import SimulinkOnrampCertificate from "../Files/Simulink_Onramp_Course_Completion_Certificate.pdf";
import SurveyPaper from "../Files/Survey.pdf";
import ZAKACertificate from "../Files/ZAKA_AI_Bootcamp.pdf";
import TROPaper from "../Files/TRO.pdf";
import ICRAPaper from "../Files/ICRA2026.pdf";

const ResourceLinks = ({ links }) => (
    <div className="publication-links vitae-resource-links">
        {links.map((link) => (
            <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                key={link.text}
            >
                {link.text}
            </a>
        ))}
    </div>
);

const Vitae = () => {
    const highlights = [
        {
            label: "Research Role",
            value: "PhD Candidate",
            detail: "Robot Ecology Lab · Electrical and Computer Engineering, UC Irvine",
        },
        {
            label: "Engineering Foundation",
            value: "Computer Engineering",
            detail: "Computer architecture, microcontrollers, and embedded systems",
        },
        {
            label: "Industry Experience",
            value: "ASML Internships",
            detail: "Mechatronics research, modeling, and machine learning",
        },
    ];

    const sections = [
        {
            id: "education",
            title: "Education",
            content: (
                <div className="card-section plain-card-lists">
                    <CardItem
                        title="Doctor of Philosophy, Electrical and Computer Engineering"
                        subtitle="University of California, Irvine | 09/2023 - Expected 06/2027"
                        description="Research in collaborative multi-agent systems, optimization, machine learning, ecology-inspired robotics, coverage control, formation control, and human-swarm interaction."
                        list={[
                            "Dissertation: Collaboration in Multi-Agent Systems: From Assignment to Learning",
                            "Lab: UCI Robot Ecology Lab",
                            "Advisors: Professor Magnus Egerstedt and Professor Yanning Shen",
                            "Clubs: Table Tennis, GEECS",
                        ]}
                    />
                    <CardItem
                        title="Master of Science, Electrical and Computer Engineering"
                        subtitle="University of California, Irvine | 09/2023 - 06/2025"
                        description="Thesis and Research-Based Master's Degree: courses, 
                        seminars, and thesis requirements. Research in formation control, 
                        human-swarm interaction, and applied computer vision."
                        list={[
                            "GPA: 3.97/4.00",
                            "Master Thesis Title: A Graphical Interface for Specifying and Establishing Multi-Robot Formations",
                            "Relevant Coursework: Optimization, Network Science, Control and Machine Learning, Quantum Computing.",
                        ]}
                    />
                    <CardItem
                        title="Bachelor of Science, Computer Engineering"
                        subtitle="University of Balamand, Al-Kurah | 08/2020 - 06/2023"
                        description="Completed a Bachelor's degree in Computer Engineering and graduated as valedictorian of class 2023. Worked on projects involving embedded systems, computer architecture, and complex engineering design."
                        list={[
                            "GPA: 3.90/4.00",
                            "Computer Engineering Class of 2023 Valedictorian",
                            "Activities: Varsity Volleyball Team, IEEE UoB Student Member",
                            "Graduation Project Title: Gamification of Virtual Reality Kitchen Scenarios",
                            "Relevant Coursework: Computer Architecture, Embedded Systems, Microcontrollers, Microprocessors, Operating Systems, Object-Oriented Programming, Cybersecurity, Signal Processing, Signals and Systems, Telecommunications, Probability for Engineers, Numerical Analysis, Linear Algebra, Differential Equations, Circuit Analysis, Electronics, and Programmable Logic Controllers.",
                        ]}
                    />
                    <CardItem
                        title="French & Lebanese Baccalaureates, General Sciences"
                        subtitle="Collège de la Sainte Famille Française Fanar | 09/2005 - 06/2020"
                        description="Graduated High School with both the French and the Lebanese Baccalaureates with High Distinction."
                        list={[
                            "GPA: 17.1/20",
                            "Activities: Volleyball Team Captain and Opposite Hitter, Ping-Pong Team, Gymnastics Team, Guides du Liban.",
                        ]}
                    />
                    <CardItem
                        title="Violin"
                        subtitle="Lebanese National Higher Conservatory of Music | 09/2011 - 06/2016"
                        description="Learned the art of playing the violin for 5 years by playing classical music from famous European artists, as well as taking courses in Music Theory, Solfège, and Harmonies."
                    />
                </div>
            ),
        },
        {
            id: "industry",
            title: "Industry Experience",
            content: (
                <div className="card-section plain-card-lists">
                    <CardItem
                        title="ASML, Inc."
                        subtitle="Mechatronics Research Engineer Intern"
                        description="June 2025 - September 2025 | Wilton, CT"
                        list={[
                            "Developed Bayesian hierarchical models in Python and PyMC to characterize performance drift and quantify uncertainty across machine lifetimes, supporting root-cause analysis.",
                            "Benchmarked decision trees, random forests, and regression models to investigate patterns associated with machine performance degradation.",
                            "Analyzed experimental data using principal component analysis, Markov chain Monte Carlo, and time-lag regression to characterize machine behavior and temporal dependencies.",
                        ]}
                    />
                    <CardItem
                        title="ASML, Inc."
                        subtitle="Mechatronics and Control Systems Engineer Intern"
                        description="June 2024 - September 2024 | Wilton, CT"
                        list={[
                            "Developed a Gaussian process regression model in Python and MATLAB to predict piezoelectric actuator force within ±2 N; contributed to an ASML invention.",
                            "Evaluated control hardware and test-stand optimization feasibility through electrical-circuit analysis and assessment of alternative hardware.",
                            "Automated and integrated MATLAB/Python testing workflows for mechatronics and software teams, reducing a 40-hour process to an overnight run.",
                        ]}
                    />
                    <CardItem
                        title="AviaPro Consulting Inc."
                        subtitle="Software Developer"
                        description={
                            <>
                                Co-op: June 2022 - August 2022 | Hybrid
                                <br />
                                Part-time: September 2022 - July 2023 | Remote
                            </>
                        }
                        list={[
                            "Developed several web applications using React.js and Node.js, migrating the company from Excel-based repositories to a streamlined interface with multiple interconnected databases and internal tools.",
                            "Applied software DevOps practices such as CI/CD, Infrastructure as Code, and Git.",
                            "Contributed to multiple full-stack web development projects as well as a solo full-stack web development project.",
                            "Started as a summer co-op and transitioned to part-time work in September 2022.",
                        ]}
                    />
                </div>
            ),
        },
        {
            id: "academic",
            title: "Academic Experience",
            content: (
                <div className="card-section plain-card-lists">
                    <CardItem
                        title="UCI Robot Ecology Lab"
                        subtitle="Graduate Student Researcher"
                        description="September 2023 - Present | Irvine, CA"
                        list={[
                            "Conducting research in collaborative multi-agent systems, optimization, machine learning, ecology robotics, coverage control, formation control, and human-swarm interaction under the supervision of Professors Magnus Egerstedt and Yanning Shen.",
                            "Built and maintained 34 differential-wheeled robots with lab teammates, including debugging, repair, system troubleshooting, and Vicon motion capture integration.",
                            "Published and presented a first-author regular paper at IEEE CDC 2025 in Rio de Janeiro, Brazil.",
                            "Presented research at ARM, Inc.’s Robotalk Series in Austin, TX, invited by Dr. Federico Pecora.",
                            "Presented research findings at the 45th SoCal Control Workshop at the University of California, San Diego.",
                            "Won the Software & Algorithms track at the 2026 UCI GEECS Annual Technology Showcase.",
                            "Presented a poster on the master's thesis at the 2025 UCI GEECS Annual Technology Showcase.",
                            "Mentored undergraduate student lab members and worked together on related projects.",
                            "Co-wrote the Robot Ecology Lab manual, including debugging processes, experiment tutorials, and Vicon system maintenance.",
                            "Conducted multiple lab tours with other lab members to more than 100 visitors, including live demonstrations of homogeneous robots in the Robotarium performing collaborative algorithms.",
                        ]}
                    />
                </div>
            ),
        },
        {
            id: "teaching",
            title: "Teaching Experience",
            content: (
                <div className="card-section plain-card-lists">
                    <CardItem
                        title="Self-Employed"
                        subtitle="Private Tutor"
                        description="May 2022 – August 2023 | Lebanon"
                        list={[
                            "Privately tutored peers at the University of Balamand, Al-Kurah in courses such as Programming (Python, MATLAB, C), Signals and Systems, Microcontrollers, Embedded Systems, and Computer Architecture.",
                            "Received highly positive feedback from tutored peers on teaching skills.",
                        ]}
                    />
                </div>
            ),
        },
        {
            id: "publications",
            title: "Publications",
            content: (
                <div className="card-section">
                    <CardItem
                        title="Freehand Sketching for End-User Programming of Robot Swarms"
                        organization="arXiv"
                        subtitle="arXiv preprint, submitted to IEEE ICRA 2027 | 2026"
                        description="Riwa Karam, Ian Kuo, and Magnus Egerstedt"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: ICRAPaper,
                                    text: "PDF",
                                },
                                {
                                    href: "https://doi.org/10.48550/arXiv.2609.11078",
                                    text: "DOI",
                                },
                                {
                                    href: "https://www.youtube.com/watch?v=iVbwI8mktBI",
                                    text: "Experiments Video",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="Learning Altruistic Collaboration in Heterogeneous Multi-Team Systems"
                        subtitle="arXiv preprint, under review in IEEE Transactions on Robotics (second round) | 2026"
                        description="Riwa Karam, Ruoyu Lin, Brooks A. Butler, and Magnus Egerstedt"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: TROPaper,
                                    text: "PDF",
                                },
                                {
                                    href: "https://doi.org/10.48550/arXiv.2605.21723",
                                    text: "DOI",
                                },
                                {
                                    href: "https://youtu.be/kgdDk6tI5J8",
                                    text: "Experiments Video",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="Collaboration in Multi-Robot Systems: Taxonomy and Survey of Frameworks for Collaboration"
                        subtitle="arXiv preprint, under review in IEEE Control Systems Magazine (second round) | 2026"
                        description="Riwa Karam, Alexander A. Nguyen, Ruoyu Lin, David R. Martin, Diana Morales, Brooks A. Butler, and Magnus Egerstedt"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: SurveyPaper,
                                    text: "PDF",
                                },
                                {
                                    href: "https://doi.org/10.48550/arXiv.2603.23898",
                                    text: "DOI",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="Resource Allocation for Multi-Team Collaboration Based on Hamilton's Rule"
                        subtitle="IEEE 64th Conference on Decision and Control (CDC) | 2025"
                        description="Riwa Karam, Ruoyu Lin, Brooks A. Butler, and Magnus Egerstedt. Rio de Janeiro, Brazil, pp. 6891-6898."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: CDC2025Paper,
                                    text: "PDF",
                                },
                                {
                                    href: "https://doi.org/10.1109/CDC57313.2025.11312845",
                                    text: "DOI",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="A Graphical Interface for Specifying and Establishing Multi-Robot Formations"
                        subtitle="M.S. Thesis, University of California, Irvine | 2025"
                        description="Riwa Karam"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: MSThesis,
                                    text: "PDF",
                                },
                                {
                                    href: "https://escholarship.org/uc/item/25p8p0kq",
                                    text: "Official Record",
                                },
                            ]}
                        />
                    </CardItem>
                </div>
            ),
        },
        {
            id: "review-activity",
            title: "Review Activity",
            content: (
                <div className="card-section">
                    <CardItem
                        title="Journal Reviews"
                        list={[
                            "IEEE Robotics and Automation Letters (RA-L) — 2026",
                            "IEEE Transactions on Industrial Electronics (TIE) — 2026",
                        ]}
                    />
                    <CardItem
                        title="Conference Reviews"
                        list={[
                            "IEEE Conference on Decision and Control (CDC) — 2026",
                            "IEEE International Conference on Robotics and Automation (ICRA) — 2026",
                        ]}
                    />
                </div>
            ),
        },
        {
            id: "awards",
            title: "Fellowships and Awards",
            content: (
                <div className="card-section">
                    <CardItem
                        title="Henry Samueli Travel Award Fellowship"
                        subtitle="University of California, Irvine | November 18, 2026"
                        description="$2,500 fellowship awarded in recognition of academic excellence, strong research progress, and good academic standing."
                    />
                    <CardItem
                        title="GEECS Annual Tech Showcase Winner"
                        subtitle="Software & Algorithms Track | University of California, Irvine | Jun 2026"
                        description="First place, with a $1,000 travel award to support conference attendance and related academic travel."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: GEECSANTS2026Award,
                                    text: "Award Image",
                                },
                                {
                                    href: GEECSANTS2026Poster,
                                    text: "Poster PDF",
                                },
                                {
                                    href: "https://geecs.eng.uci.edu/geecsants2026/",
                                    text: "Showcase Website",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="UCI EECS Department Fellowship"
                        subtitle="Electrical Engineering and Computer Science Department at the University of California, Irvine"
                        list={["Winter 2025", "Fall 2024", "Fall 2023"]}
                    />

                    <CardItem
                        title="Faculty Award for Academic Excellence"
                        subtitle="Faculty of Engineering at the University of Balamand | July 26, 2023"
                        description="Recipient of the Faculty Excellent Achievement Award for obtaining the highest GPA among all graduating computer engineering undergraduate students of class 2023."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: FacultyAwardCertificate,
                                    text: "Award Image",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="IEEE GrandTech Competition First Prize Winner"
                        subtitle="IEEE Computer Society | June 3, 2023"
                        description="Won first prize in the IEEE GrandTech competition, earning admission to the ZAKA AI Bootcamp held in August 2023."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: GrandTechCertificate,
                                    text: "Event Attendance Certificate",
                                },
                                {
                                    href: ZAKACertificate,
                                    text: "Bootcamp Certificate",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="Dean's Honor List"
                        subtitle="University of Balamand, Faculty of Engineering | August 2020 - June 2023"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: HonorListFall2020,
                                    text: "Fall 2020",
                                },
                                {
                                    href: HonorListSpring2021,
                                    text: "Spring 2021",
                                },
                                {
                                    href: HonorListFall2021,
                                    text: "Fall 2021",
                                },
                                {
                                    href: HonorListSpring2022,
                                    text: "Spring 2022",
                                },
                                {
                                    href: HonorListFall2022,
                                    text: "Fall 2022",
                                },
                                {
                                    href: HonorListSpring2023,
                                    text: "Spring 2023",
                                },
                            ]}
                        />
                    </CardItem>
                </div>
            ),
        },
        {
            id: "media-coverage",
            title: "Media Coverage",
            content: (
                <div className="card-section">
                    <CardItem
                        title="UCI Robot Ecology Lab inspired by nature"
                        subtitle="Los Angeles Times / Daily Pilot | April 29, 2025"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://www.latimes.com/socal/daily-pilot/entertainment/story/2025-04-29/uci-robot-ecology-lab-inspired-by-nature",
                                    text: "Read the feature",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="UOB Students Win the Lebanon IoT and AI Challenge"
                        subtitle="University of Balamand News | September 28, 2021"
                        description="University coverage of the team win with Dana Abi Badra and Tiya Jreije, advised by Dr. Walid Karam."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://www.balamand.edu.lb/news/AllNews/Pages/Details.aspx?FilterField1=ID&FilterValue1=204",
                                    text: "Read the announcement",
                                },
                            ]}
                        />
                    </CardItem>
                </div>
            ),
        },
        {
            id: "volunteering",
            title: "Volunteering",
            content: (
                <div className="card-section">
                    <CardItem
                        title="UCI GEECS"
                        subtitle="Web Content Manager | June 2026 - Present"
                        description="Managing and maintaining web content for the Society of Graduate Electrical Engineers and Computer Scientists at UC Irvine."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://geecs.eng.uci.edu/",
                                    text: "Website",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="IEEE CSS NextCom"
                        subtitle="General Activities Committee Member | March 2026 - Present"
                        description="Contributing to activities that support students, early career researchers, and young professionals in the IEEE Control Systems Society community."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://sites.google.com/view/css-nextcom",
                                    text: "Website",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="CPS-IoT Week 2025"
                        subtitle="Student Volunteer | May 5-9, 2025 | University of California, Irvine"
                        description="Supported registration, poster sessions, attendee logistics, and event operations."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://cps-iot-week2025.ics.uci.edu",
                                    text: "Website",
                                },
                            ]}
                        />
                    </CardItem>
                </div>
            ),
        },
        {
            id: "skills",
            title: "Skills",
            content: (
                <div className="card-section">
                    <CardItem
                        title="Programming Languages and Libraries"
                        list={[
                            "Python",
                            "MATLAB",
                            "Scikit-learn",
                            "PyTorch",
                            "Keras",
                            "NumPy",
                            "Pandas",
                            "Matplotlib",
                            "Shell Scripting",
                            "PyMC",
                            "C",
                            "Java",
                            "C#",
                        ]}
                    />
                    <CardItem
                        title="Computer Engineering and Robot Hardware"
                        list={[
                            "Computer Architecture",
                            "Microcontrollers",
                            "Embedded Systems",
                            "Electrical-Circuit Analysis",
                            "Robotarium",
                            "Vicon Motion Capture",
                            "Robot Assembly and Debugging",
                        ]}
                    />
                    <CardItem
                        title="Robotics, Machine Learning and Optimization"
                        list={[
                            "Multi-Agent Collaboration",
                            "Resource Allocation",
                            "Decentralized Decision-Making",
                            "Human-Swarm Interaction",
                            "Graph Neural Networks",
                            "Bayesian Inference",
                            "Gaussian Process Regression",
                            "Mixed-Integer Linear Programming",
                        ]}
                    />
                    <CardItem
                        title="Other Tools and Technologies"
                        list={[
                            "Git",
                            "GitHub",
                            "LaTeX",
                            "Simulink",
                            "Visual Studio Code",
                            "Unity",
                            "Microsoft Tools",
                            "Google Tools",
                        ]}
                    />
                    <CardItem
                        title="Soft Skills"
                        list={[
                            "Research",
                            "Critical thinking",
                            "Time management",
                            "Verbal communication",
                            "Written communication",
                        ]}
                    />
                </div>
            ),
        },
        {
            id: "certifications",
            title: "Licenses and Certifications",
            content: (
                <div className="card-section">
                    <CardItem
                        title="Mentoring Excellence Certificate Program (MEP)"
                        organization="UCI"
                        subtitle="University of California, Irvine, Graduate Division | November 24, 2026"
                        description="Completed the Mentoring Excellence Certificate Program, complementing my work mentoring fellow graduate students in UCI’s Electrical Engineering and Computer Science (EECS) department."
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: MEPCertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="Mentor Collective DE&I"
                        subtitle="Mentor Collective | Issued Mar 2026"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://learning.mentorcollective.org/certificates/6emjmh672f",
                                    text: "Credential",
                                },
                                {
                                    href: AdditionalCertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="Mentor Collective Mentorship"
                        subtitle="Mentor Collective | Issued Jun 2025"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://learning.mentorcollective.org/certificates/vadblhvymk",
                                    text: "Credential",
                                },
                                {
                                    href: MentorCollectiveCertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="ZAKA AI Bootcamp"
                        subtitle="ZAKA | August 2023"
                        description="Awarded admission for winning the challenge at IEEE Grand Tech on June 3, 2023. Certificate issued September 2023."
                        list={[
                            "Artificial Intelligence",
                            "Computer Vision",
                            "Machine Learning",
                            "Natural Language Processing",
                            "Deep Learning",
                            "Data Science",
                            "Time Series Analysis",
                        ]}
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://academy.zaka.ai/certificates/e1l4bhnvmt",
                                    text: "Credential",
                                },
                                {
                                    href: ZAKACertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="IEEE Grand Tech 2023 Certification of Attendance"
                        subtitle="IEEE Computer Society | Attended June 3, 2023"
                        list={["Virtual Reality", "Metaverse"]}
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: GrandTechCertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="IEEE Xtreme 2022 Certificate of Participation"
                        subtitle="IEEE | Issued Oct 2022"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: IEEEXtremeCertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="Introduction to Simulink"
                        subtitle="ASME University of Balamand Student Section | Issued May 2022"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: SimulinkIntroCertificate,
                                    text: "Certificate Image",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="First Place Winner in the Lebanon IoT & AI Challenge 2021"
                        subtitle="Arab IoT & AI Challenge | Issued Nov 2021"
                        description="1st out of 12 teams"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: LebanonAIChallengeCertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="Simulink Onramp"
                        subtitle="Mathworks | Issued Apr 2021"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=283c4d72-976f-4871-82d9-7db96fbd10b8&",
                                    text: "Credential",
                                },
                                {
                                    href: SimulinkOnrampCertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                    <CardItem
                        title="MATLAB Onramp"
                        subtitle="Mathworks | Issued Feb 2021"
                    >
                        <ResourceLinks
                            links={[
                                {
                                    href: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=925bb2c8-0edd-40c8-a553-c820856b3b0f&",
                                    text: "Credential",
                                },
                                {
                                    href: MATLABOnrampCertificate,
                                    text: "Certificate PDF",
                                },
                            ]}
                        />
                    </CardItem>
                </div>
            ),
        },
        {
            id: "standardized-tests",
            title: "Standardized Tests",
            content: (
                <div className="card-section">
                    <CardItem
                        title="IELTS Academic"
                        subtitle="Beirut | Issued Sep 2022 - Expired Sep 2024"
                        list={[
                            "Score: 8.0/9.0",
                            "Listening: 9.0",
                            "Reading: 8.0",
                            "Writing: 6.5",
                            "Speaking: 7.5",
                        ]}
                    />
                    <CardItem
                        title="SAT"
                        subtitle="Beirut | Issued Dec 2018"
                        list={[
                            "Score: 1300/1600",
                            "Evidence-Based Reading and Writing Score: 610/800",
                            "Math Score: 690/800",
                        ]}
                    />
                </div>
            ),
        },
        {
            id: "languages",
            title: "Languages",
            content: (
                <div className="card-section">
                    <CardItem title="Arabic" description="Native language" />
                    <CardItem
                        title="French"
                        description="Full professional proficiency"
                    />
                    <CardItem
                        title="English"
                        description="Full professional proficiency"
                    />
                    <CardItem
                        title="Spanish"
                        description="Elementary proficiency (CEFR A2)"
                    />
                </div>
            ),
        },
        {
            id: "organizations",
            title: "Organizations",
            content: (
                <div className="card-section">
                    <CardItem
                        title="Graduate Student Member, IEEE"
                        subtitle="05/2022 - Present"
                        list={[
                            "Computer Society",
                            "Women In Engineering",
                            "Controls System Society",
                            "Robotics and Automation Society",
                        ]}
                    />

                    <CardItem
                        title="Les Guides du Liban"
                        subtitle="09/2009 - 08/2015"
                        list={["Girl Scout", "Team Leader", "Member"]}
                    />
                </div>
            ),
        },
        {
            id: "interests-and-hobbies",
            title: "Interests and Hobbies",
            content: (
                <div className="card-section">
                    <CardItem
                        list={[
                            "Volleyball",
                            "Ping-Pong",
                            "Running",
                            "Gymnastics",
                            "Biking",
                            "Surfing",
                            "Swimming",
                            "Music",
                            "Board Games",
                            "Reading Books",
                            "Watching Movies",
                            "Learning Languages",
                        ]}
                    />
                </div>
            ),
        },
    ];

    return (
        <main className="page-shell" id="main-content" tabIndex={-1}>
            <Header compact />
            <section className="section-intro vitae-intro">
                <div>
                    <p className="section-kicker">Curriculum Vitae</p>
                    <h2>Academic training, research, and professional work.</h2>
                    <p>
                        A structured overview of education, research, industry
                        experience, publications, awards, and skills.
                    </p>
                </div>
                <a
                    className="button-secondary"
                    href={Resume}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Download PDF
                </a>
            </section>

            <section className="vitae-highlight-grid">
                {highlights.map((item) => (
                    <article className="vitae-highlight-card" key={item.label}>
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                        <p>{item.detail}</p>
                    </article>
                ))}
            </section>

            <section className="vitae-content">
                <div className="section-heading-row">
                    <div>
                        <p className="section-kicker">Details</p>
                        <h2>Full CV</h2>
                    </div>
                </div>
                <CVTimeline sections={sections} />
            </section>
        </main>
    );
};

export default Vitae;
