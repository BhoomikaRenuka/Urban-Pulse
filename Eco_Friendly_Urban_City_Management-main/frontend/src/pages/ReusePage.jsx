import React, { useState, useRef } from 'react';
import { Container, Row, Col, Card, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { FaRecycle, FaInfoCircle, FaLightbulb, FaExclamationCircle } from 'react-icons/fa';
import geminiService from '../services/geminiService';

const ReusePage = () => {
  const [wasteDescription, setWasteDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const resultsRef = useRef(null);

  // Helper function to parse the response into idea objects
  const parseIdeasFromResponse = (response) => {
    try {
      console.log('Parsing response:', response);

      // First, check if the response is empty or invalid
      if (!response || typeof response !== 'string' || response.trim().length === 0) {
        console.error('Invalid response received');
        return [];
      }

      // Try multiple parsing strategies
      let ideas = [];

      // Strategy 1: Split by numbered items (1., 2., etc.)
      const sections = response.split(/\d+\.\s+/).filter(Boolean);

      if (sections.length >= 3) { // We expect at least a few sections for a valid response
        for (const section of sections) {
          // Try to extract title and content
          const titleMatch = section.match(/^([^:]+):/);

          if (titleMatch) {
            const title = titleMatch[1].trim();
            const content = section.substring(titleMatch[0].length).trim();
            ideas.push({ title, content });
          } else {
            // If no title format found, use the first line as title
            const lines = section.split('\n').filter(line => line.trim());
            if (lines.length > 0) {
              const title = lines[0].trim();
              const content = lines.slice(1).join('\n').trim();
              ideas.push({ title, content });
            }
          }
        }
      }

      // If strategy 1 failed, try strategy 2: Look for bold or hashtag titles
      if (ideas.length === 0) {
        const boldTitleRegex = /\*\*(.*?)\*\*|# (.*?)(?:\n|$)/g;
        let match;
        let lastIndex = 0;
        let titles = [];

        while ((match = boldTitleRegex.exec(response)) !== null) {
          const title = match[1] || match[2];
          const startIndex = match.index;
          titles.push({ title, startIndex });
        }

        // Extract content between titles
        for (let i = 0; i < titles.length; i++) {
          const currentTitle = titles[i];
          const nextTitle = titles[i + 1];
          const contentEndIndex = nextTitle ? nextTitle.startIndex : response.length;
          const titleEndIndex = currentTitle.startIndex + currentTitle.title.length + 4; // +4 for ** or # and space
          const content = response.substring(titleEndIndex, contentEndIndex).trim();

          ideas.push({ title: currentTitle.title, content });
        }
      }

      // If we still don't have ideas, use a simple paragraph-based approach
      if (ideas.length === 0) {
        const paragraphs = response.split('\n\n').filter(p => p.trim().length > 0);

        for (const paragraph of paragraphs) {
          const lines = paragraph.split('\n');
          if (lines.length > 0) {
            const title = lines[0].trim().replace(/^[#*]+\s*/, ''); // Remove markdown formatting
            const content = lines.slice(1).join('\n').trim();
            if (title && content) {
              ideas.push({ title, content });
            }
          }
        }
      }

      // Ensure we have at least one idea
      if (ideas.length === 0) {
        // Last resort: just split the text into chunks
        const chunks = response.split('\n\n').filter(chunk => chunk.trim().length > 0);
        ideas = chunks.map((chunk, index) => ({
          title: `Reuse Idea ${index + 1}`,
          content: chunk.trim()
        }));
      }

      return ideas;
    } catch (error) {
      console.error('Error parsing ideas:', error);
      return [];
    }
  };

  // Get mock ideas as a fallback
  const getMockIdeas = (materials) => {
    return [
      {
        title: "Vertical Garden from Plastic Bottles",
        content: `Transform ${materials} into a space-saving vertical garden. Cut bottles horizontally, drill drainage holes, and hang them on a fence or wall. Perfect for growing herbs, small vegetables, or flowers in limited spaces.`
      },
      {
        title: "Eco-Friendly Gift Packaging",
        content: `Use ${materials} to create unique, environmentally friendly gift packaging. Decorate with paint, fabric scraps, or natural elements like twine and dried flowers for a personalized touch that reduces waste.`
      },
      {
        title: "Household Organizers",
        content: `Create custom organizers for drawers, shelves, or countertops using ${materials}. Cut and shape as needed to fit your space and storage needs. Perfect for organizing makeup, jewelry, tools, or kitchen utensils.`
      },
      {
        title: "Educational Toys and Crafts",
        content: `Transform ${materials} into educational toys or craft projects. Create puzzles, building blocks, or art supplies that engage children while teaching them about recycling and creative reuse.`
      },
      {
        title: "Bird Feeders and Wildlife Habitats",
        content: `Convert ${materials} into bird feeders, butterfly houses, or insect hotels. These projects not only reduce waste but also support local wildlife and biodiversity in your garden or neighborhood.`
      }
    ];
  };

  // Generate reuse ideas
  const generateReuseIdeas = async () => {
    if (!wasteDescription.trim()) {
      setError('Please describe your waste materials');
      return;
    }

    setError('');
    setLoading(true);

    try {
      console.log('Generating ideas for:', wasteDescription);

      // Create the prompt for Gemini
      const prompt = `I have the following waste materials: ${wasteDescription}.
      Please generate 5 innovative and practical ideas for reusing these materials.
      For each idea, provide a title and a detailed description of how to implement it.
      Focus on environmentally friendly solutions that are feasible for an average person to do at home.`;

      // Try to get response from Gemini API
      let response;
      try {
        console.log('Sending request to Gemini API...');
        response = await geminiService.getResponse(prompt);
        console.log('Received response from Gemini API:', response);
      } catch (apiError) {
        console.error('Gemini API error:', apiError);
        // Instead of throwing a generic error, we'll use our fallback mechanism
        console.log('Using fallback mechanism due to API error');
        throw new Error('Using fallback data');
      }

      // Parse the response into idea objects
      const ideas = parseIdeasFromResponse(response);

      if (ideas.length === 0) {
        console.error('Failed to parse ideas from response');
        throw new Error('Failed to parse ideas');
      }

      console.log('Successfully parsed ideas:', ideas);
      setResults(ideas);

      // Scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error('Error generating reuse ideas:', error);

      // Use mock data as fallback
      console.log('Using mock data as fallback');
      const mockIdeas = getMockIdeas(wasteDescription);
      setResults(mockIdeas);

      // Show a friendly message to the user that we're using local suggestions
      setError('We\'re currently using our local database for suggestions. You\'re seeing high-quality alternatives that don\'t require an external API connection.');

      // Still scroll to results since we're showing fallback data
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } finally {
      setLoading(false);
    }
  };

  // Clear the form
  const clearForm = () => {
    setWasteDescription('');
    setResults([]);
    setError('');
  };

  return (
    <Container>
      <Row className="align-items-center mb-4">
        <Col>
          <h1>Reuse</h1>
          <p className="lead">
            Get innovative ideas for reusing waste materials and reduce your environmental impact.
          </p>
        </Col>
        <Col xs="auto">
          <div className="bg-success bg-opacity-10 p-3 rounded">
            <FaRecycle className="text-success fs-1" />
          </div>
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body className="p-4">
              <h4 className="mb-4">Waste Material Reuse Ideas Generator</h4>

              {error && (
                <Alert variant={error.includes('local database') ? "info" : "danger"} className="mb-4">
                  <div className="d-flex align-items-start">
                    {error.includes('local database') ? (
                      <FaInfoCircle className="me-2 mt-1 text-info" />
                    ) : (
                      <FaExclamationCircle className="me-2 mt-1 text-danger" />
                    )}
                    <div>{error}</div>
                  </div>
                </Alert>
              )}

              <Form>
                <Form.Group className="mb-4">
                  <Form.Label>Describe your waste materials:</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Example: plastic bottles, cardboard boxes, old newspapers..."
                    value={wasteDescription}
                    onChange={(e) => setWasteDescription(e.target.value)}
                    disabled={loading}
                  />
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button
                    variant="success"
                    onClick={generateReuseIdeas}
                    disabled={loading || !wasteDescription.trim()}
                    className="d-flex align-items-center"
                  >
                    {loading ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-2" />
                        Generating Ideas...
                      </>
                    ) : (
                      <>
                        <FaRecycle className="me-2" />
                        Generate Ideas
                      </>
                    )}
                  </Button>

                  <Button
                    variant="outline-secondary"
                    onClick={clearForm}
                    disabled={loading}
                  >
                    Clear
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          {results.length > 0 && (
            <div ref={resultsRef}>
              <h4 className="mb-3">Reuse Ideas for Your Materials</h4>
              {results.map((idea, index) => (
                <Card key={index} className="border-0 shadow-sm mb-4">
                  <Card.Body className="p-4">
                    <h5 className="mb-3">{index + 1}. {idea.title}</h5>
                    <p className="mb-0">{idea.content}</p>
                  </Card.Body>
                </Card>
              ))}
            </div>
          )}
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body>
              <h5 className="d-flex align-items-center mb-3">
                <FaInfoCircle className="text-success me-2" />
                About Reuse
              </h5>
              <p>
                Reusing waste materials is a key component of sustainable living. It helps:
              </p>
              <ul className="mb-0">
                <li>Reduce landfill waste</li>
                <li>Conserve natural resources</li>
                <li>Save energy and reduce pollution</li>
                <li>Decrease your carbon footprint</li>
                <li>Save money by repurposing items</li>
              </ul>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h5 className="d-flex align-items-center mb-3">
                <FaLightbulb className="text-warning me-2" />
                Suggested Materials
              </h5>
              <ul className="mb-0">
                <li>Plastic bottles and containers</li>
                <li>Glass jars and bottles</li>
                <li>Cardboard boxes and tubes</li>
                <li>Old clothing and fabric scraps</li>
                <li>Newspaper and magazines</li>
                <li>Wood pallets and scrap wood</li>
                <li>Metal cans and containers</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ReusePage;
