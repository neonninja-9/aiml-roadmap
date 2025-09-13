import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const detailedRoadmap = [
  {
    phase: "Phase 0 — Linux Dev Setup",
    description: "Make your Linux environment friction-free for ML development.",
    tasks: [
      "Install build-essential, git, curl, docker",
      "Set up zsh (oh-my-zsh) + tmux + VS Code / Neovim",
      "Configure pyenv or conda for Python versions",
      "Install NVIDIA drivers + nvidia-docker (if GPU available)",
      "Create dotfiles repo and set global git config",
    ],
  },
  {
    phase: "Phase 1 — Foundations (0–6 mo)",
    description: "Math, Python, and core CS skills to reproduce papers and build systems.",
    tasks: [
      "Linear Algebra: vectors, matrices, eigenvalues",
      "Probability & Statistics: distributions, Bayes, hypothesis testing",
      "Calculus: derivatives, gradients, chain rule",
      "Python: type hints, typing, modern packaging (poetry)",
      "Data stacks: NumPy, Pandas, Matplotlib, Jupyter",
      "DSA basics: arrays, linked lists, trees, graphs, sorting",
      "Mini project: Implement logistic regression from scratch",
    ],
  },
  {
    phase: "Phase 2 — Machine Learning & Deep Learning (6–18 mo)",
    description: "Train models, understand architectures, and ship simple ML products.",
    tasks: [
      "Scikit-learn: pipelines, cross-validation, model selection",
      "Gradient-based ML: backprop intuition, optimizers",
      "PyTorch basics: tensors, autograd, nn.Module",
      "Architectures: CNNs, RNNs, Attention, Transformers",
      "Transfer learning: fine-tuning, LoRA/adapters",
      "Experiment tracking: W&B or MLflow",
      "Project: Train a CNN and deploy with FastAPI + Docker",
    ],
  },
  {
    phase: "Phase 3 — Productization & MLOps (18–30 mo)",
    description: "Move models into production with observability and CI/CD.",
    tasks: [
      "Dockerize training & inference workflows",
      "Model registry: MLflow or Hugging Face Hub",
      "CI/CD: GitHub Actions for tests & builds",
      "Serving: Triton / ONNX Runtime / FastAPI + Gunicorn",
      "Monitoring: Prometheus + Grafana, logs, drift detection",
      "Data pipelines: Airflow / Prefect, data validation with Great Expectations",
    ],
  },
  {
    phase: "Phase 4 — Specialization & Scaling (30+ mo)",
    description: "Choose a rare combination of skills to command premium pay.",
    tasks: [
      "LLM systems: quantization, distillation, low-latency serving",
      "Distributed training: DDP, Horovod, multi-node scaling",
      "Privacy & Security: federated learning, differential privacy",
      "RL & simulation: policy gradients, sim-to-real",
      "OSS / Research: publish a benchmark, maintain a library",
      "Capstone: Build a multi-tenant LLM serving platform",
    ],
  },
];

export default function App() {
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("aiml-roadmap-progress")) || {};
    } catch (e) {
      return {};
    }
  });
  const [openPhase, setOpenPhase] = useState(0);

  useEffect(() => {
    localStorage.setItem("aiml-roadmap-progress", JSON.stringify(progress));
  }, [progress]);

  const toggleTask = (phaseIndex, taskIndex) => {
    const key = `${phaseIndex}-${taskIndex}`;
    setProgress((p) => ({ ...p, [key]: !p[key] }));
  };

  const togglePhaseOpen = (i) => setOpenPhase((prev) => (prev === i ? -1 : i));

  const calcPhaseStats = (phaseIndex) => {
    const tasks = detailedRoadmap[phaseIndex].tasks;
    const total = tasks.length;
    const done = tasks.filter((_, ti) => progress[`${phaseIndex}-${ti}`]).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    return { done, total, percent };
  };

  const calcGlobal = () => {
    const totals = detailedRoadmap.reduce((acc, _, i) => {
      const { done, total } = calcPhaseStats(i);
      return { done: acc.done + done, total: acc.total + total };
    }, { done: 0, total: 0 });
    const percent = totals.total === 0 ? 0 : Math.round((totals.done / totals.total) * 100);
    return { ...totals, percent };
  };

  const global = calcGlobal();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-center mb-2">AI/ML Roadmap Tracker</h1>
          <p className="text-center text-sm text-gray-600 mb-4">
            Interactive roadmap with progress saved to your browser. Built for Linux-first engineers.
          </p>
          <div className="bg-white shadow rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-medium text-gray-700">Overall Progress</div>
              <div className="text-sm text-gray-500">{global.done} / {global.total}</div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="h-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                style={{ width: `${global.percent}%` }}
              />
            </div>
            <div className="text-right text-xs text-gray-500 mt-2">{global.percent}% complete</div>
          </div>
        </header>

        <main className="space-y-4">
          {detailedRoadmap.map((phase, i) => {
            const stats = calcPhaseStats(i);
            const isOpen = openPhase === i;
            return (
              <div key={phase.phase} className="bg-white rounded-2xl shadow-md overflow-hidden">
                <button
                  onClick={() => togglePhaseOpen(i)}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 focus:outline-none"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 rounded-full bg-indigo-500 mt-1"></div>
                    <div>
                      <div className="text-lg font-semibold">{phase.phase}</div>
                      <div className="text-sm text-gray-500">{phase.description}</div>
                      <div className="text-xs text-gray-400 mt-1">{stats.done} / {stats.total} tasks • {stats.percent}%</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-40 hidden sm:block">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="h-2 rounded-full bg-indigo-500 transition-all" style={{ width: `${stats.percent}%` }} />
                      </div>
                    </div>
                    <svg className={`w-6 h-6 transform transition-transform ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 9l6 6 6-6" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="px-4 pb-4"
                    >
                      <div className="border-t border-gray-100 pt-4 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {detailedRoadmap[i].tasks.map((task, ti) => {
                            const key = `${i}-${ti}`;
                            const done = !!progress[key];
                            return (
                              <label key={key} className={`flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer border ${done ? "border-indigo-100 bg-indigo-50" : "border-transparent"}`}>
                                <input
                                  type="checkbox"
                                  checked={done}
                                  onChange={() => toggleTask(i, ti)}
                                  className="mt-1 w-5 h-5"
                                />
                                <div className="text-sm">
                                  <div className={`font-medium ${done ? "text-gray-500 line-through" : "text-gray-800"}`}>{task}</div>
                                  <div className="text-xs text-gray-400 mt-1">{done ? "Completed" : "Not done"}</div>
                                </div>
                              </label>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="text-sm text-gray-500">Phase progress: {stats.percent}%</div>
                          <div>
                            <button
                              onClick={() => {
                                // mark all done
                                const updates = {};
                                detailedRoadmap[i].tasks.forEach((_, ti) => updates[`${i}-${ti}`] = true);
                                setProgress((p) => ({ ...p, ...updates }));
                              }}
                              className="text-sm px-3 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                            >
                              Mark all done
                            </button>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </main>

        <footer className="mt-6 text-center text-xs text-gray-500">
          Built for Linux-first engineers • Progress stored in your browser.
        </footer>
      </div>
    </div>
  );
}
