import type { Profile } from "@/lib/types";

export const profile: Profile = {
  name: "Liam Feiz",
  role: "AI Evaluator | Machine Learning Engineer | AI Model Quality Analyst",
  location: "Dallas, TX",
  email: "liamfeiz@protonmail.com",
  phone: "+1 817 779 4073",
  summary:
    "Machine Learning Engineer with 5 years of experience developing, evaluating, and deploying production machine learning systems across NLP, recommendation systems, and forecasting. Experienced with Python, PyTorch, TensorFlow, Hugging Face, RAG pipelines, and MLOps infrastructure.",
  nav: [
    { href: "#work", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ],
  skills: [
    {
      label: "AI & Evaluation",
      items: ["Model performance evaluation", "F1, precision & recall", "A/B testing", "Error analysis", "Model monitoring"],
    },
    {
      label: "Languages & Data",
      items: ["Python", "SQL", "Java", "Pandas", "Apache Spark", "Snowflake", "dbt"],
    },
    {
      label: "Machine Learning",
      items: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face Transformers", "XGBoost"],
    },
    {
      label: "LLM & Generative AI",
      items: ["Prompt engineering", "RAG pipelines", "LoRA fine-tuning", "FAISS", "Pinecone"],
    },
    {
      label: "MLOps & Cloud",
      items: ["AWS SageMaker", "S3", "Lambda", "Docker", "Kubernetes", "MLflow", "Airflow", "GitHub Actions"],
    },
  ],
  featuredWork: [
    {
      id: "rag-support-assistant",
      category: "LLM application",
      title: "RAG Support Assistant",
      summary:
        "Built an internal retrieval-augmented assistant that grounds answers in organizational knowledge and accelerates support workflows.",
      images: [
        "/projects/rag-support-assistant-1.webp",
        "/projects/rag-support-assistant-2.webp",
      ],
      duration: "6 months",
      result: "31% faster ticket resolution",
      tags: ["RAG", "LLMs", "Python", "Vector search"],
    },
    {
      id: "intent-classifier",
      category: "NLP model",
      title: "Intent Classification System",
      summary:
        "Fine-tuned and evaluated a DistilBERT model, then deployed it behind a low-latency REST API for production intent routing.",
      images: [
        "/projects/intent-classifier-1.webp",
        "/projects/intent-classifier-2.webp",
      ],
      duration: "4 months",
      result: "F1 improved from 0.81 to 0.91",
      tags: ["DistilBERT", "Hugging Face", "FastAPI", "MLflow"],
    },
    {
      id: "recommendation-engine",
      category: "Recommendation system",
      title: "Two-Tower Recommender",
      summary:
        "Developed a two-tower recommendation model and designed an experiment to measure its impact on user engagement.",
      images: [
        "/projects/two-tower-recommender-1.webp",
        "/projects/two-tower-recommender-2.webp",
      ],
      duration: "5 months",
      result: "+12% click-through in A/B test",
      tags: ["PyTorch", "Spark", "A/B testing", "Kubernetes"],
    },
    {
      id: "ticket-summarizer",
      category: "Open-source project",
      title: "Support-Ticket Summarizer",
      summary:
        "Created an open-source tool that transforms lengthy support conversations into concise, actionable summaries.",
      images: [
        "/projects/support-ticket-summarizer-1.webp",
        "/projects/support-ticket-summarizer-2.webp",
      ],
      duration: "3 months",
      result: "450 GitHub stars and 3 teams adopted",
      tags: ["T5", "Python", "FastAPI", "Open source"],
    },
  ],
  experience: [],
  education: [],
};
