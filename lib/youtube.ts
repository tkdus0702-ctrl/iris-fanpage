
type Thumbnail = { url: string };
type ChannelResponse = { items?: { contentDetails: { relatedPlaylists: { uploads: string } } }[] };
type PlaylistResponse = { nextPageToken?: string; items?: { snippet: { title: string; thumbnails?: Record<string, Thumbnail>; resourceId: { videoId: string } }; contentDetails: { videoId: string; videoPublishedAt?: string } }[] };
export type YoutubeVideo = { id: string; title: string; thumbnail: string; publishedAt: string };
async function request<T>(endpoint: string, params: Record<string,string>): Promise<T> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) throw new Error('YOUTUBE_API_KEY 환경 변수가 없습니다.');
  const url = new URL(`https://www.googleapis.com/youtube/v3/${endpoint}`);
  Object.entries({...params,key}).forEach(([k,v])=>url.searchParams.set(k,v));
  const response = await fetch(url, {next:{revalidate:3600},signal:AbortSignal.timeout(8000)});
  if (!response.ok) throw new Error(`YouTube API 오류 (${response.status})`);
  return response.json() as Promise<T>;
}
export async function getUploads(handle: string): Promise<YoutubeVideo[]> {
  const channel = await request<ChannelResponse>('channels',{part:'contentDetails',forHandle:handle});
  const playlistId = channel.items?.[0]?.contentDetails.relatedPlaylists.uploads;
  if (!playlistId) throw new Error('유튜브 채널을 찾을 수 없습니다.');
  const videos: YoutubeVideo[] = [];
  const seenIds = new Set<string>();
  const seenTokens = new Set<string>();
  let pageToken: string | undefined;
  do {
    const page: PlaylistResponse = await request<PlaylistResponse>('playlistItems',{part:'snippet,contentDetails',playlistId,maxResults:'50',...(pageToken?{pageToken}:{})});
    for (const item of page.items ?? []) {
      const s = item.snippet;
      if (!item.contentDetails.videoPublishedAt || ['Private video','Deleted video'].includes(s.title)) continue;
      const id = item.contentDetails.videoId;
      if (!id || seenIds.has(id)) continue;
      seenIds.add(id);
      videos.push({id,title:s.title,thumbnail:s.thumbnails?.maxres?.url ?? s.thumbnails?.standard?.url ?? s.thumbnails?.high?.url ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,publishedAt:item.contentDetails.videoPublishedAt});
    }
    pageToken=page.nextPageToken;
    if (pageToken) {
      if (seenTokens.has(pageToken)) throw new Error('YouTube 페이지 토큰 반복');
      seenTokens.add(pageToken);
    }
  } while (pageToken);
  return videos;
}
