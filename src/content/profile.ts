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
      impact: "31% faster resolution",
      tags: ["RAG", "LLMs", "Python", "Vector search"],
    },
    {
      id: "intent-classifier",
      category: "NLP model",
      title: "Intent Classification System",
      summary:
        "Fine-tuned and evaluated a DistilBERT model, then deployed it behind a low-latency REST API for production intent routing.",
      impact: "0.81 → 0.91 F1",
      tags: ["DistilBERT", "Hugging Face", "FastAPI", "MLflow"],
    },
    {
      id: "recommendation-engine",
      category: "Recommendation system",
      title: "Two-Tower Recommender",
      summary:
        "Developed a two-tower recommendation model and designed an experiment to measure its impact on user engagement.",
      impact: "+12% click-through",
      tags: ["PyTorch", "Spark", "A/B testing", "Kubernetes"],
    },
    {
      id: "ticket-summarizer",
      category: "Open-source project",
      title: "Support-Ticket Summarizer",
      summary:
        "Created an open-source tool that transforms lengthy support conversations into concise, actionable summaries.",
      impact: "450 GitHub stars",
      tags: ["T5", "Python", "FastAPI", "Open source"],
    },
  ],
  experience: [],
  education: [],
};
