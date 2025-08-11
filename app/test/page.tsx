"use client";

import { useState } from "react";

export default function TestPage() {
  const [testUrl, setTestUrl] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testYouTubeAPI = async () => {
    if (!testUrl.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch(`/api/test/youtube?url=${encodeURIComponent(testUrl)}`);
      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ error: "Failed to test API" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">YouTube API Test</h1>
        
        <div className="space-y-4">
          <input
            type="url"
            value={testUrl}
            onChange={(e) => setTestUrl(e.target.value)}
            placeholder="Enter YouTube URL to test..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
          
          <button
            onClick={testYouTubeAPI}
            disabled={loading || !testUrl}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-50"
          >
            {loading ? "Testing..." : "Test API"}
          </button>
        </div>

        {result && (
          <div className="mt-6 p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Result:</h3>
            <pre className="bg-gray-100 p-2 rounded text-sm overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}

        <div className="mt-8 text-sm text-gray-600">
          <h3 className="font-semibold mb-2">Instructions:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Make sure your YouTube API key is set in your .env.local file</li>
            <li>Format: YOUTUBE_API_KEY=your_api_key_here</li>
            <li>Test with any YouTube URL like: https://www.youtube.com/watch?v=dQw4w9WgXcQ</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
