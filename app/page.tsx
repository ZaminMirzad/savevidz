"use client";

import { useState } from "react";
import { Download, Link2, Clipboard, X } from "lucide-react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoInfo, setVideoInfo] = useState<any>(null);
  const [downloadUrl, setDownloadUrl] = useState<string>("");
  const [downloadReady, setDownloadReady] = useState(false);
  const [downloadData, setDownloadData] = useState<any>(null);

  const handleDownload = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setVideoInfo(null);
    setDownloadUrl("");

    try {
      let platform = 'generic';
      
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        platform = 'youtube';
        const infoResponse = await fetch(`/api/test/youtube?url=${encodeURIComponent(url)}`);
        if (!infoResponse.ok) {
          console.error('Failed to fetch video info:', infoResponse.status);
        } else {
          const infoData = await infoResponse.json();
          if (infoData.success) {
            setVideoInfo(infoData.video);
          }
        }
      } else if (url.includes('instagram.com')) {
        platform = 'instagram';
      } else if (url.includes('tiktok.com')) {
        platform = 'tiktok';
      }

      // Call the download API
      const downloadResponse = await fetch('/api/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url, platform }),
      });

      if (!downloadResponse.ok) {
        throw new Error(`HTTP error! status: ${downloadResponse.status}`);
      }

      const downloadData = await downloadResponse.json();
      
      if (downloadData.success) {
        setDownloadData(downloadData);
        setDownloadReady(true);
      } else {
        console.error('Download failed:', downloadData.error);
      }
    } catch (error) {
      console.error('Download error:', error);
      // Reset states on error
      setVideoInfo(null);
      setDownloadReady(false);
      setDownloadData(null);
    } finally {
      setLoading(false);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error('Failed to read clipboard: ', err);
    }
  };

  const handleClear = () => {
    setUrl('');
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-2xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-light text-gray-900 mb-2">
            SaveVid
          </h1>
          <p className="text-gray-600">
            Instagram, YouTube, TikTok, Facebook
          </p>
        </div>

        {/* Main Input */}
        <div className="space-y-4">
          <div className="relative">
            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full pl-10 pr-24 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {url ? (
                <button
                  onClick={handleClear}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  title="Clear"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={handlePaste}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  title="Paste from clipboard"
                >
                  <Clipboard className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
          
          <button
            onClick={handleDownload}
            disabled={!url.trim() || loading}
            className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 px-4 rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Processing...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download
              </>
            )}
          </button>
        </div>

        {/* Video Info Display */}
        {videoInfo && (
          <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <div className="flex items-start gap-4">
              {videoInfo.thumbnail && (
                <img 
                  src={videoInfo.thumbnail} 
                  alt={videoInfo.title}
                  className="w-32 h-20 object-cover rounded"
                />
              )}
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 line-clamp-2">{videoInfo.title}</h3>
                <p className="text-sm text-gray-600">{videoInfo.channel}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Duration: {videoInfo.duration}
                </p>
              </div>
            </div>
            {downloadReady && downloadData && (
              <div className="mt-4">
                <a
                  href={downloadData.downloadUrl}
                  download={downloadData.filename}
                  className="w-full block text-center bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                  onClick={() => {
                    // Create download link and trigger
                    const link = document.createElement('a');
                    link.href = downloadData.downloadUrl;
                    link.download = downloadData.filename;
                    link.target = '_blank';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  Download {downloadData.filename} ({downloadData.size})
                </a>
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Paste your video link above and click download
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center">
          <p className="text-sm text-gray-400">
            Built with ❤️ by Zamin Mirzad
          </p>
        </footer>
      </main>
    </div>
  );
}
