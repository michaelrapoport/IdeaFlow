# PatentIdeaFlow

PatentIdeaFlow is an AI-powered web application designed to help inventors, entrepreneurs, and creators refine their nascent ideas into more robust, defensible concepts. Leveraging the power of generative AI, this tool guides users through a cyclical process of analysis, problem-solving, and refinement.

The application uses an "agentic" approach at each step, where the AI actively uses knowledge-gathering tools (like web, patent, and academic searches) to provide deep, context-aware insights.

## Features

- **AI-Powered Refinement Cycle**: Start with a simple idea and let the AI guide you through identifying problems, brainstorming solutions, and analyzing tradeoffs.
- **Agentic AI**: At every stage, the AI uses search tools to ground its analysis in real-world data, including existing patents, products, and academic research.
- **Dynamic Scoring**: AI-generated "Impact" and "Novelty" scores help you prioritize problems and solutions effectively.
- **Interactive Workflow**: Add your own custom problems, edit AI-generated suggestions, and choose which paths to explore.
- **Apply & Continue**: Seamlessly integrate the outcomes of your analysis back into your core idea, creating a continuous refinement loop.
- **Patent Summary Generation**: Once you're satisfied with your refined idea, the AI can generate a draft patent summary, including a title, abstract, background, and summary of the invention.
- **Contextual Explanations**: Select any word or phrase within the application to get an AI-powered definition or detailed explanation.
- **Dynamic Visualization**: A generative art background that changes based on the current step of the refinement process.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI/Generative**: [Google's Genkit](https://firebase.google.com/docs/genkit)
- **UI**: [React](https://react.dev/), [ShadCN UI](https://ui.shadcn.com/), [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Three.js](https://threejs.org/)

## Getting Started

Follow these steps to get the application running locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- An API key for Google's Generative AI.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```

### Running the Application

This project requires two processes to run concurrently: the Next.js frontend and the Genkit AI flows.

1.  **Start the Genkit flows:**
    Open a terminal and run:
    ```bash
    npm run genkit:watch
    ```
    This will start the Genkit development server and watch for changes in your AI flows.

2.  **Start the Next.js application:**
    Open a second terminal and run:
    ```bash
    npm run dev
    ```

The application will now be available at `http://localhost:9002`.
