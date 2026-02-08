const { mockResources, mockResponses } = require('../utils/mockData');

const queryController = {
  askJiji(req, res) {
    try {
      const { query, userId } = req.body;
      
      if (!query || query.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Query is required'
        });
      }

      // Mock search
      const searchQuery = query.toLowerCase();
      let filteredResources = mockResources;
      
      if (searchQuery.includes('rag')) {
        filteredResources = mockResources.filter(r => r.topic === 'RAG');
      } else if (searchQuery.includes('machine learning') || searchQuery.includes('ml')) {
        filteredResources = mockResources.filter(r => r.topic === 'Machine Learning');
      } else if (searchQuery.includes('ai') || searchQuery.includes('artificial intelligence')) {
        filteredResources = mockResources.filter(r => r.tags.includes('AI'));
      }

      // Mock answer
      let answer = mockResponses.default;
      if (searchQuery.includes('rag')) {
        answer = mockResponses.rag;
      } else if (searchQuery.includes('machine learning') || searchQuery.includes('ml')) {
        answer = mockResponses['machine learning'];
      } else if (searchQuery.includes('ai') || searchQuery.includes('artificial intelligence')) {
        answer = mockResponses.ai;
      }

      // Format response
      const formattedResources = filteredResources.map(resource => ({
        id: resource.id,
        title: resource.title,
        type: resource.content_type,
        url: resource.file_url,
        description: resource.description,
        topic: resource.topic,
        difficulty: resource.difficulty_level,
        tags: resource.tags
      }));

      res.status(200).json({
        success: true,
        data: {
          answer,
          resources: formattedResources,
          queryId: `query-${Date.now()}`,
          userId: userId || 'anonymous-user',
          timestamp: new Date().toISOString()
        }
      });

    } catch (error) {
      console.error('Error in askJiji:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
};

module.exports = queryController;
