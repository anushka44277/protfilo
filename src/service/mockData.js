let profileData = {
    personalInfo: {
        name: 'Anushka',
        title: 'Human',
        email: 'anu@gmail.com',
        phone: '+977 9840000000',
        location: 'Kathmandu, Nepal',
        bio: 'Passionate software engineer with a strong foundation in full-stack development. Currently pursuing a Bachelor of Computer Application degree, I am eager to apply my skills in real-world projects and contribute to innovative solutions. I have experience working with React, Spring Boot, and MySQL, and I am always looking to learn new technologies and improve my craft.',
        profilePicture: 'https://via.placeholder.com/200x200/4A90E2/FFFFFF?text=A'
    },
    education: [
        {
            id: 1,
            degree: 'Bachelor of Computer Application',
            institution: 'Tribhuvan University, Nepal',
            year: '2022 - present',
            description: 'Still studying and working on personal projects to enhance my skills.'
        }
    ],
    workExperience: [
        {
            id: 1,
            company: 'No Experience Yet',
            position: 'Student',
            duration: 'Currently Learning',
            description: 'No work experience yet.',
            location: 'Kathmandu, Nepal'
        }
    ],
    projects: [
        {
            id: 1,
            name: 'E-Commerce Platform',
            description: 'A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
            technologies: ['React', 'SpringBoot', 'MySQL'],
            link: 'https://github.com/anushka/ecommerce',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop'
        },
        {
            id: 2,
            name: 'Personal Expense Tracker',
            description: 'A web application to track personal expenses with categories, budgets, and monthly reports.',
            technologies: ['React', 'Node.js', 'MongoDB'],
            link: 'https://github.com/anushka/expense-tracker',
            image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop'
        },
        {
            id: 3,
            name: 'Home Recipe App',
            description: 'A recipe sharing platform where users can discover, save, and share their favorite recipes.',
            technologies: ['React', 'Javascript', 'MySQL'],
            link: 'https://github.com/anushka/recipe-app',
            image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop'
        }
    ],
    hobbies: [
        {
            id: 1,
            name: 'Photography',
            description: 'Passionate about landscape and street photography. Love capturing moments and telling stories through images.',
            icon: '📷'
        },
        {
            id: 2,
            name: 'Reading',
            description: 'Avid reader of technology books, science fiction, and biographies. Always learning something new.',
            icon: '📚'
        },
        {
            id: 3,
            name: 'Hiking',
            description: 'Enjoy exploring nature trails and mountains. Great way to stay active and clear the mind.',
            icon: '⛰️'
        },
        {
            id: 4,
            name: 'Open Source',
            description: 'Contributing to open source projects and building tools that help the developer community.',
            icon: '💻'
        }
    ]
}

export const mockAPI = {
    getProfile() {
        return { ...profileData };
    }
}