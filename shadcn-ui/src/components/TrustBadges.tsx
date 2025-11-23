export default function TrustBadges() {
  const technologies = [
    'AWS', 'Azure', 'Google Cloud', 'Python', 'TensorFlow',
    'PyTorch', 'OpenAI', 'LangChain', 'React', 'Node.js'
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-6">
        <p className="text-center text-gray-600 mb-8 font-medium">
          Powered by Industry-Leading Technologies
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-gray-700 font-medium">{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}