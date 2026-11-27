// Proyectos del portfolio. Para agregar uno, sumá un objeto acá (lo dibuja sections/projects.js).
// tech: nombres de archivo dentro de img/skills/
export const projects = [
    {
        name: 'Dynamic RAG',
        image: 'img/projects/dynamic-rag.png',
        web: 'https://dynamic-rag-five.vercel.app/',
        github: 'https://github.com/AugustoSoria/dynamic-rag',
        tech: ['react.png', 'python.png', 'fastapi.png', 'aws.svg'],
        description: {
            es: 'Chat con tus PDFs (RAG): respuestas en streaming que citan la página exacta, búsqueda híbrida (embeddings + BM25) y LLM en Groq. Deploy en AWS.',
            en: 'Chat with your PDFs (RAG): streamed answers citing the exact page, hybrid search (embeddings + BM25) and an LLM on Groq. Deployed on AWS.',
        },
    },
    {
        name: 'Cineears',
        image: 'img/projects/cineears.png',
        web: 'https://cineears.vercel.app/',
        github: '',
        tech: ['nextjsw.png', 'python.png', 'fastapi.png'],
        className: 'news-card',
        description: {
            es: 'Next.js 14 con SSR para practicar el listening del inglés. Asistente Clippy como microfrontend conectado a un microservicio hecho con Python y FastAPI.',
            en: 'Next.js 14 app with SSR to practice English listening. Clippy assistant as a microfrontend connected to a microservice built with Python and FastAPI.',
        },
    },
    {
        name: 'Resumidor de artículos',
        image: 'img/projects/articulos-resumidor.png',
        web: 'https://d23eskyaokxzzr.cloudfront.net/',
        github: 'https://github.com/AugustoSoria/articulos_resumidor',
        tech: ['nextjsw.png', 'aws.svg'],
        description: {
            es: 'Resumidor con IA: Next.js en S3/CloudFront, API serverless (Lambda, API Gateway, DynamoDB) y Claude en Bedrock. Infra con SAM.',
            en: 'AI summarizer: Next.js on S3/CloudFront, serverless API (Lambda, API Gateway, DynamoDB) and Claude on Bedrock. Infra with SAM.',
        },
    },
]
