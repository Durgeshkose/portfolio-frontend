type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Durgesh Kose — Full Stack Developer Portfolio",
    fullName: "Durgesh Kose",
    email: "kosedurgesh@gmail.com",
  },
  hero: {
    name: "Durgesh Kose",
    p: [
      "Full Stack Java & MERN Developer",
      "Building AI-Powered Web Applications",
    ],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I am a Computer Science Engineering student with a strong passion for 
      software development and Artificial Intelligence. I specialize in Java, Spring Boot, 
      MERN Stack, and AI-powered applications. I enjoy transforming innovative ideas into 
      practical digital solutions with clean architecture, intuitive user experiences, and 
      scalable backend systems. Beyond coding, I continuously explore emerging technologies 
      like Agentic AI, Cloud Computing, Large Language Models, and System Design to become 
      a well-rounded Software Engineer.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    feedbacks: {
      p: "Why work with me",
      h2: "Strengths.",
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `Following projects showcase my skills and experience through
    real-world examples of my work. Each project is briefly described with
    links to code repositories. They reflect my ability to solve complex 
    problems, work with different technologies like Java, Spring Boot, 
    MERN Stack, and AI, and manage projects effectively.`,
    },
  },
};
