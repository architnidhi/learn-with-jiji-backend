const mockResources = [
  {
    id: '1',
    title: 'Introduction to RAG',
    description: 'Comprehensive presentation on Retrieval-Augmented Generation',
    content_type: 'ppt',
    file_url: 'https://example.com/rag-intro.pptx',
    storage_path: 'resources/rag-intro.pptx',
    tags: ['AI', 'RAG', 'Machine Learning'],
    topic: 'RAG',
    difficulty_level: 'beginner'
  },
  {
    id: '2',
    title: 'Machine Learning Fundamentals',
    description: 'Video lecture covering ML basics',
    content_type: 'video', 
    file_url: 'https://example.com/ml-basics.mp4',
    storage_path: 'resources/ml-basics.mp4',
    tags: ['Machine Learning', 'AI', 'Basics'],
    topic: 'Machine Learning',
    difficulty_level: 'beginner'
  },
  {
    id: '3',
    title: 'Prompt Engineering Guide',
    description: 'Best practices for AI prompting',
    content_type: 'article',
    file_url: 'https://example.com/prompt-guide.pdf',
    storage_path: 'resources/prompt-guide.pdf',
    tags: ['AI', 'Prompting', 'Best Practices'],
    topic: 'Prompt Engineering',
    difficulty_level: 'intermediate'
  }
];

const mockResponses = {
  'rag': 'RAG (Retrieval-Augmented Generation) combines information retrieval with language models for accurate answers.',
  'machine learning': 'Machine Learning enables systems to learn from data without explicit programming.',
  'ai': 'Artificial Intelligence refers to machines designed to mimic human intelligence.',
  'default': 'Based on your query, here are relevant learning resources.'
};

module.exports = { mockResources, mockResponses };
