import { NextRequest, NextResponse } from 'next/server';
import { extractVideoFromUrl } from '@/lib/video-extractor';

export async function POST(request: NextRequest) {
  try {
    const { url, platform } = await request.json();
    
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Handle different platforms
    switch (platform) {
      case 'youtube':
        return handleYouTubeDownload(url);
      case 'instagram':
        return handleInstagramDownload(url);
      case 'tiktok':
        return handleTikTokDownload(url);
      default:
        return handleGenericDownload(url);
    }
  } catch (error) {
    console.error('Download error:', error);
    return NextResponse.json({ error: 'Download failed' }, { status: 500 });
  }
}

async function handleYouTubeDownload(url: string) {
  try {
    const videoData = await extractVideoFromUrl(url, 'youtube');
    
    return NextResponse.json({
      success: true,
      downloadUrl: videoData.downloadUrl,
      filename: videoData.filename,
      platform: 'youtube',
      quality: videoData.quality,
      format: videoData.format,
      size: videoData.size,
      title: videoData.title,
      thumbnail: videoData.thumbnail
    });
  } catch (error) {
    console.error('YouTube extraction error:', error);
    return NextResponse.json({ error: 'Failed to extract YouTube video' }, { status: 500 });
  }
}

async function handleInstagramDownload(url: string) {
  try {
    const videoData = await extractVideoFromUrl(url, 'instagram');
    
    return NextResponse.json({
      success: true,
      downloadUrl: videoData.downloadUrl,
      filename: videoData.filename,
      platform: 'instagram',
      quality: videoData.quality,
      format: videoData.format,
      size: videoData.size,
      title: videoData.title,
      thumbnail: videoData.thumbnail
    });
  } catch (error) {
    console.error('Instagram extraction error:', error);
    return NextResponse.json({ error: 'Failed to extract Instagram video' }, { status: 500 });
  }
}

async function handleTikTokDownload(url: string) {
  try {
    const videoData = await extractVideoFromUrl(url, 'tiktok');
    
    return NextResponse.json({
      success: true,
      downloadUrl: videoData.downloadUrl,
      filename: videoData.filename,
      platform: 'tiktok',
      quality: videoData.quality,
      format: videoData.format,
      size: videoData.size,
      title: videoData.title,
      thumbnail: videoData.thumbnail
    });
  } catch (error) {
    console.error('TikTok extraction error:', error);
    return NextResponse.json({ error: 'Failed to extract TikTok video' }, { status: 500 });
  }
}

async function handleGenericDownload(url: string) {
  const filename = `video_${Date.now()}.mp4`;
  return NextResponse.json({
    success: true,
    downloadUrl: `https://example.com/download/generic_${Date.now()}`,
    platform: 'generic',
    quality: '720p',
    format: 'mp4',
    filename: filename,
    size: '10.2 MB'
  });
}
